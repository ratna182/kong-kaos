# TODO kongkaos.com

## Default sementara untuk [OQ] prd.md §10

Semua nilai ini **bisa diubah tanpa deploy ulang** lewat tabel `setting`
(`src/lib/settings.ts`). Baris berikut dipakai sebagai fallback kalau tabel
`setting` belum punya baris untuk key tersebut.

| Key | Default sekarang | [OQ] | Perlu dikonfirmasi owner |
| --- | --- | --- | --- |
| `wa_number` | `""` (kosong) | #4 | Nomor WhatsApp tujuan. **Wajib diisi sebelum F3 bisa dites end-to-end.** |
| `bulk_threshold` | `12` | #5 | Batas jumlah satuan vs partai |
| `link_ttl_days` | `90` | #8 | Masa berlaku link inquiry |
| `faq_content` | `[]` | #6 | Isi FAQ |
| `method_content` | `[]` | #6 | Isi penjelasan DTF/DTG/Polyflex |
| — | — | #2 | Harga ditampilkan di web atau tidak (F7, belum masuk MVP) |
| — | — | #3 | Model/warna/ukuran asli + foto mockup asli (lihat "Seed & data" di bawah) |
| — | — | #9 | Kebijakan desain berhak cipta |
| — | — | #10 | Jam operasional admin |
| — | — | #11 | Target bisnis final (metrik di prd.md §9 masih usulan PM) |
| — | — | #12 | Jangkauan pengiriman / ambil di workshop |
| — | — | #13 | Jumlah operator inbox admin |
| — | — | #14 | Batas karakter nama di rekap partai |

## Seed & data (Fase 0)

