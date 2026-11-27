import { IsString, IsNotEmpty, IsOptional, IsEnum, IsBoolean, IsNumber, IsDateString, IsUUID, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class AddressDto {
  @IsString()
  @IsNotEmpty()
  addressLine1: string;

  @IsString()
  @IsOptional()
  addressLine2?: string;

  @IsString()
  @IsNotEmpty()
  city: string;

  @IsString()
  @IsNotEmpty()
  state: string;

  @IsString()
  @IsNotEmpty()
  postalCode: string;

  @IsString()
  @IsOptional()
  country?: string = 'India';
}

export class EmergencyContactDto {
  @IsString()
  @IsNotEmpty()
  contactName: string;

  @IsString()
  @IsNotEmpty()
  relationship: string;

  @IsString()
  @IsNotEmpty()
  phone: string;
}

export class BankDetailsDto {
  @IsString()
  @IsNotEmpty()
  accountHolder: string;

  @IsString()
  @IsNotEmpty()
  bankName: string;

  @IsString()
  @IsNotEmpty()
  accountNumber: string;

  @IsString()
  @IsNotEmpty()
  ifscCode: string;

  @IsString()
  @IsOptional()
  accountType?: string = 'SALARY';
}

export class EducationItemDto {
  @IsString()
  @IsNotEmpty()
  degree: string;

  @IsString()
  @IsNotEmpty()
  institution: string;

  @IsString()
  @IsNotEmpty()
  fieldOfStudy: string;

  @IsNumber()
  startYear: number;

  @IsNumber()
  endYear: number;

  @IsString()
  @IsOptional()
  gradeOrGpa?: string;
}

export class ExperienceItemDto {
  @IsString()
  @IsNotEmpty()
  companyName: string;

  @IsString()
  @IsNotEmpty()
  designation: string;

  @IsDateString()
  startDate: string;

  @IsDateString()
  endDate: string;

  @IsNumber()
  @IsOptional()
  lastDrawnCtc?: number;

  @IsString()
  @IsOptional()
  reasonForLeaving?: string;
}

export class FamilyItemDto {
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @IsString()
  @IsNotEmpty()
  relationship: string;

  @IsDateString()
  @IsOptional()
  dateOfBirth?: string;

  @IsBoolean()
  @IsOptional()
  isDependent?: boolean = true;
}

export class CreateEmployeeDto {
  // Step 1: Org & Employment
  @IsUUID()
  companyId: string;

  @IsUUID()
  branchId: string;

  @IsUUID()
  departmentId: string;

  @IsUUID()
  designationId: string;

  @IsString()
  @IsNotEmpty()
  employeeNumber: string;

  @IsDateString()
  joiningDate: string;

  @IsString()
  @IsOptional()
  employmentType?: string = 'PERMANENT';

  @IsString()
  @IsOptional()
  workLocationType?: string = 'OFFICE';

  @IsUUID()
  @IsOptional()
  reportingManagerId?: string;

  @IsNumber()
  @IsOptional()
  noticePeriodDays?: number = 60;

  // Step 2: Personal Profile
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsOptional()
  middleName?: string;

  @IsString()
  @IsNotEmpty()
  lastName: string;

  @IsString()
  @IsNotEmpty()
  gender: string;

  @IsDateString()
  dateOfBirth: string;

  @IsString()
  @IsOptional()
  maritalStatus?: string;

  @IsString()
  @IsOptional()
  bloodGroup?: string;

  @IsString()
  @IsOptional()
  nationality?: string = 'Indian';

  @IsString()
  @IsNotEmpty()
  workEmail: string;

  @IsString()
  @IsNotEmpty()
  phone: string;

  // Step 3: Address & Emergency
  @ValidateNested()
  @Type(() => AddressDto)
  currentAddress: AddressDto;

  @ValidateNested()
  @Type(() => EmergencyContactDto)
  emergencyContact: EmergencyContactDto;

  // Step 4: Statutory
  @IsString()
  @IsOptional()
  panNumber?: string;

  @IsString()
  @IsOptional()
  aadhaarNumber?: string;

  @IsString()
  @IsOptional()
  uanNumber?: string;

  @IsBoolean()
  @IsOptional()
  isPfEligible?: boolean = true;

  @IsBoolean()
  @IsOptional()
  isEsiEligible?: boolean = true;

  @IsBoolean()
  @IsOptional()
  isPtEligible?: boolean = true;

  // Step 5: Bank Details
  @ValidateNested()
  @Type(() => BankDetailsDto)
  bankDetails: BankDetailsDto;

  // Step 6: Education (Optional)
  @ValidateNested({ each: true })
  @Type(() => EducationItemDto)
  @IsOptional()
  education?: EducationItemDto[];

  // Step 7: Experience (Optional)
  @ValidateNested({ each: true })
  @Type(() => ExperienceItemDto)
  @IsOptional()
  experience?: ExperienceItemDto[];

  // Step 8: Family (Optional)
  @ValidateNested({ each: true })
  @Type(() => FamilyItemDto)
  @IsOptional()
  family?: FamilyItemDto[];

  // Step 9: Compensation / Initial CTC (Optional)
  @IsUUID()
  @IsOptional()
  salaryStructureId?: string;

  @IsNumber()
  @IsOptional()
  ctcAnnual?: number;
}
