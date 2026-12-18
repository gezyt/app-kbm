import { db } from "./index";
import { users } from "./schema";

const DEFAULT_EMAIL = process.env.SEED_EMAIL ?? "guru@gezyteach.local";
const DEFAULT_PASSWORD = process.env.SEED_PASSWORD;
const DEFAULT_NAME = process.env.SEED_NAME ?? "Guru GezyTeach";

if (!DEFAULT_PASSWORD || DEFAULT_PASSWORD.length < 8) {
  console.error(
    "SEED_PASSWORD wajib diisi (minimal 8 karakter). Contoh:\n" +
      '  SEED_PASSWORD="password-kuat-anda" bun run db:seed',
  );
  process.exit(1);
}

async function main() {
  const existing = await db.query.users.findFirst({
    where: (u, { eq }) => eq(u.email, DEFAULT_EMAIL),
  });

  if (existing) {
    console.log(`User default sudah ada: ${DEFAULT_EMAIL}`);
    return;
  }

  const passwordHash = await Bun.password.hash(DEFAULT_PASSWORD);

  await db.insert(users).values({
    name: DEFAULT_NAME,
    email: DEFAULT_EMAIL,
    passwordHash,
    role: "admin",
  });

  console.log("User default dibuat:");
  console.log(`  email    : ${DEFAULT_EMAIL}`);
  console.log("Password sesuai SEED_PASSWORD yang Anda isi.");
}

main();
