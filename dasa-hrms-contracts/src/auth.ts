export interface UserSessionPayload {
  userId: string;
  tenantId: string;
  email: string;
  firstName: string;
  lastName: string;
  isSuperAdmin: boolean;
  roles: string[];
  permissions: string[];
  companyId?: string;
  branchId?: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    roles: string[];
    tenant: {
      id: string;
      name: string;
      code: string;
    };
  };
}
