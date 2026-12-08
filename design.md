# design.md — INKED POD Apparel (Landing Page)

> Landing page brand apparel bergaya **streetwear / urban grunge**. Fokus utama di **Hero**.
> **Tanpa fitur pembelian**: tidak ada harga, keranjang, checkout, atau tombol "Add to Cart". Website berfungsi sebagai **showcase brand & katalog visual**.

---

## 1. Konsep & Mood

- **Kata kunci:** bold, rebel, raw, kreatif, personal.
- **Nuansa:** dinding beton & rolling door bergrafiti, sticker tempel, selotip, kertas sobek, coretan spidol.
- **Kontras utama:** hitam pekat + putih tulang + **aksen neon lime** sebagai "stabilo".
- **Pesan:** "Ide kamu, dipakai di badan kamu." Brand yang merayakan kreativitas, bukan toko.

---

## 2. Design Tokens

### 2.1 Warna

| Token | Hex | Penggunaan |
|---|---|---|
| `--ink-black` | `#0A0A0A` | Background hero, navbar, section gelap |
| `--ink-charcoal` | `#1A1A1A` | Kartu/stiker gelap, overlay |
| `--paper` | `#F2F1EC` | Background section terang, kertas sobek |
| `--white` | `#FFFFFF` | Headline utama di atas gelap |
| `--lime` | `#DFFF1A` | Aksen: kata "YOUR", tombol CTA, stiker, coretan |
| `--lime-dark` | `#C4E000` | Hover state tombol lime |
| `--gray-400` | `#9A9A9A` | Teks sekunder, label kecil |
| `--gray-700` | `#3A3A3A` | Border halus, divider |
| `--accent-purple` | `#7B5CFF` | Aksen sekunder (hanya di artwork, jarang dipakai di UI) |

Aturan: lime dipakai **hemat** (maks. 3–4 titik per layar) supaya tetap jadi pusat perhatian.

### 2.2 Tipografi

| Peran | Font (Google Fonts) | Gaya |
|---|---|---|
| Display / Headline | **Anton** (alt: Bebas Neue) | UPPERCASE, condensed, sangat tebal |
| Aksen tulisan tangan | **Permanent Marker** (alt: Rock Salt) | Miring, untuk kata "YOUR", "PRINTED", catatan kecil |
| Label stiker | **Oswald 700** | UPPERCASE, rapat |
| Body & navigasi | **Inter** (400/500/600) | Bersih, mudah dibaca |

Skala (desktop → mobile):

| Token | Desktop | Mobile | Line-height |
|---|---|---|---|
| `display-xl` (hero) | 128px | 64px | 0.9 |
| `display-lg` (judul section) | 56px | 36px | 1.0 |
| `display-md` (stiker) | 22px | 16px | 1.05 |
| `body-lg` | 18px | 16px | 1.5 |
| `body` | 15px | 14px | 1.5 |
| `label` (nav, tombol) | 13px, letter-spacing 0.08em | 12px | 1 |

### 2.3 Spasi, Radius, Bayangan

- Grid spasi kelipatan **8px** (8, 16, 24, 32, 48, 64, 96, 128).
- Container maks **1280px**, padding samping 48px (desktop) / 20px (mobile).
- Radius: **0–4px** saja. Gaya ini tajam, bukan rounded.
- Bayangan: hindari soft shadow. Pakai **hard shadow** untuk stiker: `4px 4px 0 rgba(0,0,0,.6)`.

### 2.4 Tekstur & Elemen Grafis

- **Grain/noise overlay** di seluruh section gelap (opacity 6–10%).
- **Kertas sobek (torn edge)**: SVG mask/clip di batas antar section.
- **Selotip (tape)**: persegi lime semi-transparan, rotasi ±8°, di sudut foto.
- **Coretan tangan**: mahkota, panah melengkung, garis bawah stabilo (SVG, stroke lime, 3px).
- **Stiker**: kotak dengan rotasi kecil (−4° s/d +4°), tepi sedikit kasar.

---

## 3. Navbar

**Layout:** transparan di atas hero, posisi absolute → berubah jadi `--ink-black` solid + sticky saat scroll > 80px.

| Kiri | Tengah | Kanan |
|---|---|---|
| Logo **INKED** + mahkota kecil, sub-teks "POD APPAREL" | COLLECTIONS · LOOKBOOK · CREATE YOURS · ABOUT · FAQ | Ikon search · tombol kecil **"CONTACT"** (outline putih) |

