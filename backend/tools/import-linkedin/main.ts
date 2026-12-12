/**
 * TURBA: import a person's own LinkedIn posts onto their Turba profile wall.
 *
 *   node --env-file=.env --experimental-strip-types tools/import-linkedin/main.ts \
 *     --email you@example.com --csv /path/to/Shares.csv [--run] [--include-reposts]
 *
 * Without `--run` it only prints what it would import (a dry run).
 *
 * The input is `Shares.csv` from LinkedIn's own data export (Settings → Data
 * privacy → Get a copy of your data). Columns are found by name: Date,
 * ShareLink, ShareCommentary, SharedUrl, MediaUrl, Visibility. LinkedIn's
 * `Date` is UTC.
 *
 * Posts are written straight into the profile group (`groups.profile_user_id`)
 * with the original date as created/published/bumped time, so they sit in the
 * past of the wall and the feed instead of on top of it. That is also why it
 * does NOT go through `POST /groups/:ref/posts`: `publishPost` would notify
 * every friend and follower once per imported post.
 *
 * Re-runnable: a post whose LinkedIn link is already in a wall post is skipped.
 * Give it the ADMIN url (`DATABASE_ADMIN_URL`), since RLS hides rows otherwise.
 */
import { readFileSync } from "node:fs";
import postgres from "postgres";
import { renderBody } from "../../src/lib/markdown.ts";

interface Args {
  email: string;
  csv: string;
  run: boolean;
  includeReposts: boolean;
}

function parseArgs(argv: string[]): Args {
  const out: Partial<Args> = { run: false, includeReposts: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--email") out.email = argv[++i];
    else if (a === "--csv") out.csv = argv[++i];
    else if (a === "--run") out.run = true;
    else if (a === "--include-reposts") out.includeReposts = true;
    else {
      console.error(`Ukjent valg: ${a}`);
      process.exit(1);
    }
  }
  if (!out.email || !out.csv) {
    console.error("Bruk: main.ts --email <e-post på Turba> --csv <Shares.csv> [--run] [--include-reposts]");
    process.exit(1);
  }
  return out as Args;
}

