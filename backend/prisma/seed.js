import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.user.create({
    data: {
      username: "admin",
      password: "admin123",
      role: "admin",
    },
  });

  console.log("Seeded admin user → username: admin, password: admin123");
}

main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());
