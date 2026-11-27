import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting Enterprise Seed Execution for DASA TECH HRMS...');

  // 1. Create Core Multi-Tenant Instance
  const tenant = await prisma.tenant.upsert({
    where: { code: 'DASA-GLOBAL' },
    update: {},
    create: {
      code: 'DASA-GLOBAL',
      name: 'Dasa Technologies Group',
      subdomain: 'dasaglobal',
      status: 'ACTIVE',
      settings: {
        supportedIndustries: [
          'IT_AND_SOFTWARE',
          'MANUFACTURING',
          'HOSPITAL',
          'EDUCATION',
          'RETAIL',
        ],
        multiCompanyEnabled: true,
        defaultTimezone: 'Asia/Kolkata',
      },
    },
  });
  console.log(`✅ Tenant created: ${tenant.name} (${tenant.code})`);

  // 2. Create Primary Legal Company
  const company = await prisma.company.upsert({
    where: { tenantId_code: { tenantId: tenant.id, code: 'DASA-IN' } },
    update: {},
    create: {
      tenantId: tenant.id,
      code: 'DASA-IN',
      name: 'Dasa Technologies India Pvt Ltd',
      legalName: 'Dasa Technologies India Private Limited',
      taxId: '29ABCDE1234F1Z5',
      pan: 'ABCDE1234F',
      cin: 'U72200KA2020PTC123456',
      timezone: 'Asia/Kolkata',
      currency: 'INR',
    },
  });
  console.log(`✅ Company created: ${company.name}`);

  // 3. Branches
  const hqBranch = await prisma.branch.upsert({
    where: { companyId_code: { companyId: company.id, code: 'BLR-HQ' } },
    update: {},
    create: {
      tenantId: tenant.id,
      companyId: company.id,
      code: 'BLR-HQ',
      name: 'Bangalore Technology Campus',
      isHeadquarters: true,
      addressLine1: 'Global Tech Park, Outer Ring Road',
      city: 'Bangalore',
      state: 'Karnataka',
      country: 'India',
      postalCode: '560103',
      latitude: 12.9279,
      longitude: 77.6833,
      geofenceRadius: 200,
    },
  });

  const plantBranch = await prisma.branch.upsert({
    where: { companyId_code: { companyId: company.id, code: 'CHN-PLANT' } },
    update: {},
    create: {
      tenantId: tenant.id,
      companyId: company.id,
      code: 'CHN-PLANT',
      name: 'Chennai Manufacturing Complex',
      isHeadquarters: false,
      addressLine1: 'Oragadam Industrial Corridor',
      city: 'Chennai',
      state: 'Tamil Nadu',
      country: 'India',
      postalCode: '602105',
      latitude: 12.8342,
      longitude: 79.9528,
      geofenceRadius: 500,
    },
  });
  console.log('✅ Branches created: BLR-HQ and CHN-PLANT');

  // 4. Departments & Designations
  const engDept = await prisma.department.upsert({
    where: { companyId_code: { companyId: company.id, code: 'ENG' } },
    update: {},
    create: {
      tenantId: tenant.id,
      companyId: company.id,
      code: 'ENG',
      name: 'Software Engineering & AI',
      costCentreCode: 'CC-TECH-01',
    },
  });

  const opsDept = await prisma.department.upsert({
    where: { companyId_code: { companyId: company.id, code: 'OPS' } },
    update: {},
    create: {
      tenantId: tenant.id,
      companyId: company.id,
      code: 'OPS',
      name: 'Manufacturing & Operations',
      costCentreCode: 'CC-OPS-02',
    },
  });

  const archDesignation = await prisma.designation.upsert({
    where: { companyId_code: { companyId: company.id, code: 'ARCH-PRIN' } },
    update: {},
    create: {
      tenantId: tenant.id,
      companyId: company.id,
      code: 'ARCH-PRIN',
      title: 'Principal Architect',
      level: 6,
    },
  });

  const leadDesignation = await prisma.designation.upsert({
    where: { companyId_code: { companyId: company.id, code: 'PROD-LEAD' } },
    update: {},
    create: {
      tenantId: tenant.id,
      companyId: company.id,
      code: 'PROD-LEAD',
      title: 'Production Line Lead',
      level: 4,
    },
  });

  // 5. System Administrator User & Role
  const hashedPassword = await argon2.hash('P@ssword123!');

  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@dasatech.com' },
    update: {},
    create: {
      tenantId: tenant.id,
      email: 'admin@dasatech.com',
      passwordHash: hashedPassword,
      firstName: 'Enterprise',
      lastName: 'Administrator',
      isSuperAdmin: true,
      status: 'ACTIVE',
    },
  });

  const adminRole = await prisma.role.upsert({
    where: { tenantId_code: { tenantId: tenant.id, code: 'SUPER_ADMIN' } },
    update: {},
    create: {
      tenantId: tenant.id,
      code: 'SUPER_ADMIN',
      name: 'Enterprise Super Administrator',
      isSystem: true,
    },
  });

  await prisma.userRole.upsert({
    where: { userId_roleId: { userId: adminUser.id, roleId: adminRole.id } },
    update: {},
    create: {
      userId: adminUser.id,
      roleId: adminRole.id,
      companyId: company.id,
      branchId: hqBranch.id,
    },
  });
  console.log('✅ Enterprise Admin User seeded: admin@dasatech.com / P@ssword123!');

  // 6. Leave Types
  await prisma.leaveType.upsert({
    where: { tenantId_code: { tenantId: tenant.id, code: 'PL' } },
    update: {},
    create: {
      tenantId: tenant.id,
      code: 'PL',
      name: 'Privilege / Earned Leave',
      isPaid: true,
      isCarryForward: true,
      maxCarryForward: 45,
      annualQuota: 18,
      sandwichRule: false,
    },
  });

  await prisma.leaveType.upsert({
    where: { tenantId_code: { tenantId: tenant.id, code: 'CL' } },
    update: {},
    create: {
      tenantId: tenant.id,
      code: 'CL',
      name: 'Casual Leave',
      isPaid: true,
      isCarryForward: false,
      annualQuota: 12,
      sandwichRule: false,
    },
  });
  console.log('✅ Leave types seeded (PL, CL)');

  // 7. Salary Components
  const basicComp = await prisma.salaryComponent.upsert({
    where: { tenantId_code: { tenantId: tenant.id, code: 'BASIC' } },
    update: {},
    create: {
      tenantId: tenant.id,
      code: 'BASIC',
      name: 'Basic Pay',
      type: 'EARNING',
      calculationType: 'PERCENTAGE_OF_GROSS',
      percentageValue: 50.0,
      isTaxable: true,
      isProRata: true,
      sortOrder: 1,
    },
  });

  const hraComp = await prisma.salaryComponent.upsert({
    where: { tenantId_code: { tenantId: tenant.id, code: 'HRA' } },
    update: {},
    create: {
      tenantId: tenant.id,
      code: 'HRA',
      name: 'House Rent Allowance',
      type: 'EARNING',
      calculationType: 'PERCENTAGE_OF_BASIC',
      percentageValue: 50.0,
      isTaxable: true,
      isProRata: true,
      sortOrder: 2,
    },
  });

  const pfComp = await prisma.salaryComponent.upsert({
    where: { tenantId_code: { tenantId: tenant.id, code: 'PF_EE' } },
    update: {},
    create: {
      tenantId: tenant.id,
      code: 'PF_EE',
      name: 'Provident Fund (Employee)',
      type: 'STATUTORY_EMPLOYEE',
      calculationType: 'PERCENTAGE_OF_BASIC',
      percentageValue: 12.0,
      isTaxable: false,
      isProRata: true,
      sortOrder: 10,
    },
  });
  console.log('✅ Statutory salary components seeded (BASIC, HRA, PF)');

  // 8. Shift Masters
  await prisma.shiftMaster.upsert({
    where: { tenantId_code: { tenantId: tenant.id, code: 'GEN-01' } },
    update: {},
    create: {
      tenantId: tenant.id,
      code: 'GEN-01',
      name: 'General Corporate Shift',
      startTime: '09:00',
      endTime: '18:00',
      breakDurationMin: 60,
      graceInMin: 15,
      isNightShift: false,
      workDays: [1, 2, 3, 4, 5],
    },
  });
  console.log('✅ Shift masters seeded.');

  console.log('🎉 Enterprise Seed Completed Successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error during database seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
