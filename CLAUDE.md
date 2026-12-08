# CLAUDE.md — kongkaos.com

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

<!-- rtk-instructions v2 -->
# RTK (Rust Token Killer) - Token-Optimized Commands

## Golden Rule

**Always prefix commands with `rtk`**. If RTK has a dedicated filter, it uses it. If not, it passes through unchanged. This means RTK is always safe to use.

**Important**: Even in command chains with `&&`, use `rtk`:
```bash
# ❌ Wrong
git add . && git commit -m "msg" && git push

# ✅ Correct
rtk git add . && rtk git commit -m "msg" && rtk git push
```

## RTK Commands by Workflow

### Build & Compile (80-90% savings)
```bash
rtk cargo build         # Cargo build output
rtk cargo check         # Cargo check output
rtk cargo clippy        # Clippy warnings grouped by file (80%)
rtk tsc                 # TypeScript errors grouped by file/code (83%)
rtk lint                # ESLint/Biome violations grouped (84%)
rtk prettier --check    # Files needing format only (70%)
rtk next build          # Next.js build with route metrics (87%)
```

### Test (60-99% savings)
```bash
rtk cargo test          # Cargo test failures only (90%)
rtk go test             # Go test failures only (90%)
rtk jest                # Jest failures only (99.5%)
rtk vitest              # Vitest failures only (99.5%)
rtk playwright test     # Playwright failures only (94%)
rtk pytest              # Python test failures only (90%)
rtk rake test           # Ruby test failures only (90%)
rtk rspec               # RSpec test failures only (60%)
rtk test <cmd>          # Generic test wrapper - failures only
```

### Git (59-80% savings)
```bash
rtk git status          # Compact status
rtk git log             # Compact log (works with all git flags)
rtk git diff            # Compact diff (80%)
rtk git show            # Compact show (80%)
rtk git add             # Ultra-compact confirmations (59%)
rtk git commit          # Ultra-compact confirmations (59%)
rtk git push            # Ultra-compact confirmations
rtk git pull            # Ultra-compact confirmations
rtk git branch          # Compact branch list
rtk git fetch           # Compact fetch
rtk git stash           # Compact stash
rtk git worktree        # Compact worktree
```

Note: Git passthrough works for ALL subcommands, even those not explicitly listed.

### GitHub (26-87% savings)
```bash
rtk gh pr view <num>    # Compact PR view (87%)
rtk gh pr checks        # Compact PR checks (79%)
rtk gh run list         # Compact workflow runs (82%)
rtk gh issue list       # Compact issue list (80%)
rtk gh api              # Compact API responses (26%)
```

### JavaScript/TypeScript Tooling (70-90% savings)
```bash
rtk pnpm list           # Compact dependency tree (70%)
rtk pnpm outdated       # Compact outdated packages (80%)
rtk pnpm install        # Compact install output (90%)
rtk npm run <script>    # Compact npm script output
rtk npx <cmd>           # Compact npx command output
rtk prisma              # Prisma without ASCII art (88%)
rtk uv run <cmd>        # Compact uv project command output
```

### Files & Search (60-75% savings)
```bash
rtk ls <path>           # Tree format, compact (65%)
rtk read <file>         # Code reading with filtering (60%)
rtk grep <pattern>      # Search grouped by file (75%). Format flags (-c, -l, -L, -o, -Z) run raw.
rtk find <pattern>      # Find grouped by directory (70%)
```

### Analysis & Debug (70-90% savings)
```bash
rtk err <cmd>           # Filter errors only from any command
rtk log <file>          # Deduplicated logs with counts
rtk json <file>         # JSON structure without values
rtk deps                # Dependency overview
rtk env                 # Environment variables compact
rtk summary <cmd>       # Smart summary of command output
rtk diff                # Ultra-compact diffs
```

### Infrastructure (85% savings)
```bash
rtk docker ps           # Compact container list
rtk docker images       # Compact image list
rtk docker logs <c>     # Deduplicated logs
rtk kubectl get         # Compact resource list
rtk kubectl logs        # Deduplicated pod logs
```

### Network (65-70% savings)
```bash
rtk curl <url>          # Compact HTTP responses (70%)
rtk wget <url>          # Compact download output (65%)
```

### Meta Commands
```bash
rtk gain                # View token savings statistics
rtk gain --history      # View command history with savings
rtk discover            # Analyze Claude Code sessions for missed RTK usage
rtk proxy <cmd>         # Run command without filtering (for debugging)
rtk init                # Add RTK instructions to CLAUDE.md
rtk init --global       # Add RTK to ~/.claude/CLAUDE.md
```

## Token Savings Overview

| Category | Commands | Typical Savings |
|----------|----------|-----------------|
| Tests | vitest, playwright, cargo test | 90-99% |
| Build | next, tsc, lint, prettier | 70-87% |
| Git | status, log, diff, add, commit | 59-80% |
| GitHub | gh pr, gh run, gh issue | 26-87% |
| Package Managers | pnpm, npm, npx | 70-90% |
| Files | ls, read, grep, find | 60-75% |
| Infrastructure | docker, kubectl | 85% |
| Network | curl, wget | 65-70% |

Overall average: **60-90% token reduction** on common development operations.
<!-- /rtk-instructions -->