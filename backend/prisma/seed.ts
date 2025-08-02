import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create sample accounts
  const account1 = await prisma.account.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      name: 'Leia Chia',
      balance: 1000.00
    },
  });

  const account2 = await prisma.account.upsert({
    where: { id: 2 },
    update: {},
    create: {
      id: 2,
      name: 'Luke Chia Salinas',
      balance: 500.00
    },
  });

  console.log('✅ Created accounts:', { account1, account2 });
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  }); 