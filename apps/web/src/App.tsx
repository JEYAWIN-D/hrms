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

import { AttendanceDashboardPage } from './features/attendance/AttendanceDashboardPage';
import { ShiftRosterPage } from './features/shifts/ShiftRosterPage';
import { LeaveApplicationPage } from './features/leave/LeaveApplicationPage';

import { PayrollProcessingPage } from './features/payroll/PayrollProcessingPage';
import { PayslipsPage } from './features/payroll/PayslipsPage';
import { AssetsPage } from './features/assets/AssetsPage';

import { EmployeeSelfServicePage } from './features/ess/EmployeeSelfServicePage';
import { ManagerSelfServicePage } from './features/mss/ManagerSelfServicePage';

import { PerformanceOkrPage } from './features/performance/PerformanceOkrPage';
import { TrainingPage } from './features/training/TrainingPage';
import { EnterpriseReportsPage } from './features/reports/EnterpriseReportsPage';
import { SystemSettingsPage } from './features/settings/SystemSettingsPage';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Authentication Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register-tenant" element={<RegisterTenantPage />} />

        {/* Protected Enterprise HRMS Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/" element={<DashboardPage />} />
            
            {/* Organization */}
            <Route path="/organization/companies" element={<CompanyListPage />} />
            <Route path="/organization/departments" element={<DepartmentListPage />} />
            <Route path="/organization/org-chart" element={<OrgChartPage />} />

            {/* Employees */}
            <Route path="/employees" element={<EmployeeListPage />} />
            <Route path="/employees/:id" element={<EmployeeDetailPage />} />

            {/* Attendance & Rosters */}
            <Route path="/attendance" element={<AttendanceDashboardPage />} />
            <Route path="/attendance/shifts" element={<ShiftRosterPage />} />
            <Route path="/leave" element={<LeaveApplicationPage />} />

            {/* Compensation & Payroll */}
            <Route path="/payroll" element={<PayrollProcessingPage />} />
            <Route path="/payroll/payslips" element={<PayslipsPage />} />
            <Route path="/assets" element={<AssetsPage />} />

            {/* Self Service */}
            <Route path="/ess" element={<EmployeeSelfServicePage />} />
            <Route path="/mss" element={<ManagerSelfServicePage />} />

            {/* Talent & Analytics */}
            <Route path="/performance" element={<PerformanceOkrPage />} />
            <Route path="/training" element={<TrainingPage />} />
            <Route path="/reports" element={<EnterpriseReportsPage />} />
            <Route path="/settings" element={<SystemSettingsPage />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
