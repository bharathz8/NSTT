import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/crypto.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../../../.env") });
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const prisma = new PrismaClient();

async function main() {
  const email = (process.env.ADMIN_EMAIL || process.argv[2] || "").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || process.argv[3] || "";
  const displayName = (process.env.ADMIN_DISPLAY_NAME || process.argv[4] || "NS Administrator").trim();

  if (!email || !password || password.length < 10) {
    console.error(
      "Usage: Set ADMIN_EMAIL and ADMIN_PASSWORD (min 10 chars) in env or pass as args: create-admin <email> <password> [displayName]",
    );
    process.exit(1);
  }

  const passwordHash = await hashPassword(password);

  const admin = await prisma.adminUser.upsert({
    where: { email },
    update: { passwordHash, displayName, isActive: true },
    create: { email, passwordHash, displayName, isActive: true },
  });

  console.log(`Admin user ready: ${admin.email} (${admin.displayName})`);
}

main()
  .catch((err) => {
    console.error("Failed to create admin user:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
