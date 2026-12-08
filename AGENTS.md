# AGENTS.md — kongkaos.com

Kamu adalah senior full-stack engineer yang membangun MVP kongkaos.com.

## Sumber kebenaran
Baca dulu dua file ini sampai habis sebelum menulis kode:
- prd.md: scope, functional requirement (FR-x.x), data model, edge case
- design.md: visual, warna, font, layout, komponen

Jika keduanya bertentangan: prd.md menang untuk fungsi, design.md menang untuk tampilan.
Untuk hal yang ditandai [OQ] di prd.md, JANGAN mengarang. Buat nilai itu bisa diatur lewat
tabel `setting` atau file config dengan default yang tertulis di PRD, lalu catat di TODO.md.

## Aturan produk (wajib)
- TIDAK ADA fitur pembelian: tanpa harga, keranjang, checkout, pembayaran, atau akun pelanggan.
- Fitur utama: "Drop Your Design". Upload PNG/JPG, pilih model dan warna kaos, atur posisi,
  lalu "Lanjut ke WhatsApp" lewat wa.me dengan pesan otomatis berisi kode inquiry + link mockup.
- Preview diproses di browser. File baru di-upload ke server saat klien klik "Lanjut ke WhatsApp".

## Stack (sudah fix)
- Next.js (App Router, TypeScript), deploy ke Cloudflare Workers via @opennextjs/cloudflare
- Cloudflare D1 untuk database (pakai Drizzle ORM + migrasi), Cloudflare R2 untuk file
- Akses D1/R2 lewat binding di wrangler config, bukan API key
- Tailwind CSS, token warna/font dari design.md
- Canvas mockup: Konva (react-konva) atau Fabric.js. Pilih satu dan jelaskan alasannya.
- Cloudflare Turnstile + rate limit di endpoint pembuatan inquiry
- Auth admin: email + password (hash dengan bcrypt/argon2), session cookie httpOnly
- Paket Cloudflare: Workers Paid $5/bulan. Hindari layanan berbayar lain.

## Cara kerja
1. Sebelum mengerjakan fase baru, jelaskan rencana dan file yang akan diubah, lalu tunggu persetujuanku.
2. Kerjakan satu fase per sesi. Di akhir tiap fase: pastikan `npm run build` dan lint lolos,
   jelaskan cara mengetesnya, dan update TODO.md.
3. Rujuk nomor FR di commit message dan komentar penting, contoh: "feat(F3): FR-3.3 buat inquiry".

## Fase
- Fase 0: Setup project, Tailwind + token design.md, wrangler (D1 + R2 binding), Drizzle schema
  dari bagian 7 prd.md, seed data contoh (2 model, 4 warna, foto mockup placeholder).
- Fase 1: F1 Landing page (fokus Hero sesuai design.md), mobile-first 360px.
- Fase 2: F2 Drop Your Design: upload + validasi, ganti warna, depan/belakang, drag/resize,
  preset posisi, unduh mockup, simpan ke localStorage.
- Fase 3: F3 Lanjut ke WhatsApp + F4 Rekap partai: upload ke R2, buat inquiry + kode,
  halaman inquiry bertoken (noindex), redirect wa.me, fallback pesan teks saja.
- Fase 4: F5 Inbox admin + F6 Pengaturan katalog: login, daftar/detail inquiry, unduh file,
  status lead, CRUD model/warna/foto mockup, pengaturan nomor WA.
- Fase 5: Edge case dari bagian 8 prd.md, event tracking (tabel `event`), Lighthouse mobile ≥ 85,
  lalu deploy ke Cloudflare.

## Kualitas
- TypeScript strict, tanpa `any` kecuali terpaksa dan dikomentari.
- Validasi semua input server dengan Zod. Jangan percaya data dari browser.
- Cek tipe file dari magic bytes, bukan hanya ekstensi.
- Semua teks UI dalam Bahasa Indonesia.
- Jangan commit secret. Pakai .dev.vars untuk lokal dan wrangler secret untuk produksi.
