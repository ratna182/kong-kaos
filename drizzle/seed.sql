-- Seed contoh Fase 0 (prd.md §7): 2 model, 4 warna, mockup placeholder.
-- Foto asli per kombinasi model x warna x sisi menunggu owner (prd.md [OQ] #3) —
-- untuk sekarang semua warna satu model memakai mockup placeholder yang sama.

INSERT INTO color (id, name, hex, sort_order, active) VALUES
  ('color_hitam', 'Hitam', '#0A0A0A', 0, 1),
  ('color_putih', 'Putih', '#FFFFFF', 1, 1),
  ('color_cream', 'Cream', '#F2F1EC', 2, 1),
  ('color_navy', 'Navy', '#1B2A4A', 3, 1);

INSERT INTO product (id, name, material, sizes, print_area_front, print_area_back, sort_order, active) VALUES
  (
    'prod_tshirt',
    'T-Shirt Regular',
    'Cotton Combed 30s',
    '["S","M","L","XL","XXL"]',
    '{"x":220,"y":260,"width":360,"height":440}',
    '{"x":220,"y":220,"width":360,"height":480}',
    0,
    1
  ),
  (
    'prod_hoodie',
    'Hoodie',
    'Fleece 320gsm',
    '["S","M","L","XL","XXL"]',
    '{"x":220,"y":300,"width":360,"height":400}',
    '{"x":220,"y":260,"width":360,"height":440}',
    1,
    1
  );

-- product_variant: satu baris per model x warna. mockup_*_r2_key menunjuk ke
-- seed-assets/ yang diunggah scripts/seed-local.mjs ke R2 lokal.
INSERT INTO product_variant (id, product_id, color_id, mockup_front_r2_key, mockup_back_r2_key, active) VALUES
  ('variant_tshirt_hitam', 'prod_tshirt', 'color_hitam', 'mockups/tshirt-front.svg', 'mockups/tshirt-back.svg', 1),
  ('variant_tshirt_putih', 'prod_tshirt', 'color_putih', 'mockups/tshirt-front.svg', 'mockups/tshirt-back.svg', 1),
  ('variant_tshirt_cream', 'prod_tshirt', 'color_cream', 'mockups/tshirt-front.svg', 'mockups/tshirt-back.svg', 1),
  ('variant_tshirt_navy', 'prod_tshirt', 'color_navy', 'mockups/tshirt-front.svg', 'mockups/tshirt-back.svg', 1),
  ('variant_hoodie_hitam', 'prod_hoodie', 'color_hitam', 'mockups/hoodie-front.svg', 'mockups/hoodie-back.svg', 1),
  ('variant_hoodie_putih', 'prod_hoodie', 'color_putih', 'mockups/hoodie-front.svg', 'mockups/hoodie-back.svg', 1),
  ('variant_hoodie_cream', 'prod_hoodie', 'color_cream', 'mockups/hoodie-front.svg', 'mockups/hoodie-back.svg', 1),
  ('variant_hoodie_navy', 'prod_hoodie', 'color_navy', 'mockups/hoodie-front.svg', 'mockups/hoodie-back.svg', 1);
