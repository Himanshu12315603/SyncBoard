import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  // Create multiple users
  await prisma.user.createMany({
    data: [
      { username: "alice@example.com", password: "Alice" },
      { username: "bob@example.com", password: "Bob" },
      { username: "charlie@example.com", password: "Charlie" },
      { username: "diana@example.com", password: "Diana" },
      { username: "eve@example.com", password: "Eve" },
      { username: "frank@example.com", password: "Frank" },
      { username: "grace@example.com", password: "Grace" },
      { username: "henry@example.com", password: "Henry" },
      { username: "isabella@example.com", password: "Isabella" },
      { username: "jack@example.com", password: "Jack" },
    ],
    skipDuplicates: true, // prevents errors if you run the seed multiple times
  });

  console.log("Seed data inserted!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });