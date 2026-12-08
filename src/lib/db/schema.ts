import { sql } from "drizzle-orm";
import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

/**
 * Skema data dari prd.md §7. Field JSON disimpan sebagai TEXT berisi JSON
 * (D1/SQLite tidak punya tipe JSON native). Tidak ada entitas order/payment/invoice:
 * transaksi terjadi di WhatsApp, bukan di web.
 */

export const product = sqliteTable("product", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  material: text("material").notNull(),
  sizes: text("sizes", { mode: "json" }).notNull().$type<string[]>(),
  printAreaFront: text("print_area_front", { mode: "json" }).$type<PrintArea | null>(),
  printAreaBack: text("print_area_back", { mode: "json" }).$type<PrintArea | null>(),
  sortOrder: integer("sort_order").notNull().default(0),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
});

export const color = sqliteTable("color", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  hex: text("hex").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
});

export const productVariant = sqliteTable("product_variant", {
  id: text("id").primaryKey(),
  productId: text("product_id")
    .notNull()
    .references(() => product.id),
  colorId: text("color_id")
    .notNull()
    .references(() => color.id),
  mockupFrontR2Key: text("mockup_front_r2_key"),
  mockupBackR2Key: text("mockup_back_r2_key"),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
});

export const designFile = sqliteTable("design_file", {
  id: text("id").primaryKey(),
  r2Key: text("r2_key").notNull(),
  originalFilename: text("original_filename").notNull(),
  mime: text("mime", { enum: ["image/png", "image/jpeg"] }).notNull(),
  sizeBytes: integer("size_bytes").notNull(),
  widthPx: integer("width_px").notNull(),
  heightPx: integer("height_px").notNull(),
  hasAlpha: integer("has_alpha", { mode: "boolean" }).notNull(),
  uploadedAt: text("uploaded_at")
    .notNull()
    .default(sql`(current_timestamp)`),
});

export const inquiry = sqliteTable("inquiry", {
  id: text("id").primaryKey(),
  code: text("code").notNull().unique(),
  shareToken: text("share_token").notNull().unique(),
  type: text("type", { enum: ["single", "bulk"] }).notNull(),
  customerName: text("customer_name"),
  productId: text("product_id")
    .notNull()
    .references(() => product.id),
  colorId: text("color_id")
    .notNull()
    .references(() => color.id),
  methodPref: text("method_pref", {
    enum: ["DTF", "DTG", "POLYFLEX", "unknown"],
  })
    .notNull()
    .default("unknown"),
  qtyEstimate: integer("qty_estimate"),
  neededBy: text("needed_by"),
  leadStatus: text("lead_status", {
    enum: ["new", "contacted", "deal", "lost"],
  })
    .notNull()
    .default("new"),
  internalNote: text("internal_note"),
  rightsConfirmed: integer("rights_confirmed", { mode: "boolean" }).notNull(),
  waOpenedAt: text("wa_opened_at"),
  expiresAt: text("expires_at").notNull(),
  createdAt: text("created_at")
    .notNull()
    .default(sql`(current_timestamp)`),
  updatedAt: text("updated_at")
    .notNull()
    .default(sql`(current_timestamp)`),
});

export const inquirySide = sqliteTable("inquiry_side", {
  id: text("id").primaryKey(),
  inquiryId: text("inquiry_id")
    .notNull()
    .references(() => inquiry.id),
  side: text("side", { enum: ["front", "back"] }).notNull(),
  designFileId: text("design_file_id")
    .notNull()
    .references(() => designFile.id),
  mockupR2Key: text("mockup_r2_key").notNull(),
  placement: text("placement", { mode: "json" }).notNull().$type<Placement>(),
  preset: text("preset", {
    enum: ["center", "left_chest", "full_back", "custom"],
  }).notNull(),
});

export const rosterRow = sqliteTable("roster_row", {
  id: text("id").primaryKey(),
  inquiryId: text("inquiry_id")
    .notNull()
    .references(() => inquiry.id),
  size: text("size").notNull(),
  qty: integer("qty").notNull(),
  nameText: text("name_text"),
  numberText: text("number_text"),
});

export const adminUser = sqliteTable("admin_user", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: text("role", { enum: ["owner", "admin"] }).notNull(),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  lastLoginAt: text("last_login_at"),
});

export const setting = sqliteTable("setting", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
});

export const event = sqliteTable("event", {
  id: text("id").primaryKey(),
  name: text("name", {
    enum: [
      "upload_success",
      "upload_rejected",
      "color_changed",
      "mockup_downloaded",
      "wa_clicked",
    ],
  }).notNull(),
  sessionId: text("session_id").notNull(),
  inquiryId: text("inquiry_id").references(() => inquiry.id),
  meta: text("meta", { mode: "json" }).$type<Record<string, unknown> | null>(),
  createdAt: text("created_at")
    .notNull()
    .default(sql`(current_timestamp)`),
});

export type PrintArea = { x: number; y: number; width: number; height: number };
export type Placement = { x: number; y: number; scale: number; rotation: number };
