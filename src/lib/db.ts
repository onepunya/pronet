/**
 * Koneksi Postgres (Neon, Supabase, Vercel Postgres, dsb.) lewat `pg`.
 * Server-only: panggil dari handler createServerFn saja.
 *
 * Set environment variable DATABASE_URL di Vercel. Tabel dibuat otomatis
 * saat pertama dipakai, jadi tidak perlu langkah migrasi saat build.
 * Tanpa DATABASE_URL, situs tetap tampil dengan konten bawaan, tetapi
 * perubahan dari panel admin tidak bisa disimpan.
 */
import pg from "pg";

export interface Sql {
  <T = Record<string, unknown>>(strings: TemplateStringsArray, ...values: unknown[]): Promise<T[]>;
}

const globalRef = globalThis as typeof globalThis & { __mpnPool__?: pg.Pool; __mpnReady__?: Promise<void> };

export function hasDatabase(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim());
}

function getPool(): pg.Pool {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) throw new Error("DATABASE_URL belum diatur.");
  globalRef.__mpnPool__ ??= new pg.Pool({
    connectionString: url,
    max: 3,
    ssl: /sslmode=disable|localhost|127\.0\.0\.1/.test(url) ? undefined : { rejectUnauthorized: false },
  });
  return globalRef.__mpnPool__;
}

async function ensureSchema(pool: pg.Pool): Promise<void> {
  globalRef.__mpnReady__ ??= pool
    .query(
      `create table if not exists site_settings (
        id integer primary key,
        pin_hash text not null,
        content text not null,
        updated_at timestamptz not null default now()
      )`,
    )
    .then(() => undefined)
    .catch((err) => {
      globalRef.__mpnReady__ = undefined;
      throw err;
    });
  await globalRef.__mpnReady__;
}

export async function getSql(): Promise<Sql> {
  const pool = getPool();
  await ensureSchema(pool);
  return async <T = Record<string, unknown>>(strings: TemplateStringsArray, ...values: unknown[]) => {
    let text = strings[0];
    for (let i = 0; i < values.length; i += 1) text += `$${i + 1}${strings[i + 1]}`;
    const res = await pool.query(text, values);
    return res.rows as T[];
  };
}
