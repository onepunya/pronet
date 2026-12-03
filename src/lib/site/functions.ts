import { createServerFn } from "@tanstack/react-start";
import { getSql, hasDatabase } from "@/lib/db";
import { defaultContent, normalizeContent, type SiteContent } from "@/lib/site/content";

const DEFAULT_PIN = "mitrapronet";

type PinRow = { pin_hash: string; content: string };

export type SitePayload = {
  content: SiteContent;
  pinIsDefault: boolean;
};

const gate = { fails: 0, until: 0 };

function blocked(): string | null {
  if (Date.now() < gate.until) {
    return "Terlalu banyak percobaan. Tunggu sebentar, lalu coba lagi.";
  }
  return null;
}

function noteFail() {
  gate.fails += 1;
  if (gate.fails >= 6) {
    gate.until = Date.now() + 45_000;
    gate.fails = 0;
  }
}

function noteOk() {
  gate.fails = 0;
  gate.until = 0;
}

async function hashPin(pin: string) {
  const { scryptSync, randomBytes } = await import("node:crypto");
  const salt = randomBytes(16);
  const hash = scryptSync(pin, salt, 32);
  return `scrypt:${salt.toString("hex")}:${hash.toString("hex")}`;
}

async function pinMatches(pin: string, stored: string) {
  const { scryptSync, timingSafeEqual } = await import("node:crypto");
  const [kind, saltHex, hashHex] = stored.split(":");
  if (kind !== "scrypt" || !saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, "hex");
  const actual = scryptSync(pin, Buffer.from(saltHex, "hex"), 32);
  if (expected.length !== actual.length) return false;
  return timingSafeEqual(expected, actual);
}

async function readRow(): Promise<PinRow> {
  const sql = await getSql();
  const existing = await sql<PinRow>`select pin_hash, content from site_settings where id = 1`;
  if (existing[0]) return existing[0];
  const pinHash = await hashPin(DEFAULT_PIN);
  const content = JSON.stringify(defaultContent);
  await sql`
    insert into site_settings (id, pin_hash, content)
    values (1, ${pinHash}, ${content})
    on conflict (id) do nothing
  `;
  const again = await sql<PinRow>`select pin_hash, content from site_settings where id = 1`;
  if (!again[0]) throw new Error("Pengaturan situs belum siap.");
  return again[0];
}

function parseContent(raw: string): SiteContent {
  try {
    return normalizeContent(JSON.parse(raw) as unknown);
  } catch {
    return defaultContent;
  }
}

async function assertPin(pin: string): Promise<{ ok: true; row: PinRow } | { ok: false; error: string }> {
  const wait = blocked();
  if (wait) return { ok: false, error: wait };
  if (!pin.trim()) return { ok: false, error: "Sandi wajib diisi." };
  if (!hasDatabase()) {
    return { ok: false, error: "Database belum terhubung. Atur DATABASE_URL di pengaturan Vercel." };
  }
  let row: PinRow;
  try {
    row = await readRow();
  } catch (error) {
    console.error(error);
    return { ok: false, error: "Database tidak bisa dihubungi. Periksa DATABASE_URL." };
  }
  if (!(await pinMatches(pin, row.pin_hash))) {
    noteFail();
    return { ok: false, error: "Sandi salah." };
  }
  noteOk();
  return { ok: true, row };
}

export const getSite = createServerFn({ method: "GET" }).handler(async (): Promise<SitePayload> => {
  try {
    const row = await readRow();
    return {
      content: parseContent(row.content),
      pinIsDefault: await pinMatches(DEFAULT_PIN, row.pin_hash),
    };
  } catch (error) {
    console.error(error);
    return { content: defaultContent, pinIsDefault: true };
  }
});

export const checkPin = createServerFn({ method: "POST" })
  .validator((pin: unknown) => (typeof pin === "string" ? pin : ""))
  .handler(async ({ data: pin }) => {
    const result = await assertPin(pin);
    if (!result.ok) return result;
    return { ok: true as const };
  });

export const saveSite = createServerFn({ method: "POST" })
  .validator((input: unknown) => input)
  .handler(async ({ data }) => {
    const body = data && typeof data === "object" ? (data as { pin?: unknown; content?: unknown }) : {};
    const pin = typeof body.pin === "string" ? body.pin : "";
    const result = await assertPin(pin);
    if (!result.ok) return result;
    const content = normalizeContent(body.content);
    const serialized = JSON.stringify(content);
    if (serialized.length > 650_000) {
      return { ok: false as const, error: "Data terlalu besar. Gunakan logo yang lebih ringan." };
    }
    const sql = await getSql();
    await sql`
      update site_settings
      set content = ${serialized}, updated_at = now()
      where id = 1
    `;
    return { ok: true as const, content };
  });

export const changePin = createServerFn({ method: "POST" })
  .validator((input: unknown) => input)
  .handler(async ({ data }) => {
    const body = data && typeof data === "object" ? (data as { pin?: unknown; next?: unknown }) : {};
    const pin = typeof body.pin === "string" ? body.pin : "";
    const next = typeof body.next === "string" ? body.next.trim() : "";
    if (next.length < 6) {
      return { ok: false as const, error: "Sandi baru minimal 6 karakter." };
    }
    if (next.length > 64) {
      return { ok: false as const, error: "Sandi baru terlalu panjang." };
    }
    const result = await assertPin(pin);
    if (!result.ok) return result;
    const pinHash = await hashPin(next);
    const sql = await getSql();
    await sql`update site_settings set pin_hash = ${pinHash}, updated_at = now() where id = 1`;
    return { ok: true as const };
  });