- `drizzle/seed.sql`: 2 model (T-Shirt Regular, Hoodie) x 4 warna (Hitam, Putih,
  Cream, Navy) = 8 `product_variant`. **Mockup masih placeholder SVG**
  (`seed-assets/*.svg`), 1 foto dipakai untuk semua warna per model —
  bukan foto asli per model x warna x sisi. Ganti lewat F6 begitu owner
  kirim foto asli (prd.md [OQ] #3).
- Koordinat `print_area_front/back` di `product` adalah perkiraan, bukan hasil
  kalibrasi dari foto asli. Perlu disesuaikan ulang lewat F6 setelah foto asli
  masuk.
- Jalankan seed lokal: `npm run db:migrate:local && npm run db:seed:local`.

## Keamanan / infra — wajib sebelum deploy produksi (Fase 5)

- [ ] Ganti `TURNSTILE_SITE_KEY`/`TURNSTILE_SECRET_KEY` di `.dev.vars` (testing
      key Cloudflare, selalu pass) dengan key asli dari dashboard Turnstile,
      lalu set lewat `wrangler secret put` untuk produksi.
- [ ] `wrangler d1 create kongkaos-db` dan `wrangler r2 bucket create
      kongkaos-files`, lalu update `database_id` di `wrangler.jsonc` (sekarang
      `"local-dev"`, placeholder).
- [ ] Buat akun owner pertama (F5) — rencana: `scripts/seed-local.mjs`
      di-extend di Fase 4 untuk insert `admin_user` dari `ADMIN_EMAIL` /
      `ADMIN_PASSWORD` di `.dev.vars` (password di-hash dengan bcryptjs,
      bukan native bcrypt/argon2 — lihat catatan stack di bawah).
- [ ] `wrangler login` sebelum deploy pertama.

## Catatan stack (keputusan teknis Fase 0)

- **Canvas mockup:** react-konva (Konva.js) — lihat alasan di ringkasan Fase 0
  (Transformer untuk drag/resize dalam area cetak, `toDataURL()` untuk unduh
  mockup, scope F2 tidak butuh model objek besar seperti Fabric).
- **Hash password admin (F5):** instruksi awal minta bcrypt/argon2, tapi
  Cloudflare Workers (V8 isolate) tidak bisa menjalankan native binding
  (bcrypt/argon2 asli, better-sqlite3, dll). Dipakai **bcryptjs** (implementasi
  pure JavaScript, API-compatible, jalan di Workers) sebagai pengganti yang
  paling dekat dengan instruksi.
- Tailwind v4 dipakai (dari `create-next-app` terbaru) — config berbasis CSS
  `@theme` di `src/app/globals.css`, bukan `tailwind.config.ts` ala Tailwind
  v3. Token warna/font dari design.md §2 sudah dipindah ke sana.
- `npm audit` melaporkan 8 moderate vuln, semuanya transitive dev-only
  (`esbuild` lewat `drizzle-kit`, `terser` lewat `@opennextjs/cloudflare`'s
  bundler) — tidak tershipped ke Worker produksi. `npm audit fix --force`
  akan downgrade `drizzle-kit`/`@opennextjs/cloudflare` ke versi lama yang
  justru lebih berisiko (kompatibilitas Next 16 + D1/R2). Dibiarkan apa adanya,
  dipantau ulang tiap fase.

## Catatan Fase 1 (F1 Landing page)

- Foto model di Hero (`public/hero/model-placeholder.svg`) dan semua mockup
  galeri masih placeholder SVG — **ganti ke foto/JPG asli sebelum launch**,
  lalu pertimbangkan lepas `images.dangerouslyAllowSVG` di `next.config.ts`
  (saat ini diizinkan khusus untuk SVG placeholder buatan sendiri, bukan
  upload pihak ketiga).
- `wa_number` masih kosong ([OQ #4]) → tombol WA mengambang sengaja
  disembunyikan (`FloatingWhatsApp` return null). Isi lewat tabel `setting`
  untuk mengetes end-to-end.
- `method_content`/`faq_content`: struktur (nama metode DTF/DTG/Polyflex)
  sudah fix, tapi isi deskripsi & FAQ masih kosong ([OQ] #6) — tampil sebagai
  "belum diisi admin". Diisi lewat F6 (Fase 4).
- Galeri (`#galeri`) menampilkan mockup katalog (placeholder), bukan foto
  hasil order asli — PRD tidak menjadikan ini [OQ], tapi belum ada foto hasil
  order sungguhan di MVP ini.
- Section "Drop Your Design" baru heading + anchor (`#drop-your-design`),
  tool interaktifnya dibangun di Fase 2.
- `src/app/api/catalog/mockup/[...key]/route.ts`: proxy publik R2 **dibatasi
  prefix `mockups/`** supaya tidak bisa dipakai membocorkan file desain klien
  / mockup inquiry nanti (itu harus tetap di belakang token, FR-3.5).
- Halaman utama (`/`) di-set `force-dynamic` karena baca `setting`/katalog
  live dari D1 (owner ubah tanpa deploy ulang) — jangan diubah ke static
  tanpa pertimbangan ulang.
- Lighthouse mobile ≥85 (FR-1.5) belum diukur formal — itu memang dijadwalkan
  Fase 5 di rencana kerja awal, bukan terlewat.

## Belum dikerjakan (di luar Fase 1)

- F2–F6 — menyusul Fase 2–4.
- `admin_user` seeding, auth, Turnstile, upload R2, generator kode inquiry —
  Fase 3–4.
- Tabel `event` belum dipakai — instrumentasi di Fase 5.

## Catatan pass anti-slop F1

- Aset asli dari `public/` sudah dipasang: `hero.png` → `public/hero/hero.webp`
  (79 KB, alpha terjaga), `logo.tif` → `public/logo.webp` (di-inversi supaya
  terbaca di navbar gelap), `galeri-kaos.webp` jadi gambar utama `#galeri`.
  File sumber asli tetap disimpan; yang dipakai web adalah turunan WebP.
- `dangerouslyAllowSVG` dilepas dari `next.config.ts`: tidak ada komponen yang
  merender SVG lagi. Mockup SVG dari seed masih ada di DB tapi tidak ditampilkan.
- `getActiveVariantsWithMockups` sekarang hanya mengembalikan mockup raster
  (png/jpg/webp), jadi placeholder identik dari seed tidak muncul sebagai
  "galeri hasil" sampai F6 mengisi foto per model × warna × sisi.
- Hero: strip empat ikon SVG buatan tangan dihapus (dulu di `Hero.tsx`), CTA
  navbar yang menduplikat CTA Hero dihapus, sub-headline diganti copy yang
  menyebut tindakan nyata. Judul section tidak lagi tercentered di semua section.
- [OQ] #3: foto hero dan lookbook sudah tersedia, foto per varian masih belum.
