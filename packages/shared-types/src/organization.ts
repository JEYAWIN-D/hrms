export interface CompanyDTO {
  id: string;
  tenantId: string;
  code: string;
  name: string;
  legalName?: string;
  taxId?: string;
  timezone: string;
  currency: string;
  isActive: boolean;
}

export interface BranchDTO {
  id: string;
  companyId: string;
  code: string;
  name: string;
  city: string;
  state: string;
  country: string;
  latitude?: number;
  longitude?: number;
  geofenceRadius?: number;
  isActive: boolean;
}

export interface DepartmentDTO {
  id: string;
  companyId: string;
  code: string;
  name: string;
  parentDeptId?: string;
  employeeCount?: number;
  isActive: boolean;
}

export interface DesignationDTO {
  id: string;
  companyId: string;
  code: string;
  title: string;
  level: number;
  isActive: boolean;
}