- **Dihapus:** ikon keranjang, ikon akun, dropdown "SHOP".
- Link: `label`, putih; hover → underline lime tebal 2px yang "tergores" dari kiri.
- Tinggi: 88px (desktop), 64px (mobile).
- Mobile: logo kiri, hamburger kanan → menu full-screen hitam dengan link `display-lg`.

---

## 4. ⭐ HERO (Fokus Utama)

### 4.1 Struktur & Ukuran

- Tinggi: `min-height: 100vh` (min 720px desktop).
- Background: foto model memakai kaos hitam (tampak belakang), di depan rolling door/dinding bergrafiti, gelap & moody.
- Overlay: gradien kiri→kanan `linear-gradient(90deg, rgba(10,10,10,.95) 0%, rgba(10,10,10,.6) 45%, rgba(10,10,10,0) 70%)` supaya teks kiri terbaca.
- Grain overlay 8%.
- Grid 12 kolom: **teks di kolom 1–6**, **visual model di kolom 6–10**, **stiker di kolom 10–12**.

```
┌───────────────────────────────────────────────────────────────┐
│ NAVBAR                                                         │
├───────────────────────────────┬───────────────────┬───────────┤
│  WEAR          👑 (coretan)    │                   │ [STIKER 1]│
│  YOUR  (marker, lime)  ↙       │   FOTO MODEL      │ [STIKER 2]│
│  IDEA.                         │   (kaos "CREATE") │ [STIKER 3]│
│                                │                   │           │
│  Sub-headline 2 baris          │                   │  (badge   │
│  [ COBA DESAINMU → ] [Koleksi] │                   │  berputar)│
│                                │                   │           │
│  ◻ ◻ ◻ ◻  (4 fitur ikon)       │                   │           │
└───────────────────────────────┴───────────────────┴───────────┘
▒▒▒▒▒▒▒▒▒▒▒▒▒▒ tepi kertas sobek ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒
```

### 4.2 Headline

Tiga baris bertumpuk, rata kiri:

1. **WEAR**: Anton, `display-xl`, putih.
2. **YOUR**: Permanent Marker, `display-xl` × 0.9, **lime**, rotasi −6°, sedikit overlap ke baris atas & bawah (margin −0.15em).
3. **IDEA.**: Anton, `display-xl`, putih. Titik di akhir tetap ada.

Detail:
- Efek teks "dicat semprot": tambahkan `mask-image` tekstur kasar halus di tepi huruf (opsional).
- **Coretan mahkota** lime (SVG) di kanan atas "WEAR", rotasi 12°, dengan **panah melengkung** menunjuk ke "YOUR".
- Semantik: satu `<h1>` saja → `<h1>Wear <span class="marker">your</span> idea.</h1>`.

### 4.3 Sub-headline

> Premium. Custom. Printed on Demand.
> Made for you, not the masses.

- Inter 400, `body-lg`, putih 85% opacity, maks lebar 440px, margin atas 24px.

### 4.4 Tombol CTA (tanpa pembelian)

| Tombol | Gaya | Aksi |
|---|---|---|
| **COBA DESAINMU →** (primer) | BG lime, teks hitam, Inter 700 `label`, padding 18×32px, radius 2px | Scroll ke section "Drop Your Design" (`#drop-your-design`) |
| **LIHAT KOLEKSI** (sekunder) | Outline putih 1.5px, teks putih | Ke halaman/section koleksi atau lookbook |

- Hover primer: bg `--lime-dark`, panah geser 4px ke kanan, hard shadow `4px 4px 0 #fff`.
- Active: translate(2px, 2px), shadow hilang (efek ditekan).
- Jarak antar tombol 16px; mobile → tombol full-width bertumpuk.

### 4.5 Baris Fitur (4 ikon)

Ikon outline putih 28px (stroke 1.5) + label 2 baris, Inter 600, 11px, UPPERCASE:

| Ikon | Label |
|---|---|
| Kaos | PREMIUM QUALITY |
| Printer | PRINTED ON DEMAND |
| Globe | WORLDWIDE SHIPPING |
| Daun | SUSTAINABLE CHOICES |

- Jarak 40px, margin atas 48px. Mobile → grid 2×2.

