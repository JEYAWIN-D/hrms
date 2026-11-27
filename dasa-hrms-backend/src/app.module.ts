import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './modules/auth/auth.module';
import { HealthModule } from './modules/health/health.module';
import { EmployeesModule } from './modules/employees/employees.module';
import { DocumentsModule } from './modules/documents/documents.module';
import { OrganizationModule } from './modules/organization/organization.module';
import { AttendanceModule } from './modules/attendance/attendance.module';
import { ShiftsModule } from './modules/shifts/shifts.module';
import { LeavesModule } from './modules/leaves/leaves.module';
import { WorkflowModule } from './modules/workflow/workflow.module';
import { PayrollModule } from './modules/payroll/payroll.module';
import { LoansModule } from './modules/loans/loans.module';
import { TaxModule } from './modules/tax/tax.module';
import { ReportsModule } from './modules/reports/reports.module';
import { HelpdeskModule } from './modules/helpdesk/helpdesk.module';
import { LettersModule } from './modules/letters/letters.module';
import { PerformanceModule } from './modules/performance/performance.module';
import { ComplianceModule } from './modules/compliance/compliance.module';
import { ContractorsModule } from './modules/contractors/contractors.module';
import { TravelModule } from './modules/travel/travel.module';

@Module({
  imports: [
    DatabaseModule,
    AuthModule,
    HealthModule,
    EmployeesModule,
    DocumentsModule,
    OrganizationModule,
    AttendanceModule,
    ShiftsModule,
    LeavesModule,
    WorkflowModule,
    PayrollModule,
    LoansModule,
    TaxModule,
    ReportsModule,
    HelpdeskModule,
    LettersModule,
    PerformanceModule,
    ComplianceModule,
    ContractorsModule,
    TravelModule,
  ],
})
export class AppModule {}
