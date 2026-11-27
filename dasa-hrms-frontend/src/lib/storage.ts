import { useState, useEffect, useCallback } from 'react';

export type StorageKey =
  | 'companies'
  | 'branches'
  | 'departments'
  | 'designations'
  | 'employees'
  | 'attendance'
  | 'shifts'
  | 'assets'
  | 'orgChart'
  | 'leaves'
  | 'loans'
  | 'approvals'
  | 'payslips';

const ENDPOINTS: Record<StorageKey, string> = {
  companies: '/api/v1/org/companies',
  branches: '/api/v1/org/branches',
  departments: '/api/v1/org/departments',
  designations: '/api/v1/org/designations',
  employees: '/api/v1/employees',
  attendance: '/api/v1/attendance',
  shifts: '/api/v1/shifts',
  assets: '/api/v1/assets',
  orgChart: '/api/v1/org/chart',
  leaves: '/api/v1/leaves',
  loans: '/api/v1/loans',
  approvals: '/api/v1/workflow/approvals',
  payslips: '/api/v1/payroll/my-payslips',
};

const API_BASE = (typeof window !== 'undefined' && (window as any).__HRMS_API_URL__) || 'http://localhost:4000';

function getStorageKey(key: StorageKey): string {
  return `dasa_hrms_${key}`;
}

function getAuthHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('hrms_token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    const tenantId = localStorage.getItem('hrms_tenant_id') || '00000000-0000-0000-0000-000000000001';
    headers['x-tenant-id'] = tenantId;
  }
  return headers;
}

export function getStoredItems<T>(key: StorageKey, fallback: T[] = []): T[] {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(getStorageKey(key));
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch (err) {
    console.warn(`[HRMS Storage] Error parsing ${key}:`, err);
    return fallback;
  }
}

export function saveStoredItems<T>(key: StorageKey, items: T[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(getStorageKey(key), JSON.stringify(items));
    window.dispatchEvent(
      new CustomEvent('dasa:storage:updated', {
        detail: { key, items },
      })
    );
    window.dispatchEvent(new Event('storage'));
  } catch (err) {
    console.warn(`[HRMS Storage] Error saving ${key}:`, err);
  }
}

export async function syncFromBackend<T>(key: StorageKey): Promise<T[] | null> {
  const endpoint = ENDPOINTS[key];
  if (!endpoint) return null;

  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!res.ok) return null;

    const body = await res.json();
    let data: T[] | null = null;
    if (Array.isArray(body)) {
      data = body;
    } else if (body && Array.isArray(body.data)) {
      data = body.data;
    } else if (body && Array.isArray(body.items)) {
      data = body.items;
    }

    if (data && data.length > 0) {
      saveStoredItems(key, data);
      return data;
    }
    return null;
  } catch (err) {
    // Backend offline or unreachable - local cache remains intact
    return null;
  }
}

export function useEntityStorage<T extends { id: string }>(
  key: StorageKey,
  initialFallback: T[] = []
) {
  const [items, setInternalItems] = useState<T[]>(() =>
    getStoredItems<T>(key, initialFallback)
  );
  const [loading, setLoading] = useState(false);

  // Synchronize on mount and listen to storage update events
  useEffect(() => {
    // 1. Initial state from storage
    const current = getStoredItems<T>(key, initialFallback);
    setInternalItems(current);

    // 2. Background sync from server
    setLoading(true);
    syncFromBackend<T>(key)
      .then((remote) => {
        if (remote && remote.length > 0) {
          setInternalItems(remote);
        }
      })
      .finally(() => setLoading(false));

    // 3. Reactive event listener across components and tabs
    const handleUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<{ key: StorageKey; items: T[] }>;
      if (!customEvent.detail || customEvent.detail.key === key) {
        setInternalItems(getStoredItems<T>(key, initialFallback));
      }
    };

    window.addEventListener('dasa:storage:updated', handleUpdate as EventListener);
    window.addEventListener('storage', handleUpdate);

    return () => {
      window.removeEventListener('dasa:storage:updated', handleUpdate as EventListener);
      window.removeEventListener('storage', handleUpdate);
    };
  }, [key]);

  // Add Item
  const add = useCallback(
    async (itemData: Omit<T, 'id'> & { id?: string }): Promise<T> => {
      const newItem: T = {
        ...itemData,
        id: itemData.id || `${key.slice(0, 4)}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      } as T;

      const current = getStoredItems<T>(key, initialFallback);
      const updated = [newItem, ...current];
      saveStoredItems(key, updated);
      setInternalItems(updated);

      // Async push to backend API
      const endpoint = ENDPOINTS[key];
      if (endpoint) {
        fetch(`${API_BASE}${endpoint}`, {
          method: 'POST',
          headers: getAuthHeaders(),
          body: JSON.stringify(newItem),
        })
          .then(async (res) => {
            if (res.ok) {
              const resBody = await res.json();
              const serverItem = resBody.data || resBody;
              if (serverItem && serverItem.id) {
                // If server assigned a UUID, update local record ID
                const synced = updated.map((i) => (i.id === newItem.id ? { ...i, ...serverItem } : i));
                saveStoredItems(key, synced);
                setInternalItems(synced);
              }
            }
          })
          .catch(() => {
            // Offline fallback: data is already safely persisted locally
          });
      }

      return newItem;
    },
    [key, initialFallback]
  );

  // Update Item
  const update = useCallback(
    async (id: string, updates: Partial<T>): Promise<T | null> => {
      const current = getStoredItems<T>(key, initialFallback);
      let updatedItem: T | null = null;
      const updated = current.map((item) => {
        if (item.id === id) {
          updatedItem = { ...item, ...updates };
          return updatedItem;
        }
        return item;
      });

      if (updatedItem) {
        saveStoredItems(key, updated);
        setInternalItems(updated);

        // Async update to backend API
        const endpoint = ENDPOINTS[key];
        if (endpoint) {
          fetch(`${API_BASE}${endpoint}/${id}`, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify(updates),
          }).catch(() => {
            // Graceful fallback
          });
        }
      }

      return updatedItem;
    },
    [key, initialFallback]
  );

  // Remove Item
  const remove = useCallback(
    async (id: string): Promise<void> => {
      const current = getStoredItems<T>(key, initialFallback);
      const updated = current.filter((item) => item.id !== id);
      saveStoredItems(key, updated);
      setInternalItems(updated);

      // Async delete on backend API
      const endpoint = ENDPOINTS[key];
      if (endpoint) {
        fetch(`${API_BASE}${endpoint}/${id}`, {
          method: 'DELETE',
          headers: getAuthHeaders(),
        }).catch(() => {
          // Graceful fallback
        });
      }
    },
    [key, initialFallback]
  );

  // Set all
  const setAll = useCallback(
    (newItems: T[]) => {
      saveStoredItems(key, newItems);
      setInternalItems(newItems);
    },
    [key]
  );

  return {
    items,
    loading,
    add,
    update,
    remove,
    setAll,
    reload: () => setInternalItems(getStoredItems<T>(key, initialFallback)),
  };
}