### 4.6 Visual Model

- Foto PNG/WebP model (cutout atau menyatu dengan background), menghadap belakang, kaos hitam dengan artwork patung + coretan lime bertuliskan "CREATE".
- Posisi: tengah-kanan, menempel ke bawah hero (bleed melewati tepi sobek sedikit, z-index di atas sobekan).
- Format: `<picture>` dengan WebP + fallback JPG, `fetchpriority="high"`, jangan lazy-load.

### 4.7 Stiker Samping (kanan atas)

Tiga stiker bertumpuk vertikal, masing-masing rotasi berbeda:

| # | Teks | Gaya | Rotasi |
|---|---|---|---|
| 1 | PRINTED ON DEMAND FOR YOU | BG `--paper`, teks hitam, tepi sobek | −3° |
| 2 | NO MINIMUM ORDERS | BG hitam, teks putih, border putih tipis | +2° |
| 3 | DESIGN IT. WEAR IT. OWN IT. | BG lime, teks hitam | −4° |

- Font: Oswald 700, `display-md`. Padding 14×18px. Hard shadow.
- Di bawahnya: **badge bulat** "MADE FOR YOU" dengan ikon globe, teks melingkar (SVG `textPath`), **berputar pelan** (20s/putaran).
- Mobile: stiker jadi satu baris horizontal yang bisa di-scroll, atau sembunyikan stiker 1 & 2.

### 4.8 Batas Bawah Hero

- **Tepi kertas sobek** (SVG path tidak beraturan, tinggi 40–60px) berwarna `--paper`, transisi ke section berikutnya.

### 4.9 Animasi Hero (on load)

| Urutan | Elemen | Animasi | Delay |
|---|---|---|---|
| 1 | Background | Fade in + scale 1.05 → 1 | 0ms |
| 2 | "WEAR" | Slide up 40px + fade | 150ms |
| 3 | "YOUR" | Scale 0.6 → 1 + rotasi −20° → −6° ("dicap") | 350ms |
| 4 | "IDEA." | Slide up + fade | 500ms |
| 5 | Mahkota & panah | SVG stroke draw (`stroke-dashoffset`) | 700ms |
| 6 | Sub-headline, CTA | Fade up | 850ms |
| 7 | Stiker | "Ditempel" satu per satu: scale 1.2 → 1 + sedikit bounce | 900/1000/1100ms |
| 8 | Ikon fitur | Stagger fade 80ms | 1100ms |

- Durasi tiap animasi 500–700ms, easing `cubic-bezier(.2,.8,.2,1)`.
- **Parallax ringan** saat scroll: model 0.9×, stiker 1.1×.
- Hormati `prefers-reduced-motion`: matikan semua kecuali fade.

### 4.10 Responsif Hero

| Breakpoint | Perubahan |
|---|---|
| ≥1280px | Layout penuh seperti di atas |
| 768–1279px | Headline 96px, stiker mengecil 85%, model geser lebih ke kanan |
| <768px | Satu kolom: headline → sub → CTA → model (tinggi 60vh) → fitur 2×2. Overlay jadi gradien atas→bawah |

---

## 5. Section Pendukung (ringkas)

### 5.1 Drop Your Design (Mockup Tool)

Fitur utama: calon klien **upload file PNG** dan langsung melihat desainnya di kaos dengan warna pilihan. Hanya untuk preview, **bukan pembelian**.

**Header section**
- BG `--paper`, `id="drop-your-design"`.
- Judul: **DROP** (Anton) **YOUR** (Permanent Marker, lime, miring −6°) **DESIGN** (Anton), ukuran `display-lg`, dengan garis stabilo lime di bawahnya.
- Sub-teks: "Upload desainmu, pilih warna kaos, lihat hasilnya langsung."

**Layout (desktop: 2 kolom 7/5, mobile: bertumpuk)**

