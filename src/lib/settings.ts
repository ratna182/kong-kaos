import { eq } from "drizzle-orm";
import type { getDb } from "./db/client";
import { setting } from "./db/schema";

/**
 * Default untuk nilai yang ditandai [OQ] di prd.md. Jangan hardcode nilai ini
 * di tempat lain — selalu baca lewat getSetting/getAllSettings supaya owner
 * bisa mengubahnya dari F6 tanpa deploy ulang. Lihat TODO.md untuk daftar [OQ].
 */
export const SETTING_DEFAULTS = {
  wa_number: "", // [OQ #4] owner belum konfirmasi nomor WA tujuan
  wa_greeting_template:
    "Halo kongkaos! Kode inquiry {code}. Model {product}, warna {color}, sisi {side}, metode {method}, jumlah {qty}. Mockup: {link}",
  bulk_threshold: "12", // [OQ #5] asumsi PRD, belum dikonfirmasi owner
  link_ttl_days: "90", // [OQ #8] asumsi PRD, belum dikonfirmasi owner
  faq_content: "[]", // [OQ #6] isi FAQ/metode belum diisi owner
  method_content: "[]", // [OQ #6] isi FAQ/metode belum diisi owner
} as const;

export type SettingKey = keyof typeof SETTING_DEFAULTS;

type Db = ReturnType<typeof getDb>;

export async function getSetting(db: Db, key: SettingKey): Promise<string> {
  const row = await db.query.setting.findFirst({
    where: eq(setting.key, key),
  });
  return row?.value ?? SETTING_DEFAULTS[key];
}

export async function getAllSettings(
  db: Db,
): Promise<Record<SettingKey, string>> {
  const rows = await db.select().from(setting);
  const overrides = new Map(rows.map((r) => [r.key, r.value]));
  const keys = Object.keys(SETTING_DEFAULTS) as SettingKey[];
  return Object.fromEntries(
    keys.map((key) => [key, overrides.get(key) ?? SETTING_DEFAULTS[key]]),
  ) as Record<SettingKey, string>;
}
