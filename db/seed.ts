import "dotenv/config";
import { prisma } from "@/lib/prisma";
import sampleData from "./sample-data";

async function main() {
  try {
    console.log("Cleaning database...");
    await prisma.product.deleteMany();
    await prisma.account.deleteMany();
    await prisma.session.deleteMany();
    await prisma.verificationToken.deleteMany();
    await prisma.user.deleteMany();

    console.log("Seeding products...");
    await prisma.product.createMany({
      data: sampleData.products,
    });

    await prisma.user.createMany({ data: sampleData.users });

    console.log("Seeding completed successfully.");
  } catch (error) {
    console.error("Error during seed:", error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