```
┌──────────────────────────────────┬─────────────────────────┐
│                                  │ 1. UPLOAD DESAIN        │
│        PREVIEW KAOS              │ ┌─────────────────────┐ │
│   (kanvas, rasio 4:5, BG beton)  │ │ ⬆ Drag & drop PNG   │ │
│                                  │ │  atau klik pilih    │ │
│      ┌───────────────┐           │ └─────────────────────┘ │
│      │  [desain user]│ ← area    │ 2. MODEL                │
│      │               │   cetak   │  [ T-Shirt ] [ Hoodie ] │
│      └───────────────┘           │ 3. WARNA KAOS           │
│                                  │  ● ● ● ● ● ●            │
│  [ DEPAN | BELAKANG ]            │ 4. POSISI & UKURAN      │
│                                  │  Ukuran ──●──   ↺ Reset │
│                                  │ [ UNDUH MOCKUP ]        │
│                                  │ [ DISKUSIKAN DESAIN → ] │
└──────────────────────────────────┴─────────────────────────┘
```

**Kolom kiri — Preview**
- Foto kaos polos flat-lay atau di manekin, BG tekstur beton abu muda.
- **Area cetak** ditandai garis putus-putus lime tipis (hanya terlihat saat sedang mengatur desain).
- Toggle **DEPAN / BELAKANG** (segmented control hitam-putih) di bawah preview.
- Sebelum upload: tampilkan desain contoh (misalnya artwork "CREATE") + stiker miring "COBA DESAINMU DI SINI".

**Kolom kanan — Panel kontrol** (bernomor 1–4 seperti langkah)
1. **Upload Desain**
   - Dropzone: border putus-putus hitam 2px, ikon upload, teks "Drag & drop PNG di sini atau klik untuk memilih".
   - Ketentuan kecil: "PNG, latar transparan disarankan, maks. 10MB, min. 1500px".
   - Hover/drag-over: border lime, BG lime 10%, ikon bergoyang.
   - Setelah upload: thumbnail + nama file + tombol "Ganti" dan "Hapus".
2. **Model**: tombol pilihan T-Shirt / Oversized Tee / Hoodie.
3. **Warna Kaos**: swatch bulat 32px (Hitam, Putih, Cream, Abu, Forest Green, Navy). Swatch aktif diberi ring lime 2px + nama warna di sampingnya.
4. **Posisi & Ukuran**
   - Desain bisa di-**drag** di dalam area cetak.
   - Slider ukuran (20–100% area cetak) + tombol preset posisi: Tengah, Dada Kiri, Full Back.
   - Tombol "↺ Reset".

**Aksi (tanpa pembelian)**
- **UNDUH MOCKUP** (tombol hitam): download preview sebagai PNG/JPG.
- **DISKUSIKAN DESAIN →** (tombol lime): ke form kontak atau WhatsApp, membawa info model + warna + sisi.
- **Tidak ada harga, keranjang, atau checkout.**

**State & Validasi**

| State | Tampilan |
|---|---|
| Kosong | Desain contoh + ajakan upload |
| Loading | Skeleton di preview + teks "Memproses desain…" |
| Berhasil | Desain muncul dengan animasi "dicap" (scale 1.1 → 1) |
| File bukan PNG | Pesan merah di bawah dropzone: "Hanya file PNG yang didukung." |
| File > 10MB | "Ukuran file maksimal 10MB." |
| Resolusi rendah | Peringatan kuning (tetap boleh lanjut): "Resolusi rendah, hasil cetak bisa kurang tajam." |
| Tanpa transparansi | Info: "Latar desainmu tidak transparan, kotak latarnya akan ikut tercetak." |

**Catatan Teknis**
- Proses **sepenuhnya di browser** (file tidak dikirim ke server saat preview). Tulis keterangan kecil: "Desainmu tidak diunggah ke server."
- Render dengan **Canvas** (Fabric.js atau Konva) untuk drag, resize, dan export.
- Warna kaos: pakai **foto mockup terpisah per warna** (hasil paling realistis), atau satu foto kaos putih + tint warna dengan `mix-blend-mode: multiply`.
- Desain di atas kaos: `multiply` untuk kaos terang, `normal` / `screen` untuk kaos gelap, plus overlay tekstur lipatan kain (opacity 15–20%) supaya terlihat menyatu.
- Aksesibilitas: dropzone bisa difokus dan dibuka dengan Enter/Space; swatch pakai `role="radiogroup"`; posisi bisa digeser dengan tombol panah keyboard.
- Mobile: preview di atas dan sticky saat panel discroll; drag pakai sentuhan, ubah ukuran dengan pinch atau slider.

### 5.1b The Drop (opsional, showcase koleksi)

