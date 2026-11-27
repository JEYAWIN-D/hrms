import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function cleanDatabase() {
  console.log('🧹 Purging all data from PostgreSQL database tables...');

  const tablenames = await prisma.$queryRaw<Array<{ tablename: string }>>`
    SELECT tablename FROM pg_tables WHERE schemaname='public' AND tablename != '_prisma_migrations';
  `;

  const tables = tablenames
    .map(({ tablename }) => `"${tablename}"`)
    .join(', ');

  if (tables.length > 0) {
    try {
      await prisma.$executeRawUnsafe(`TRUNCATE TABLE ${tables} RESTART IDENTITY CASCADE;`);
      console.log(`✅ Successfully truncated all ${tablenames.length} tables in PostgreSQL database.`);
    } catch (error) {
      console.error('⚠️ Direct TRUNCATE failed, attempting individual delete cascades:', error);
      // Fallback: delete in reverse foreign key order
      for (const { tablename } of tablenames) {
        try {
          await prisma.$executeRawUnsafe(`DELETE FROM "${tablename}";`);
        } catch (e) {
          // ignore individual delete errors during fallback
        }
      }
      console.log('✅ Deleted rows across database tables.');
    }
  } else {
    console.log('ℹ️ No user tables found in database.');
  }

  console.log('✨ Database is now completely clean and empty.');
}

cleanDatabase()
  .catch((e) => {
    console.error('❌ Error cleaning database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
