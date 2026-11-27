import { create } from 'zustand';

interface TenantState {
  currentCompanyId: string | null;
  currentBranchId: string | null;
  activeIndustry: string;
  setCurrentCompany: (companyId: string) => void;
  setCurrentBranch: (branchId: string) => void;
  setActiveIndustry: (industry: string) => void;
}

export const useTenantStore = create<TenantState>((set) => ({
  currentCompanyId: null,
  currentBranchId: null,
  activeIndustry: 'IT_AND_SOFTWARE',
  setCurrentCompany: (currentCompanyId) => set({ currentCompanyId }),
  setCurrentBranch: (currentBranchId) => set({ currentBranchId }),
  setActiveIndustry: (activeIndustry) => set({ activeIndustry }),
}));
