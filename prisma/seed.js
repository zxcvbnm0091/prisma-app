const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('password123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      name: 'Admin User',
      password: hashedPassword,
      posts: {
        create: { title: 'Hello World', content: 'First post!', published: true },
      },
    },
  });
  console.log('Seeded:', user);
}

main().catch(console.error).finally(() => prisma.$disconnect());
