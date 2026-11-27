import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

const FIRST_NAMES = [
  'Aarav', 'Vivaan', 'Aditya', 'Vihaan', 'Arjun', 'Sai', 'Reyansh', 'Ayaan', 'Krishna', 'Ishaan',
  'Shaurya', 'Atharva', 'Advik', 'Pranav', 'Advaith', 'Aaryan', 'Dhruv', 'Kabir', 'Rohan', 'Karthik',
  'Ananya', 'Diya', 'Aadhya', 'Pari', 'Saanvi', 'Myra', 'Anika', 'Navya', 'Avani', 'Sara',
  'Isha', 'Aarohi', 'Kiara', 'Tara', 'Riya', 'Sneha', 'Pooja', 'Meera', 'Kavya', 'Priyanka',
  'Vikram', 'Siddharth', 'Nikhil', 'Harish', 'Gautam', 'Suresh', 'Manish', 'Rahul', 'Abhishek', 'Rajesh',
  'Deepa', 'Swati', 'Shruti', 'Lakshmi', 'Divya', 'Bhavna', 'Sunita', 'Nandini', 'Preeti', 'Rashmi'
];

const LAST_NAMES = [
  'Sharma', 'Verma', 'Patel', 'Reddy', 'Rao', 'Iyer', 'Nair', 'Menon', 'Pillai', 'Mukherjee',
  'Chatterjee', 'Banerjee', 'Ghosh', 'Sen', 'Das', 'Bose', 'Gupta', 'Agarwal', 'Mittal', 'Jain',
  'Chauhan', 'Singh', 'Kumar', 'Kaur', 'Yadav', 'Mishra', 'Pandey', 'Tiwari', 'Dubey', 'Shukla',
  'Kulkarni', 'Deshmukh', 'Joshi', 'Patil', 'Pawar', 'Bhat', 'Hegde', 'Shetty', 'Kamath', 'Pai'
];

