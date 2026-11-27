-- DASA TECH HRMS Reporting Views
-- High-Performance Read Views for Analytics & Dashboards

-- 1. Employee 360 Consolidated View
CREATE OR REPLACE VIEW view_employee_360 AS
SELECT 
    e.id AS employee_id,
    e.tenant_id,
    e.company_id,
    c.name AS company_name,
    e.branch_id,
    b.name AS branch_name,
    e.department_id,
    d.name AS department_name,
    e.designation_id,
    des.title AS designation_title,
    e.employee_number,
    e.status AS employment_status,
    e.employment_type,
    e.joining_date,
    p.first_name,
    p.last_name,
    CONCAT(p.first_name, ' ', p.last_name) AS full_name,
    p.gender,
    p.avatar_url,
    u.email AS work_email,
    m.id AS manager_id,
    CONCAT(mp.first_name, ' ', mp.last_name) AS manager_name,
    s.pan_number,
    s.uan_number,
    bk.bank_name,
    bk.account_number AS bank_account_masked,
    sal.ctc_annual,
    sal.gross_monthly
FROM employees e
JOIN companies c ON e.company_id = c.id
JOIN branches b ON e.branch_id = b.id
JOIN departments d ON e.department_id = d.id
JOIN designations des ON e.designation_id = des.id
LEFT JOIN employee_profiles p ON e.id = p.employee_id
LEFT JOIN users u ON e.user_id = u.id
LEFT JOIN employees m ON e.reporting_manager_id = m.id
LEFT JOIN employee_profiles mp ON m.id = mp.employee_id
LEFT JOIN employee_statutory s ON e.id = s.employee_id
LEFT JOIN employee_banks bk ON e.id = bk.employee_id AND bk.is_primary = true
LEFT JOIN employee_salaries sal ON e.id = sal.employee_id AND sal.is_active = true;

-- 2. Monthly Attendance Summary View
CREATE OR REPLACE VIEW view_monthly_attendance_summary AS
SELECT 
    das.tenant_id,
    das.employee_id,
    DATE_TRUNC('month', das.attendance_date) AS summary_month,
    COUNT(CASE WHEN das.status = 'PRESENT' THEN 1 END) AS present_days,
    COUNT(CASE WHEN das.status = 'HALF_DAY' THEN 1 END) * 0.5 AS half_days,
    COUNT(CASE WHEN das.status = 'ON_LEAVE' THEN 1 END) AS leave_days,
    COUNT(CASE WHEN das.status = 'ABSENT' THEN 1 END) AS absent_days,
    COUNT(CASE WHEN das.status = 'HOLIDAY' THEN 1 END) AS holiday_days,
    COUNT(CASE WHEN das.status = 'WEEKLY_OFF' THEN 1 END) AS weekly_off_days,
    SUM(das.late_minutes) AS total_late_minutes,
    SUM(das.early_exit_minutes) AS total_early_exit_minutes,
    SUM(das.overtime_minutes) AS total_overtime_minutes,
    SUM(das.total_work_minutes) / 60.0 AS total_work_hours
FROM daily_attendance_summaries das
GROUP BY das.tenant_id, das.employee_id, DATE_TRUNC('month', das.attendance_date);

-- 3. Document Expiry Tracker View
CREATE OR REPLACE VIEW view_document_expiry_tracker AS
SELECT 
    doc.id AS document_id,
    e.tenant_id,
    e.id AS employee_id,
    e.employee_number,
    CONCAT(p.first_name, ' ', p.last_name) AS employee_name,
    doc.document_type,
    doc.file_name,
    doc.expiry_date,
    doc.verification_status,
    (doc.expiry_date - CURRENT_DATE) AS days_until_expiry
FROM employee_documents doc
JOIN employees e ON doc.employee_id = e.id
LEFT JOIN employee_profiles p ON e.id = p.employee_id
WHERE doc.expiry_date IS NOT NULL AND doc.expiry_date >= CURRENT_DATE;
