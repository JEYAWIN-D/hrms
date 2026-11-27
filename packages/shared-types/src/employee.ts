export type EmploymentStatus =
  | 'DRAFT'
  | 'PRE_BOARDING'
  | 'ACTIVE'
  | 'PROBATION'
  | 'CONFIRMED'
  | 'ON_HOLD'
  | 'SUSPENDED'
  | 'RESIGNED'
  | 'NOTICE_PERIOD'
  | 'TERMINATED'
  | 'EXITED'
  | 'ARCHIVED';

export type Gender = 'MALE' | 'FEMALE' | 'NON_BINARY' | 'OTHER' | 'PREFER_NOT_TO_SAY';

export interface EmployeeListItemDTO {
  id: string;
  employeeNumber: string;
  firstName: string;
  lastName: string;
  avatarUrl?: string;
  departmentName: string;
  designationTitle: string;
  branchName: string;
  status: EmploymentStatus;
  joiningDate: string;
  reportingManagerName?: string;
}

export interface EmployeeDetailDTO {
  id: string;
  employeeNumber: string;
  status: EmploymentStatus;
  joiningDate: string;
  confirmationDate?: string;
  employmentType: string;
  workLocationType: string;
  profile: {
    firstName: string;
    middleName?: string;
    lastName: string;
    gender: Gender;
    dateOfBirth: string;
    bloodGroup?: string;
    avatarUrl?: string;
  };
  department: {
    id: string;
    name: string;
  };
  designation: {
    id: string;
    title: string;
  };
  branch: {
    id: string;
    name: string;
  };
  reportingManager?: {
    id: string;
    name: string;
    employeeNumber: string;
  };
}