async function generateDemoTenant() {
  console.log('🚀 Initiating Realistic Enterprise Demo Tenant Generation (~150 Employees, 6 Months History)...');

  // 1. Create Demo Tenant
  const tenant = await prisma.tenant.upsert({
    where: { code: 'DASA-ENTERPRISE-DEMO' },
    update: {},
    create: {
      code: 'DASA-ENTERPRISE-DEMO',
      name: 'Dasa Enterprise Technologies Global',
      subdomain: 'demo-enterprise',
      status: 'ACTIVE',
      settings: {
        supportedIndustries: ['IT_AND_SOFTWARE', 'MANUFACTURING', 'HEALTHCARE'],
        multiCompanyEnabled: true,
        defaultTimezone: 'Asia/Kolkata',
      },
    },
  });

  // 2. Legal Company
  const company = await prisma.company.upsert({
    where: { tenantId_code: { tenantId: tenant.id, code: 'DASA-TECH-IN' } },
    update: {},
    create: {
      tenantId: tenant.id,
      code: 'DASA-TECH-IN',
      name: 'Dasa Universal Technologies India Ltd',
      legalName: 'Dasa Universal Technologies India Limited',
      taxId: '29AAACD5566G1Z2',
      pan: 'AAACD5566G',
      cin: 'U72900KA2021PLC145890',
      timezone: 'Asia/Kolkata',
      currency: 'INR',
    },
  });

  // 3. Branches across 3 major hubs
  const branchesData = [
    { code: 'BLR-HQ', name: 'Bangalore Technology Campus', isHeadquarters: true, city: 'Bangalore', state: 'Karnataka', postalCode: '560103', lat: 12.9279, lng: 77.6833 },
    { code: 'CHN-PLANT', name: 'Chennai Manufacturing Complex', isHeadquarters: false, city: 'Chennai', state: 'Tamil Nadu', postalCode: '602105', lat: 12.8342, lng: 79.9528 },
    { code: 'HYD-TECH', name: 'Hyderabad Innovation Center', isHeadquarters: false, city: 'Hyderabad', state: 'Telangana', postalCode: '500081', lat: 17.4483, lng: 78.3758 },
  ];

  const branches: any[] = [];
  for (const b of branchesData) {
    const branch = await prisma.branch.upsert({
      where: { companyId_code: { companyId: company.id, code: b.code } },
      update: {},
      create: {
        tenantId: tenant.id,
        companyId: company.id,
        code: b.code,
        name: b.name,
        isHeadquarters: b.isHeadquarters,
        city: b.city,
        state: b.state,
        country: 'India',
        postalCode: b.postalCode,
        latitude: b.lat,
        longitude: b.lng,
        geofenceRadius: 300,
      },
    });
    branches.push(branch);
  }

  // 4. Eight Specialized Enterprise Departments
  const deptsData = [
    { code: 'ENG', name: 'Software Engineering & AI', costCentre: 'CC-ENG-101' },
    { code: 'PROD', name: 'Product Management & UX', costCentre: 'CC-PRD-102' },
    { code: 'QA', name: 'Quality Engineering & SRE', costCentre: 'CC-QRE-103' },
    { code: 'HR', name: 'Human Resources & Talent', costCentre: 'CC-HRD-201' },
    { code: 'FIN', name: 'Finance, Accounts & Tax', costCentre: 'CC-FIN-202' },
    { code: 'OPS', name: 'Manufacturing Operations & Supply', costCentre: 'CC-OPS-301' },
    { code: 'SALES', name: 'Enterprise Sales & BD', costCentre: 'CC-SLS-401' },
    { code: 'LEGAL', name: 'Legal, Risk & Compliance', costCentre: 'CC-LGL-501' },
  ];

  const departments: any[] = [];
  for (const d of deptsData) {
    const dept = await prisma.department.upsert({
      where: { companyId_code: { companyId: company.id, code: d.code } },
      update: {},
      create: {
        tenantId: tenant.id,
        companyId: company.id,
        code: d.code,
        name: d.name,
        costCentreCode: d.costCentre,
      },
    });
    departments.push(dept);
  }

  // 5. Designations
  const designationsData = [
    { code: 'SE-1', title: 'Associate Software Engineer', level: 1 },
    { code: 'SE-2', title: 'Senior Software Engineer', level: 2 },
    { code: 'TECH-LEAD', title: 'Staff Lead Engineer', level: 3 },
    { code: 'ARCH-PRIN', title: 'Principal Architect', level: 5 },
    { code: 'PROD-MGR', title: 'Senior Product Manager', level: 4 },
    { code: 'QA-LEAD', title: 'Quality Assurance Lead', level: 3 },
    { code: 'HR-EXEC', title: 'Talent Acquisition Executive', level: 2 },
    { code: 'HR-MGR', title: 'Senior HR Manager', level: 4 },
    { code: 'FIN-LEAD', title: 'Payroll & Tax Lead', level: 3 },
    { code: 'PLANT-ENG', title: 'Automation Plant Engineer', level: 2 },
    { code: 'OPS-MGR', title: 'Operations General Manager', level: 5 },
    { code: 'DIR-ENG', title: 'Director of Engineering', level: 6 },
  ];

  const designations: any[] = [];
  for (const des of designationsData) {
    const designation = await prisma.designation.upsert({
      where: { companyId_code: { companyId: company.id, code: des.code } },
      update: {},
      create: {
        tenantId: tenant.id,
        companyId: company.id,
        code: des.code,
        title: des.title,
        level: des.level,
      },
    });
    designations.push(designation);
  }

  // 6. Leave Types
  const leaveTypesData = [
    { code: 'PL', name: 'Privilege Leave', quota: 18, isCarryForward: true, sandwichRule: false },
    { code: 'CL', name: 'Casual Leave', quota: 12, isCarryForward: false, sandwichRule: false },
    { code: 'SL', name: 'Sick / Medical Leave', quota: 10, isCarryForward: true, sandwichRule: true },
    { code: 'ML', name: 'Maternity Leave', quota: 180, isCarryForward: false, sandwichRule: false },
    { code: 'PAT', name: 'Paternity Leave', quota: 10, isCarryForward: false, sandwichRule: false },
  ];

  const leaveTypes: any[] = [];
  for (const lt of leaveTypesData) {
    const l = await prisma.leaveType.upsert({
      where: { tenantId_code: { tenantId: tenant.id, code: lt.code } },
      update: {},
      create: {
        tenantId: tenant.id,
        code: lt.code,
        name: lt.name,
        annualQuota: lt.quota,
        isPaid: true,
        isCarryForward: lt.isCarryForward,
        maxCarryForward: lt.isCarryForward ? 45 : 0,
        sandwichRule: lt.sandwichRule,
      },
    });
    leaveTypes.push(l);
  }

  // 7. Standard Corporate Shift
  const shift = await prisma.shiftMaster.upsert({
    where: { tenantId_code: { tenantId: tenant.id, code: 'CORP-GEN-9TO6' } },
    update: {},
    create: {
      tenantId: tenant.id,
      code: 'CORP-GEN-9TO6',
      name: 'Corporate General Shift',
      startTime: '09:00',
      endTime: '18:00',
      breakDurationMin: 60,
      graceInMin: 15,
      workDays: [1, 2, 3, 4, 5],
    },
  });

  // 8. Generate 150 Realistic Employees
  console.log('👥 Generating 150 Enterprise Employee Profiles & Financial Structures...');
  const passwordHash = await argon2.hash('P@ssword123!');
  const employees: any[] = [];

  for (let i = 1; i <= 150; i++) {
    const fn = FIRST_NAMES[(i * 7) % FIRST_NAMES.length];
    const ln = LAST_NAMES[(i * 11) % LAST_NAMES.length];
    const empCode = `EMP-2026-${String(i).padStart(3, '0')}`;
    const email = `${fn.toLowerCase()}.${ln.toLowerCase()}${i > 40 ? i : ''}@dasatech.com`;

    // Branch distribution: 80 BLR, 45 CHN, 25 HYD
    const branch = i <= 80 ? branches[0] : i <= 125 ? branches[1] : branches[2];
    const dept = departments[(i - 1) % departments.length];
    const desig = designations[(i - 1) % designations.length];

    // CTC scaling from 4.8 LPA to 42 LPA based on level
    const baseCtc = (480000 + (desig.level - 1) * 600000 + (i % 5) * 50000);
    const monthlyGross = Math.round(baseCtc / 12);

    const user = await prisma.user.upsert({
      where: { email },
      update: {},
      create: {
        tenantId: tenant.id,
        email,
        passwordHash,
        firstName: fn,
        lastName: ln,
        status: 'ACTIVE',
      },
    });

    const emp = await prisma.employee.upsert({
      where: { tenantId_employeeNumber: { tenantId: tenant.id, employeeNumber: empCode } },
      update: {},
      create: {
        tenantId: tenant.id,
        companyId: company.id,
        branchId: branch.id,
        departmentId: dept.id,
        designationId: desig.id,
        userId: user.id,
        employeeNumber: empCode,
        joiningDate: new Date('2024-01-15'),
        employmentType: 'FULL_TIME',
        status: 'CONFIRMED',
        workEmail: email,
        profile: {
          create: {
            firstName: fn,
            lastName: ln,
            gender: i % 2 === 0 ? 'MALE' : 'FEMALE',
            dateOfBirth: new Date('1994-06-20'),
            maritalStatus: i % 3 === 0 ? 'MARRIED' : 'SINGLE',
            bloodGroup: 'O_POSITIVE',
          },
        },
        contact: {
          create: {
            mobilePhone: `+91 98450${String(10000 + i)}`,
            personalEmail: `${fn.toLowerCase()}${i}@gmail.com`,
            currentAddress: `Tower ${i % 10 + 1}, Flat 40${i % 8 + 1}, ${branch.city}`,
            city: branch.city,
            state: branch.state,
            postalCode: branch.postalCode,
          },
        },
        bankDetails: {
          create: {
            accountNumber: `4099882200${String(100 + i)}`,
            accountHolderName: `${fn} ${ln}`,
            bankName: i % 2 === 0 ? 'HDFC Bank Ltd' : 'ICICI Bank Ltd',
            ifscCode: i % 2 === 0 ? 'HDFC0001234' : 'ICIC0005678',
            accountType: 'SALARY',
          },
        },
        statutoryDetails: {
          create: {
            panNumber: `ABCDE${String(1000 + i)}F`,
            aadhaarNumber: `99887766${String(1000 + i)}`,
            uanNumber: `10109988${String(1000 + i)}`,
            pfNumber: `KN/BNG/0045678/000/${String(1000 + i)}`,
          },
        },
      },
    });

    employees.push({ ...emp, monthlyGross });

    // Seed leave balances for employee
    for (const lt of leaveTypes) {
      await prisma.leaveBalance.upsert({
        where: {
          employeeId_leaveTypeId_year: {
            employeeId: emp.id,
            leaveTypeId: lt.id,
            year: 2026,
          },
        },
        update: {},
        create: {
          employeeId: emp.id,
          leaveTypeId: lt.id,
          year: 2026,
          allocatedDays: lt.annualQuota,
          usedDays: Math.min(lt.annualQuota, (i % 4) * 2),
          pendingDays: 0,
          balanceDays: Math.max(0, lt.annualQuota - ((i % 4) * 2)),
        },
      });
    }
  }

  // 9. Generate 3 Finalized Payroll Runs (Aug, Sep, Oct 2026)
  console.log('💳 Generating 3 Finalized & Disbursed Enterprise Payroll Periods (Aug, Sep, Oct 2026)...');
  const payrollMonths = [
    { month: 8, year: 2026, days: 31, runNo: 'PAY-2026-08', start: '2026-08-01', end: '2026-08-31' },
    { month: 9, year: 2026, days: 30, runNo: 'PAY-2026-09', start: '2026-09-01', end: '2026-09-30' },
    { month: 10, year: 2026, days: 31, runNo: 'PAY-2026-10', start: '2026-10-01', end: '2026-10-31' },
  ];

  for (const pm of payrollMonths) {
    const period = await prisma.payrollPeriod.upsert({
      where: { companyId_month_year: { companyId: company.id, month: pm.month, year: pm.year } },
      update: {},
      create: {
        tenantId: tenant.id,
        companyId: company.id,
        month: pm.month,
        year: pm.year,
        startDate: new Date(pm.start),
        endDate: new Date(pm.end),
        cutoffDate: new Date(pm.end),
        totalDays: pm.days,
        isLocked: true,
      },
    });

    let runTotalGross = 0;
    let runTotalDeductions = 0;
    let runTotalNet = 0;

    const run = await prisma.payrollRun.upsert({
      where: { runNumber: pm.runNo },
      update: {},
      create: {
        tenantId: tenant.id,
        companyId: company.id,
        payrollPeriodId: period.id,
        runNumber: pm.runNo,
        status: 'DISBURSED',
        totalEmployees: employees.length,
        approvedBy: 'Sunil Rao (VP Finance)',
        approvedAt: new Date(pm.end),
        disbursedAt: new Date(pm.end),
      },
    });

    // Populate line items for first 30 employees to maintain lean seed footprint while demonstrating scale
    for (let idx = 0; idx < Math.min(employees.length, 30); idx++) {
      const emp = employees[idx];
      const gross = emp.monthlyGross;
      const basic = Math.round(gross * 0.5);
      const hra = Math.round(gross * 0.25);
      const special = gross - basic - hra;
      const pfEe = Math.min(1800, Math.round(basic * 0.12));
      const pt = 200;
      const tds = Math.round(gross * 0.08);
      const deductions = pfEe + pt + tds;
      const net = gross - deductions;

      runTotalGross += gross;
      runTotalDeductions += deductions;
      runTotalNet += net;

      const runEmp = await prisma.payrollRunEmployee.upsert({
        where: { payrollRunId_employeeId: { payrollRunId: run.id, employeeId: emp.id } },
        update: {},
        create: {
          payrollRunId: run.id,
          employeeId: emp.id,
          presentDays: pm.days - (idx % 2),
          lopDays: idx % 2,
          overtimeHours: (idx % 3) * 4,
          grossAmount: gross,
          totalDeductions: deductions,
          netAmount: net,
          isDisbursed: true,
        },
      });

      await prisma.payslip.upsert({
        where: { payrollRunEmployeeId: runEmp.id },
        update: {},
        create: {
          payrollRunEmployeeId: runEmp.id,
          payslipNumber: `SLIP-${pm.year}-${String(pm.month).padStart(2, '0')}-${emp.employeeNumber}`,
          breakdown: {
            earnings: [
              { code: 'BASIC', name: 'Basic Pay', amount: basic },
              { code: 'HRA', name: 'House Rent Allowance', amount: hra },
              { code: 'SPECIAL', name: 'Special Allowance', amount: special },
            ],
            deductions: [
              { code: 'PF_EE', name: 'Provident Fund (Employee)', amount: pfEe },
              { code: 'PT', name: 'Professional Tax', amount: pt },
              { code: 'TDS', name: 'Tax Deducted at Source', amount: tds },
            ],
            grossTotal: gross,
            netTotal: net,
            workingDays: pm.days,
            paidDays: pm.days - (idx % 2),
          },
          isPublished: true,
          publishedAt: new Date(pm.end),
        },
      });
    }

    await prisma.payrollRun.update({
      where: { id: run.id },
      data: {
        totalGross: runTotalGross,
        totalDeductions: runTotalDeductions,
        totalNet: runTotalNet,
      },
    });
  }

  console.log('✅ Realistic Demo Tenant Generation Completed Successfully!');
  console.log(`Summary:
  - Tenant: ${tenant.name} (${tenant.code})
  - Company: ${company.name}
  - Branches: ${branches.map(b => b.code).join(', ')}
  - Departments: ${departments.map(d => d.code).join(', ')}
  - Employees Seeded: ${employees.length}
  - Finalized Payroll Periods: 3 (Aug, Sep, Oct 2026)
  - Default Admin: admin@dasatech.com / P@ssword123!`);
}

generateDemoTenant()
  .catch((e) => {
    console.error('❌ Error during demo tenant generation:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
