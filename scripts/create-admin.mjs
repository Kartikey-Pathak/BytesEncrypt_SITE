import bcrypt from "bcryptjs";
import fs from "fs";
import path from "path";
import { createClient } from "@libsql/client";

const [, , usernameArg, passwordArg] = process.argv;

if (!usernameArg || !passwordArg) {
  console.error(
    "Usage: npm run create-admin -- <username> <password>"
  );
  process.exit(1);
}

if (passwordArg.length < 8) {
  console.error("Error: Password must be at least 8 characters long.");
  process.exit(1);
}

const username = usernameArg.trim();
const passwordHash = await bcrypt.hash(passwordArg, 12);
const now = new Date().toISOString();

const dbUrl = process.env.DATABASE_URL || "file:data/bytesencrypt.db";
if (dbUrl.startsWith("file:")) {
  const dir = path.dirname(path.resolve(process.cwd(), dbUrl.slice(5)));
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

const client = createClient({
  url: dbUrl,
  authToken: process.env.DATABASE_AUTH_TOKEN || undefined,
});

await client.executeMultiple(`
  CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    passwordHash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'admin',
    createdAt TEXT NOT NULL,
    updatedAt TEXT NOT NULL
  );
`);

const existing = await client.execute({
  sql: "SELECT id FROM admins WHERE username = ? LIMIT 1",
  args: [username],
});

if (existing.rows.length > 0) {
  await client.execute({
    sql: "UPDATE admins SET passwordHash = ?, updatedAt = ? WHERE username = ?",
    args: [passwordHash, now, username],
  });
  console.log(`Updated password for admin user "${username}".`);
} else {
  await client.execute({
    sql: `INSERT INTO admins (username, passwordHash, role, createdAt, updatedAt)
          VALUES (?, ?, 'admin', ?, ?)`,
    args: [username, passwordHash, now, now],
  });
  console.log(`Created admin user "${username}".`);
}

console.log("\nOptional .env values:");
console.log(`ADMIN_USERNAME=${username}`);
console.log(`ADMIN_PASSWORD_HASH=${passwordHash}`);
