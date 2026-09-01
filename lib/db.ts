import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

type Sql = NeonQueryFunction<false, false>;

let sql: Sql | null = null;
let initialized: Promise<void> | null = null;

export function getDatabaseUrl(): string {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL is not set. Connect Neon/Vercel Postgres and add DATABASE_URL to the project environment.",
    );
  }
  return url;
}

export function getSql(): Sql {
  if (!sql) {
    sql = neon(getDatabaseUrl());
  }
  return sql;
}

export async function ensureDatabase(): Promise<Sql> {
  const client = getSql();
  if (!initialized) {
    initialized = createTables(client);
  }
  await initialized;
  return client;
}

async function createTables(client: Sql): Promise<void> {
  await client`
    CREATE TABLE IF NOT EXISTS writer (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      name TEXT NOT NULL,
      title TEXT NOT NULL,
      bio JSONB NOT NULL,
      tagline JSONB NOT NULL
    )
  `;

  await client`
    CREATE TABLE IF NOT EXISTS poetries (
      id TEXT PRIMARY KEY,
      title_urdu TEXT NOT NULL DEFAULT '',
      title_roman TEXT NOT NULL DEFAULT '',
      title_english TEXT NOT NULL DEFAULT '',
      content_urdu TEXT NOT NULL DEFAULT '',
      content_roman TEXT NOT NULL DEFAULT '',
      content_english TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL
    )
  `;

  await client`
    CREATE TABLE IF NOT EXISTS novels (
      id TEXT PRIMARY KEY,
      title_urdu TEXT NOT NULL DEFAULT '',
      title_roman TEXT NOT NULL DEFAULT '',
      title_english TEXT NOT NULL DEFAULT '',
      description_urdu TEXT NOT NULL DEFAULT '',
      description_roman TEXT NOT NULL DEFAULT '',
      description_english TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL
    )
  `;

  await client`
    CREATE TABLE IF NOT EXISTS novel_chapters (
      id TEXT PRIMARY KEY,
      novel_id TEXT NOT NULL REFERENCES novels(id) ON DELETE CASCADE,
      chapter_order INTEGER NOT NULL DEFAULT 0,
      title_urdu TEXT NOT NULL DEFAULT '',
      title_roman TEXT NOT NULL DEFAULT '',
      title_english TEXT NOT NULL DEFAULT '',
      content_urdu TEXT NOT NULL DEFAULT '',
      content_roman TEXT NOT NULL DEFAULT '',
      content_english TEXT NOT NULL DEFAULT ''
    )
  `;

  await client`
    CREATE INDEX IF NOT EXISTS novel_chapters_novel_id_idx
    ON novel_chapters(novel_id)
  `;

  await client`
    CREATE TABLE IF NOT EXISTS songs (
      id TEXT PRIMARY KEY,
      title_urdu TEXT NOT NULL DEFAULT '',
      title_roman TEXT NOT NULL DEFAULT '',
      title_english TEXT NOT NULL DEFAULT '',
      youtube_url TEXT NOT NULL,
      description_urdu TEXT NOT NULL DEFAULT '',
      description_roman TEXT NOT NULL DEFAULT '',
      description_english TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL
    )
  `;
}