Bila katalog tetap ditampilkan, taruh di bawah "Drop Your Design" sebagai galeri tanpa harga dan tanpa tombol beli. Di tiap kartu tambahkan link **"Coba warna lain →"** yang membuka mockup tool dengan desain itu.

### 5.2 Made For You (Banner Brand)

- BG hitam + grain. Kiri: polaroid foto model dengan selotip lime. Tengah: headline
  **MADE FOR YOU.** / *PRINTED* (marker, lime) / *ON DEMAND.*
- Sub-teks: "Your idea. Your style. Your way. No limits. Just your imagination."
- CTA lime: **"MULAI DESAIN →"** (scroll ke `#drop-your-design`).
- Kanan: 2 foto close-up tekstur sablon & label, miring, dengan catatan tangan "Quality you can feel" + panah.

### 5.3 Footer Strip

Tiga nilai brand + sosial media (ganti "Secure Payments" karena tidak ada transaksi):

| Ikon | Judul | Teks |
|---|---|---|
| Pensil | CREATE YOUR OWN | Wujudkan desainmu dalam beberapa langkah. |
| Daun | SUSTAINABLE PRINT | Dicetak saat dipesan, tanpa stok berlebih. |
| Smiley | MADE WITH LOVE | Setiap detail dikerjakan dengan serius. |

- Kanan: **FOLLOW US** + ikon Instagram, TikTok, YouTube, Pinterest (putih, hover lime).

---

## 6. Komponen Reusable

| Komponen | Varian |
|---|---|
| `Button` | `primary` (lime), `dark` (hitam), `outline` (putih) |
| `Sticker` | `paper`, `dark`, `lime`; props: rotasi, teks |
| `TornEdge` | `top`, `bottom`; warna |
| `Tape` | posisi sudut, rotasi |
| `ScribbleSVG` | `crown`, `arrow-curve`, `underline` |
| `ShowcaseCard` | label, gambar depan/belakang, nama, keterangan, swatch |
| `Dropzone` | idle, drag-over, uploaded, error |
| `ColorSwatch` | ukuran 14px (info) / 32px (pilihan), state aktif dengan ring lime |
| `SegmentedToggle` | Depan/Belakang, pilihan model kaos |
| `MockupCanvas` | kaos + area cetak + layer desain + overlay tekstur kain |
| `RotatingBadge` | teks melingkar + ikon tengah |

---

## 7. Aksesibilitas & Performa

- Kontras: teks putih di atas overlay ≥ 4.5:1; teks hitam di atas lime ✔️.
- Teks di stiker & headline harus **teks HTML**, bukan gambar.
- Semua dekorasi SVG pakai `aria-hidden="true"`.
- Focus ring: outline lime 2px + offset 3px.
- Gambar hero ≤ 250KB (WebP/AVIF), gambar lain lazy-load.
- Font: `font-display: swap`, preload Anton & Permanent Marker.

---

## 8. Rekomendasi Stack

- **HTML + Tailwind CSS** (atau Next.js + Tailwind untuk skala lebih besar).
- Animasi: **GSAP** (timeline hero + ScrollTrigger untuk parallax) atau Framer Motion jika React.
- Ikon: **Lucide** / Phosphor (outline).

### Contoh token Tailwind

```js
// tailwind.config.js
theme: {
  extend: {
    colors: {
      ink: { black: '#0A0A0A', charcoal: '#1A1A1A' },
      paper: '#F2F1EC',
      lime: { DEFAULT: '#DFFF1A', dark: '#C4E000' },
    },
    fontFamily: {
      display: ['Anton', 'sans-serif'],
      marker: ['"Permanent Marker"', 'cursive'],
      sticker: ['Oswald', 'sans-serif'],
      body: ['Inter', 'sans-serif'],
    },
    boxShadow: {
      hard: '4px 4px 0 rgba(0,0,0,.6)',
      'hard-white': '4px 4px 0 #fff',
    },
  },
}
```

---

## 9. Checklist "Tanpa Pembelian"

- [x] Tidak ada ikon keranjang / akun di navbar
- [x] Tidak ada harga di kartu produk maupun di mockup tool
- [x] Mockup tool hanya untuk preview: aksi akhirnya "Unduh Mockup" dan "Diskusikan Desain"
- [x] Tidak ada tombol Add to Cart / Buy / Checkout
- [x] CTA mengarah ke koleksi, lookbook, atau kontak
- [x] Footer tidak menyebut pembayaran
