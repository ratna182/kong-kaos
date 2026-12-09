import { eq, and } from "drizzle-orm";
import type { getDb } from "../client";
import { product, color, productVariant } from "../schema";

export type GalleryVariant = {
  id: string;
  productName: string;
  colorName: string;
  mockupFrontR2Key: string | null;
};

/** Variant aktif dengan mockup depan, dipakai galeri F1 (FR-1.1). */
export async function getActiveVariantsWithMockups(
  db: ReturnType<typeof getDb>,
): Promise<GalleryVariant[]> {
  const rows = await db
    .select({
      id: productVariant.id,
      productName: product.name,
      colorName: color.name,
      mockupFrontR2Key: productVariant.mockupFrontR2Key,
    })
    .from(productVariant)
    .innerJoin(product, eq(productVariant.productId, product.id))
    .innerJoin(color, eq(productVariant.colorId, color.id))
    .where(and(eq(productVariant.active, true), eq(product.active, true), eq(color.active, true)));

  // Seed Fase 0 memakai SVG placeholder identik untuk semua varian. Jangan
  // tampilkan sebagai "galeri hasil" — foto asli masuk lewat F6.
  return rows.filter((row) => /\.(png|jpe?g|webp)$/i.test(row.mockupFrontR2Key ?? ""));
}
