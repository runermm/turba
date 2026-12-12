import { migrate } from "drizzle-orm/postgres-js/migrator";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { adminClient } from "./client.ts";

/**
 * Applies every pending migration as the ADMIN role (table owner, BYPASSRLS).
 * Run with: pnpm db:migrate
 *
 * TURBA: drizzle runs all pending migrations in ONE transaction, and on a
 * fresh database that fails with 55P04 (an enum value added and used in the
 * same transaction). Then this applies them one transaction at a time, by
 * pointing the migrator at a copy of the folder whose journal grows by one
 * entry per round. Already-applied entries are skipped as usual.
 */
const { sql, db } = adminClient();
const FOLDER = "./drizzle";

try {
  try {
    await migrate(db, { migrationsFolder: FOLDER });
  } catch (err) {
    if ((err as { cause?: { code?: string }; code?: string })?.cause?.code !== "55P04" && (err as { code?: string })?.code !== "55P04") throw err;
    console.log("one-transaction migrate hit 55P04; applying migrations one at a time");
    const journal = JSON.parse(fs.readFileSync(path.join(FOLDER, "meta/_journal.json"), "utf8")) as { entries: unknown[] };
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "turba-migrate-"));
    fs.cpSync(FOLDER, tmp, { recursive: true });
    for (let n = 1; n <= journal.entries.length; n++) {
      fs.writeFileSync(path.join(tmp, "meta/_journal.json"), JSON.stringify({ ...journal, entries: journal.entries.slice(0, n) }));
      await migrate(db, { migrationsFolder: tmp });
    }
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  console.log("migrations applied");
} finally {
  await sql.end();
}
