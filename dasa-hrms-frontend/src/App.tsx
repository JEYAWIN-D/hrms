import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { ProtectedRoute } from './routes/ProtectedRoute';

import { LoginPage } from './features/auth/LoginPage';
import { RegisterTenantPage } from './features/auth/RegisterTenantPage';
import { DashboardPage } from './features/dashboard/DashboardPage';

import { CompanyListPage } from './features/organization/CompanyListPage';
import { DepartmentListPage } from './features/organization/DepartmentListPage';
import { OrgChartPage } from './features/organization/OrgChartPage';

import { EmployeeListPage } from './features/employees/EmployeeListPage';
import { EmployeeDetailPage } from './features/employees/EmployeeDetailPage';
import { EmployeeWizardPage } from './features/employees/EmployeeWizardPage';
import { DocumentVerificationPage } from './features/documents/DocumentVerificationPage';

import { AttendanceDashboardPage } from './features/attendance/AttendanceDashboardPage';
import { ShiftRosterPage } from './features/shifts/ShiftRosterPage';
import { LeaveApplicationPage } from './features/leave/LeaveApplicationPage';

import { PayrollProcessingPage } from './features/payroll/PayrollProcessingPage';
import { PayslipsPage } from './features/payroll/PayslipsPage';
import { LoansPage } from './features/loans/LoansPage';
import { TaxDeclarationPage } from './features/tax/TaxDeclarationPage';
import { AssetsPage } from './features/assets/AssetsPage';

import { EmployeeSelfServicePage } from './features/ess/EmployeeSelfServicePage';
import { ManagerSelfServicePage } from './features/mss/ManagerSelfServicePage';

import { PerformanceOkrPage } from './features/performance/PerformanceOkrPage';
import { TrainingPage } from './features/training/TrainingPage';
import { EnterpriseReportsPage } from './features/reports/EnterpriseReportsPage';
import { CustomReportBuilderPage } from './features/reports/CustomReportBuilderPage';
import { ScheduledReportsPage } from './features/reports/ScheduledReportsPage';

import { WorkflowBuilderPage } from './features/workflow/WorkflowBuilderPage';
import { ApprovalCenterPage } from './features/workflow/ApprovalCenterPage';
import { HelpCenterPage } from './features/help/HelpCenterPage';
import { HelpdeskPage } from './features/helpdesk/HelpdeskPage';
import { LetterGeneratorPage } from './features/letters/LetterGeneratorPage';
import { CompliancePage } from './features/compliance/CompliancePage';
import { ContractorsPage } from './features/contractors/ContractorsPage';
import { TravelDeskPage } from './features/travel/TravelDeskPage';
import { SetupWizardPage } from './features/setup/SetupWizardPage';
import { BulkOperationsPage } from './features/bulk/BulkOperationsPage';
import { SystemSettingsPage } from './features/settings/SystemSettingsPage';

export const App: React.FC = () => {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <Routes>
        {/* Public Authentication Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register-tenant" element={<RegisterTenantPage />} />

        {/* Protected Enterprise HRMS Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/" element={<DashboardPage />} />
            
            {/* Organization & Core HR */}
            <Route path="/organization/companies" element={<CompanyListPage />} />
            <Route path="/organization/departments" element={<DepartmentListPage />} />
            <Route path="/organization/org-chart" element={<OrgChartPage />} />
            <Route path="/employees" element={<EmployeeListPage />} />
            <Route path="/employees/new" element={<EmployeeWizardPage />} />
            <Route path="/employees/:id" element={<EmployeeDetailPage />} />
            <Route path="/documents/verify" element={<DocumentVerificationPage />} />
            <Route path="/letters" element={<LetterGeneratorPage />} />
            <Route path="/bulk/operations" element={<BulkOperationsPage />} />

            {/* Workforce Operations */}
            <Route path="/attendance" element={<AttendanceDashboardPage />} />
            <Route path="/attendance/shifts" element={<ShiftRosterPage />} />
            <Route path="/leave" element={<LeaveApplicationPage />} />
            <Route path="/workflow/approvals" element={<ApprovalCenterPage />} />
            <Route path="/helpdesk" element={<HelpdeskPage />} />

            {/* Compensation & Payroll */}
            <Route path="/payroll" element={<PayrollProcessingPage />} />
            <Route path="/payroll/payslips" element={<PayslipsPage />} />
            <Route path="/loans" element={<LoansPage />} />
            <Route path="/tax/declarations" element={<TaxDeclarationPage />} />
            <Route path="/assets" element={<AssetsPage />} />
            <Route path="/travel" element={<TravelDeskPage />} />
            <Route path="/contractors" element={<ContractorsPage />} />
            <Route path="/compliance" element={<CompliancePage />} />

            {/* Self Service */}
            <Route path="/ess" element={<EmployeeSelfServicePage />} />
            <Route path="/mss" element={<ManagerSelfServicePage />} />

            {/* Reports & Intelligence */}
            <Route path="/reports" element={<EnterpriseReportsPage />} />
            <Route path="/reports/builder" element={<CustomReportBuilderPage />} />
            <Route path="/reports/schedules" element={<ScheduledReportsPage />} />
            <Route path="/performance" element={<PerformanceOkrPage />} />
            <Route path="/training" element={<TrainingPage />} />

            {/* System Administration */}
            <Route path="/workflow/builder" element={<WorkflowBuilderPage />} />
            <Route path="/settings" element={<SystemSettingsPage />} />
            <Route path="/setup/wizard" element={<SetupWizardPage />} />
            <Route path="/help" element={<HelpCenterPage />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