/** RFC 4180 CSV: quoted fields, "" for a quote, newlines inside quotes. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  const s = text.replace(/^﻿/, "");
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quoted) {
      if (c === '"') {
        if (s[i + 1] === '"') {
          field += '"';
          i++;
        } else quoted = false;
      } else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && s[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else field += c;
  }
  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((f) => f.trim() !== ""));
}

export interface LinkedInPost {
  date: Date;
  link: string;
  text: string;
  sharedUrl: string;
  mediaUrl: string;
}

export function readShares(csv: string): LinkedInPost[] {
  const [header, ...rows] = parseCsv(csv);
  if (!header) return [];
  const col = (name: string) => header.findIndex((h) => h.trim().toLowerCase() === name.toLowerCase());
  const iDate = col("Date");
  const iLink = col("ShareLink");
  const iText = col("ShareCommentary");
  if (iDate < 0 || iText < 0) {
    throw new Error(`Fant ikke kolonnene Date og ShareCommentary. Overskriften er: ${header.join(", ")}`);
  }
  const iShared = col("SharedUrl");
  const iMedia = col("MediaUrl");
  const get = (r: string[], i: number) => (i >= 0 ? (r[i] ?? "").trim() : "");
  return rows
    .map((r) => {
      const raw = get(r, iDate);
      const date = new Date(/^\d{4}-\d{2}-\d{2} \d/.test(raw) ? `${raw.replace(" ", "T")}Z` : raw);
      return {
        date,
        link: get(r, iLink),
        text: (r[iText] ?? "").trim(),
        sharedUrl: get(r, iShared),
        mediaUrl: get(r, iMedia),
      };
    })
    .filter((p) => !Number.isNaN(p.date.getTime()))
    .sort((a, b) => a.date.getTime() - b.date.getTime());
}

/** Plain LinkedIn text → Markdown that renders as the same text. URLs are left as they are, so they still link. */
export function escapeMarkdown(text: string): string {
  const escapeRun = (run: string) => run.replace(/([\\`*_[\]<>|~])/g, "\\$1");
  return text
    .split("\n")
    .map((line) => {
      const escaped = line
        .split(/(https?:\/\/\S+)/)
        .map((part, i) => (i % 2 === 1 ? part : escapeRun(part)))
        .join("");
      // A line that would start a heading, list, quote or rule stays text.
      return escaped
        .replace(/^(\s*)(\d+)([.)]\s)/, "$1$2\\$3")
        .replace(/^(\s*)(#{1,6}\s|[-+]\s|>|={3,}|-{3,})/, "$1\\$2");
    })
    .join("\n");
}

export function bodyFor(p: LinkedInPost): string {
  const parts: string[] = [];
  if (p.text) parts.push(escapeMarkdown(p.text));
  if (p.sharedUrl && /^https?:\/\//.test(p.sharedUrl) && !p.text.includes(p.sharedUrl)) parts.push(p.sharedUrl);
  if (p.link && /^https?:\/\//.test(p.link)) parts.push(`*[Opprinnelig publisert på LinkedIn](${p.link})*`);
  return parts.join("\n\n");
}

async function main(): Promise<void> {
  const args = parseArgs(process.argv.slice(2));
  const url = process.env.DATABASE_ADMIN_URL;
  if (!url) {
    console.error("DATABASE_ADMIN_URL mangler. Kjør fra backend/ med --env-file=.env.");
    process.exit(1);
  }
  const all = readShares(readFileSync(args.csv, "utf8"));
  const posts = all.filter((p) => p.text !== "" || (args.includeReposts && (p.sharedUrl || p.link)));
  console.log(`Fant ${all.length} rader i ${args.csv}, ${posts.length} med egen tekst${args.includeReposts ? " eller deling" : ""}.`);

  const sql = postgres(url, { max: 1, prepare: false, onnotice: () => {} });
  try {
    const [user] = await sql<{ id: string; name: string | null }[]>`
      SELECT id, concat_ws(' ', first_name, last_name) AS name FROM users
      WHERE lower(email) = lower(${args.email}) AND deleted_at IS NULL`;
    if (!user) throw new Error(`Fant ingen bruker med e-posten ${args.email}.`);
    const [group] = await sql<{ id: string }[]>`
      SELECT id FROM groups WHERE profile_user_id = ${user.id} AND deleted_at IS NULL`;
    if (!group) throw new Error(`${user.name} har ingen profilvegg (groups.profile_user_id).`);
    const existing = await sql<{ body_raw: string }[]>`
      SELECT body_raw FROM posts WHERE group_id = ${group.id} AND parent_id IS NULL AND deleted_at IS NULL`;
    const already = (p: LinkedInPost) => p.link !== "" && existing.some((e) => e.body_raw.includes(p.link));

    const todo = posts.filter((p) => !already(p));
    console.log(`Bruker: ${user.name} (id ${user.id}). Allerede importert: ${posts.length - todo.length}. Nye: ${todo.length}.`);
    for (const p of todo.slice(0, 5)) {
      console.log(`  ${p.date.toISOString().slice(0, 10)}  ${p.text.replace(/\s+/g, " ").slice(0, 70)}`);
    }
    if (todo.length > 5) console.log(`  … og ${todo.length - 5} til`);
    if (!args.run) {
      console.log("\nDette var en prøvekjøring. Legg til --run for å importere.");
      return;
    }

    await sql.begin(async (tx) => {
      for (const p of todo) {
        const raw = bodyFor(p);
        const { bodyHtml, bodyBlocks } = renderBody(raw);
        const at = p.date.toISOString();
        await tx`
          INSERT INTO posts (container_type, container_id, group_id, author_id,
                             body_raw, body_html, body_blocks,
                             created_at, updated_at, published_at, bumped_at)
          VALUES ('group', ${group.id}, ${group.id}, ${user.id},
                  ${raw}, ${bodyHtml}, ${tx.json(bodyBlocks as never)},
                  ${at}, ${at}, ${at}, ${at})`;
      }
    });
    console.log(`Ferdig: ${todo.length} innlegg lagt på profilveggen til ${user.name}.`);
  } finally {
    await sql.end();
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((e: unknown) => {
    console.error(e instanceof Error ? e.message : e);
    process.exit(1);
  });
}
