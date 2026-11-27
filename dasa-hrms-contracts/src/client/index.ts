export interface ApiClientConfig {
  baseUrl: string;
  getAuthToken?: () => string | null;
  getTenantId?: () => string | null;
}

export class HrmsApiClient {
  private baseUrl: string;
  private token: string | null = null;
  private tenantId: string | null = null;
  private getAuthToken?: () => string | null;
  private getTenantId?: () => string | null;

  constructor(config?: Partial<ApiClientConfig>) {
    this.baseUrl = (config?.baseUrl || 'http://localhost:4000').replace(/\/$/, '');
    this.getAuthToken = config?.getAuthToken;
    this.getTenantId = config?.getTenantId;
  }

  setAuthToken(token: string | null) {
    this.token = token;
  }

  setTenantId(tenantId: string | null) {
    this.tenantId = tenantId;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<{ data: T; status: number }> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...((options.headers as Record<string, string>) || {}),
    };

    const token = this.token || (this.getAuthToken ? this.getAuthToken() : null);
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const tenantId = this.tenantId || (this.getTenantId ? this.getTenantId() : null);
    if (tenantId) {
      headers['x-tenant-id'] = tenantId;
    }

    const url = `${this.baseUrl}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      let errorMessage = `HTTP ${response.status}: ${response.statusText}`;
      try {
        const errJson = await response.json();
        errorMessage = errJson.message || errorMessage;
      } catch {
        // Fallback to text status
      }
      throw new Error(errorMessage);
    }

    const data = (await response.json()) as T;
    return { data, status: response.status };
  }

  async get<T>(url: string): Promise<{ data: T; status: number }> {
    return this.request<T>(url, { method: 'GET' });
  }

  async post<T>(url: string, data?: any): Promise<{ data: T; status: number }> {
    return this.request<T>(url, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async put<T>(url: string, data?: any): Promise<{ data: T; status: number }> {
    return this.request<T>(url, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async delete<T>(url: string): Promise<{ data: T; status: number }> {
    return this.request<T>(url, { method: 'DELETE' });
  }

  // --- Auth & Session ---
  async login(payload: { email: string; password: string; tenantCode?: string }) {
    return this.request<{ accessToken: string; user: any }>('/api/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  async getMe() {
    return this.request<any>('/api/v1/auth/me');
  }

  // --- Employees ---
  async getEmployees(params?: { search?: string; departmentId?: string; branchId?: string; status?: string; page?: number; limit?: number }) {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined && v !== null) query.append(k, String(v));
      });
    }
    return this.request<{ items: any[]; total: number }>(`/api/v1/employees?${query.toString()}`);
  }

  async getEmployeeById(id: string) {
    return this.request<any>(`/api/v1/employees/${id}`);
  }

  async createEmployee(payload: any) {
    return this.request<any>('/api/v1/employees', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  async updateEmployee(id: string, payload: any) {
    return this.request<any>(`/api/v1/employees/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  }

  // --- Documents & Verification ---
  async getPendingDocuments(params?: { departmentId?: string; page?: number; limit?: number }) {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined && v !== null) query.append(k, String(v));
      });
    }
    return this.request<{ items: any[]; total: number }>(`/api/v1/documents/verification-queue?${query.toString()}`);
  }

  async verifyDocument(documentId: string, payload: { status: 'VERIFIED' | 'REJECTED'; rejectionReason?: string }) {
    return this.request<any>(`/api/v1/documents/${documentId}/verify`, {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  // --- Attendance ---
  async punchAttendance(payload: { punchType: string; source: string; latitude?: number; longitude?: number }) {
    return this.request<any>('/api/v1/attendance/punch', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  async getAttendanceToday() {
    return this.request<any>('/api/v1/attendance/today');
  }

  async getAttendanceHistory(params: { fromDate: string; toDate: string; employeeId?: string }) {
    const query = new URLSearchParams(params as any);
    return this.request<any[]>(`/api/v1/attendance/history?${query.toString()}`);
  }

  // --- Leaves ---
  async getLeaveBalances() {
    return this.request<any[]>('/api/v1/leaves/balances');
  }

  async applyLeave(payload: any) {
    return this.request<any>('/api/v1/leaves/apply', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  // --- Payroll ---
  async getPayrollPeriods() {
    return this.request<any[]>('/api/v1/payroll/periods');
  }

  async simulatePayroll(periodId: string) {
    return this.request<any>(`/api/v1/payroll/simulate/${periodId}`, {
      method: 'POST',
    });
  }

  async lockPayroll(payrollRunId: string) {
    return this.request<any>(`/api/v1/payroll/lock/${payrollRunId}`, {
      method: 'POST',
    });
  }

  async getMyPayslips() {
    return this.request<any[]>('/api/v1/payroll/my-payslips');
  }

  // --- Reports ---
  async runReport(reportKey: string, params?: Record<string, any>) {
    return this.request<any>('/api/v1/reports/execute', {
      method: 'POST',
      body: JSON.stringify({ reportKey, params }),
    });
  }
}

export const createApiClient = (config?: Partial<ApiClientConfig>) => new HrmsApiClient(config);
export const api = new HrmsApiClient();
