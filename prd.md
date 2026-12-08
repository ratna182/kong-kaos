# PRD kongkaos.com

8 Desember 2026 · skema creator

## Ringkasan

kongkaos.com adalah website sablon kaos dari Bandung untuk pesanan satuan dan partai, dengan metode DTF, DTG, dan polyflex. **Website tidak punya fitur pembelian.** Fitur utamanya "Drop Your Design": calon klien mencoba desainnya sendiri (PNG/JPG) di kaos dengan berbagai warna. Setelah itu klien langsung diarahkan ke WhatsApp dengan detail desain yang sudah terisi otomatis. Harga, pembayaran, dan pengiriman diurus admin di WhatsApp.

**Stack:** Next.js, dikembangkan dengan opencode, deploy ke Cloudflare, database Cloudflare D1, file di Cloudflare R2. Semua di Cloudflare dengan paket Workers Paid ($5/bulan).

### Keputusan produk

| Topik | Keputusan | Status |
| --- | --- | --- |
| Pembelian di web | Tidak ada keranjang, checkout, pembayaran, atau pelacakan pesanan di web. Semua transaksi lewat WhatsApp. | Dikonfirmasi owner |
| Fitur utama | Drop Your Design: upload PNG/JPG, pilih model dan warna kaos, atur posisi, lalu lanjut ke WhatsApp | Dikonfirmasi owner |
| Infrastruktur | Semua di Cloudflare: Workers (Next.js), D1 (data), R2 (file). Paket Workers Paid $5/bulan. | Dikonfirmasi owner |
| Serah terima ke WhatsApp | Desain dan mockup disimpan di server. Pesan WhatsApp otomatis berisi kode inquiry + ringkasan + link mockup, karena link WhatsApp (wa.me) tidak bisa melampirkan file. | Rekomendasi PM, perlu konfirmasi |
| Harga di web | Tidak ditampilkan di MVP | Rekomendasi PM, perlu konfirmasi |
| Definisi selesai | MVP live + 40 klik ke WhatsApp dari Drop Your Design dalam 60 hari | Rekomendasi PM, perlu konfirmasi |
| Segmen "brand lokal Bandung" | Belum masuk MVP | Menunggu klarifikasi |

## 1. Problem statement

Pemesan kaos satuan dan partai kecil sulit membayangkan hasil sablon, sulit tahu harga, dan sulit memilih metode cetak. Akibatnya mereka menunda atau batal pesan, dan admin habis waktu menjawab pertanyaan yang sama di chat.

**Siapa yang dirugikan:**

- **Pemesan satuan:** tidak bisa melihat desainnya di kaos sebelum bayar. Harga baru keluar setelah tanya-jawab di chat. Tidak paham beda DTF, DTG, dan polyflex.
- **Koordinator komunitas/event:** harus mengumpulkan ukuran, nama, dan nomor dari banyak orang lewat chat, lalu menyalinnya manual. Rawan salah ukuran atau salah nama, dan revisi bolak-balik.
- **Admin/owner kongkaos:** satu pesanan butuh banyak pesan untuk menanyakan desain, ukuran, warna, metode, dan harga. Detail pesanan tersebar di chat, sehingga mudah tercecer dan sulit dilacak statusnya.

**Kenapa sekarang:** hampir semua proses pesanan sablon masih lewat chat manual. Website yang menstandarkan input (desain, warna, ukuran, jumlah, metode) memotong waktu tanya-jawab dan mengurangi salah produksi.

## 2. Target user dan persona

**Target MVP (sesuai jawaban owner):**

1. **Pemesan satuan:** perorangan yang ingin 1–11 pcs kaos dengan desain sendiri, untuk hadiah, dipakai sendiri, atau konten.
2. **Komunitas/event (partai):** koordinator yang memesan banyak kaos sekaligus, misalnya untuk komunitas, kepanitiaan, kelas, atau tim olahraga.

Batas satuan dan partai (12 pcs) masih asumsi dan tercatat di Open Questions. Segmen brand lokal Bandung belum masuk MVP sampai maksudnya jelas.

### Persona 1: Raka, pemesan satuan

| Atribut | Detail |
| --- | --- |
| Profil | 22 tahun, mahasiswa di Bandung, aktif di Instagram dan TikTok |
| Kebutuhan | 2 kaos dengan desain buatannya sendiri (PNG dari Canva), satu untuk dipakai sendiri dan satu untuk hadiah |
| Pain point | Tidak tahu hasilnya di kaos hitam akan seperti apa. Tidak paham beda DTF dan DTG. Malas chat panjang cuma untuk tanya harga. |
| Perilaku | Membuka web dari HP. Membandingkan 2–3 vendor. Memutuskan dalam 1 sesi kalau harga jelas. |
| Keberhasilan | Bisa melihat mockup lalu langsung chat admin di WhatsApp dengan detail desain sudah terkirim, dalam waktu kurang dari 5 menit |

### Persona 2: Dinda, koordinator event

| Atribut | Detail |
| --- | --- |
| Profil | 27 tahun, panitia acara lari komunitas, memesan sekitar 60 kaos |
| Kebutuhan | Satu desain di depan, nama dan nomor berbeda di belakang, ukuran S–XXL campur, dengan deadline acara |
| Pain point | Rekap ukuran dan nama dari banyak orang lewat chat. Takut salah cetak. Butuh penawaran resmi untuk diajukan ke bendahara. |
| Perilaku | Mengisi dari laptop. Butuh persetujuan pihak lain sebelum bayar. Sensitif terhadap deadline. |
| Keberhasilan | Mengirim desain dan rekap ukuran, nama, dan nomor ke admin lewat satu pesan WhatsApp, tanpa mengetik ulang |

## 3. Goals dan non-goals

### Goals MVP

1. Lewat fitur utama "Drop Your Design", calon klien bisa mencoba desain PNG/JPG di kaos (model, warna, depan/belakang) tanpa bantuan admin.
2. Satu klik membawa klien ke WhatsApp admin dengan pesan berisi kode inquiry, ringkasan pilihan, dan link mockup. Klien tidak perlu mengetik ulang atau mengirim file manual.
3. Koordinator partai bisa menyertakan rekap ukuran, nama, dan nomor dalam alur yang sama.
4. Admin bisa membuka desain asli dan mockup dari kode inquiry yang disebut klien di chat.
5. Owner bisa mengubah model, warna, dan foto mockup kaos tanpa deploy ulang.

### Non-goals MVP

- **Fitur pembelian dalam bentuk apa pun:** keranjang, checkout, form pesanan, pembayaran, upload bukti bayar, dan invoice.
- Pelacakan status pesanan di web. Update status diberikan admin lewat WhatsApp.
- Harga final, kalkulator harga, dan ongkir di web.
- Akun dan login pelanggan.
- Editor desain lengkap (teks, font, clip-art). MVP hanya menerima upload PNG dan JPG.
- Integrasi WhatsApp Business API (chatbot, pesan otomatis dari sistem).
- Aplikasi mobile native.
- Layanan B2B/makloon untuk brand lokal, sampai segmennya dikonfirmasi.

## 4. User stories

| ID | Peran | Sebagai... saya ingin... supaya... | Fitur |
| --- | --- | --- | --- |
| US-01 | Pemesan satuan | Sebagai pemesan satuan, saya ingin upload desain PNG/JPG dan melihatnya di kaos berwarna pilihan saya, supaya yakin hasilnya sesuai sebelum menghubungi admin. | Drop Your Design |
| US-02 | Pemesan satuan | Sebagai pemesan satuan, saya ingin mengganti warna kaos dan langsung melihat hasilnya tanpa upload ulang, supaya bisa membandingkan beberapa warna dengan cepat. | Drop Your Design |
| US-03 | Pemesan satuan | Sebagai pemesan satuan, saya ingin mengatur ukuran dan posisi desain di depan atau belakang kaos, supaya penempatannya sesuai keinginan. | Drop Your Design |
| US-04 | Pemesan satuan | Sebagai pemesan satuan, saya ingin mengunduh mockup, supaya bisa minta pendapat teman sebelum memesan. | Drop Your Design |
| US-05 | Pemesan satuan | Sebagai pemesan satuan, saya ingin satu tombol yang membuka WhatsApp dengan detail desain sudah terisi, supaya tidak perlu menjelaskan ulang atau mengirim file manual. | Lanjut ke WhatsApp |
| US-06 | Pemesan yang awam | Sebagai pemesan yang awam, saya ingin penjelasan singkat beda DTF, DTG, dan polyflex, supaya bisa menyebut metode yang cocok saat chat. | Landing page |
| US-07 | Koordinator | Sebagai koordinator event, saya ingin memasukkan daftar ukuran, nama, dan nomor sekaligus (atau import CSV), supaya admin menerima rekap yang rapi. | Rekap partai |
| US-08 | Koordinator | Sebagai koordinator event, saya ingin rekap itu ikut terkirim bersama desain lewat WhatsApp, supaya cukup satu kali kirim. | Lanjut ke WhatsApp |
| US-09 | Admin | Sebagai admin, saya ingin membuka inquiry dari kode yang disebut klien di chat, supaya bisa mengunduh desain asli dan mockup untuk produksi. | Inbox admin |
| US-10 | Admin | Sebagai admin, saya ingin menandai inquiry sebagai Dihubungi, Deal, atau Tidak Lanjut, supaya owner bisa melihat berapa inquiry yang menjadi pesanan. | Inbox admin |
| US-11 | Owner | Sebagai owner, saya ingin menambah atau menonaktifkan model, warna, dan foto mockup kaos, supaya pilihan di web sesuai stok. | Pengaturan katalog |
| US-12 | Owner | Sebagai owner, saya ingin mengganti nomor WhatsApp tujuan tanpa ubah kode, supaya chat masuk ke admin yang sedang bertugas. | Pengaturan katalog |

## 5. Daftar fitur

| Fitur | Tahap | Catatan |
| --- | --- | --- |
| F1. Landing page (Hero, info metode, galeri hasil, alur pemesanan via WA, FAQ, tombol WA mengambang) | MVP | Mengikuti design.md |
| F2. Drop Your Design, fitur utama (upload PNG/JPG, model, warna kaos, depan/belakang, posisi/ukuran, unduh mockup) | MVP | Preview diproses di browser |
| F3. Lanjut ke WhatsApp (simpan inquiry + buka WA dengan pesan otomatis) | MVP | Pengganti checkout |
| F4. Rekap partai (ukuran, nama, nomor, import CSV) | MVP | Bagian opsional dari alur F2 → F3 |
| F5. Inbox admin (daftar inquiry, cari kode, unduh file, tandai status lead) | MVP | Login admin |
| F6. Pengaturan katalog (model, warna, foto mockup, area cetak, nomor WA, isi FAQ/metode) | MVP | Tanpa deploy ulang |
| F7. Estimasi harga kisaran di web | V2 | Hanya jika owner setuju menampilkan harga **[OQ]** |
| F8. Tambah teks/nama di Drop Your Design | V2 | |
| F9. Notifikasi inquiry baru ke admin (Telegram/email) | V2 | |
| F10. Rotasi nomor WA (satuan dan partai ke admin berbeda) | V2 | |
| F11. Rekomendasi metode otomatis (berdasarkan bahan, jumlah, warna desain) | V2 | Aturan dari owner |
| F12. Galeri hasil dan testimoni yang dikelola dari dashboard | V2 | |
| F13. Layanan B2B/makloon untuk brand lokal | Nanti | Tergantung konfirmasi segmen |
| F14. Editor desain lengkap (font, clip-art, template) | Nanti | |
| F15. Integrasi WhatsApp Business API | Nanti | |

## 6. Functional requirement fitur MVP

Semua halaman publik harus mobile-first dan bisa dipakai di layar 360 px. Angka yang ditandai **[OQ]** belum diputuskan dan menunggu jawaban di Open Questions.

**Alur utama:**

1. Klien upload desain di Drop Your Design.
2. Klien memilih model, warna, sisi, dan posisi. Rekap partai opsional.
3. Klien menekan "Lanjut ke WhatsApp".
4. Server menyimpan desain dan mockup, lalu membuat kode inquiry.
5. WhatsApp terbuka dengan pesan yang sudah terisi.
6. Admin membuka inquiry dari kode di chat, lalu negosiasi harga dan pembayaran berjalan di WhatsApp.

### F1. Landing page

- FR-1.1 Menampilkan Hero, Drop Your Design, penjelasan 3 metode, galeri hasil, alur pemesanan via WhatsApp (3–4 langkah), FAQ, dan tombol WA mengambang.
- FR-1.2 Section metode menjelaskan untuk DTF, DTG, dan polyflex: cocok untuk apa, bahan yang didukung, dan kelebihan/kekurangan. Isi konten dari owner **[OQ]**.
- FR-1.3 CTA utama Hero mengarah ke Drop Your Design.
- FR-1.4 Tidak ada harga, tombol beli, ikon keranjang, atau kata "checkout" di halaman mana pun.
- FR-1.5 Skor Lighthouse Performance minimal 85 di mobile.

### F2. Drop Your Design (fitur utama, wajib)

- FR-2.1 Menerima file PNG dan JPG/JPEG, maksimal 10 MB. Validasi di sisi klien sebelum diproses.
- FR-2.2 Memberi peringatan (tidak memblokir) jika resolusi di bawah 1500 px di sisi terpanjang, atau jika file tidak punya latar transparan (semua JPG, dan PNG tanpa kanal alpha).
- FR-2.3 Klien bisa memilih model dan warna kaos (opsi dari F6). Preview langsung berganti warna tanpa upload ulang, dalam waktu kurang dari 300 ms.
- FR-2.4 Klien bisa memilih sisi depan, belakang, atau keduanya. Desain berbeda bisa dipasang di depan dan belakang.
- FR-2.5 Desain bisa di-drag di dalam area cetak dan diubah ukurannya lewat slider. Ada preset posisi Tengah, Dada Kiri, dan Full Back. Desain tidak bisa keluar dari area cetak.
- FR-2.6 Dropdown opsional "Metode yang diinginkan": DTF / DTG / Polyflex / Belum tahu. Default: Belum tahu.
- FR-2.7 Input jumlah perkiraan (angka). Jika jumlah sama dengan atau di atas batas partai (asumsi 12 pcs **[OQ]**), tampilkan ajakan mengisi Rekap partai (F4).
- FR-2.8 Tombol "Unduh Mockup" menghasilkan file JPG atau PNG.
- FR-2.9 Selama preview, file tidak dikirim ke server. File baru di-upload saat klien menekan "Lanjut ke WhatsApp".
- FR-2.10 Pilihan klien disimpan di localStorage, sehingga refresh halaman tidak menghapus pekerjaan.

### F3. Lanjut ke WhatsApp

- FR-3.1 Tombol "Lanjut ke WhatsApp" aktif setelah minimal satu desain di-upload.
- FR-3.2 Sebelum lanjut, klien wajib mencentang "Saya memiliki hak atas desain ini". Nama opsional, tanpa field wajib lain.
- FR-3.3 Saat diklik: upload desain asli + mockup per sisi ke R2, buat inquiry dengan kode unik (format KK-XXXXXX, 6 karakter tanpa huruf/angka yang mirip seperti O/0 dan I/1), lalu arahkan ke `wa.me/<nomor dari F6>?text=<pesan>`.
- FR-3.4 Isi pesan otomatis, maksimal 1.000 karakter: salam, kode inquiry, model, warna, sisi, metode, jumlah perkiraan, dan link halaman inquiry. Rekap partai tidak ditulis di pesan, tapi bisa dibuka lewat link.
- FR-3.5 Link halaman inquiry memakai token acak (minimal 128-bit) dan hanya menampilkan mockup, ringkasan pilihan, dan rekap partai. Halaman diberi `noindex`. Masa berlaku link: asumsi 90 hari **[OQ]**.
- FR-3.6 Seluruh proses dari klik sampai WhatsApp terbuka harus di bawah 4 detik pada koneksi 4G. Selama proses, tombol menampilkan loading dan tidak bisa diklik ulang.
- FR-3.7 Jika upload gagal, klien tetap bisa membuka WhatsApp dengan pesan teks saja, disertai instruksi untuk mengirim file desain secara manual.
- FR-3.8 Navigasi ke WhatsApp memakai link langsung, bukan pop-up (window.open setelah proses async sering diblokir browser).

### F4. Rekap partai

- FR-4.1 Tabel dengan kolom ukuran (S–XXL, atau opsi dari F6), nama (opsional), nomor (opsional), dan jumlah. Bisa diisi baris per baris, ditempel dari spreadsheet, atau import CSV. Tersedia template CSV.
- FR-4.2 Tampilkan ringkasan total per ukuran dan total keseluruhan.
- FR-4.3 Baris yang tidak valid (ukuran tidak dikenal, jumlah 0) ditandai merah dengan alasan. Inquiry tetap bisa dikirim dengan baris yang valid.
- FR-4.4 Field opsional "Tanggal butuh".
- FR-4.5 Rekap disimpan bersama inquiry dan bisa diunduh admin sebagai CSV.

### F5. Inbox admin

- FR-5.1 Login admin dengan email dan password. Peran: Owner (semua akses) dan Admin (tanpa F6).
- FR-5.2 Daftar inquiry, terbaru di atas. Pencarian berdasarkan kode, filter tanggal, tipe (satuan/partai), dan status lead.
- FR-5.3 Detail inquiry: mockup, desain asli (unduh dalam resolusi asli), pilihan klien, rekap partai (unduh CSV), dan tanggal dibuat.
- FR-5.4 Status lead: Baru → Dihubungi → Deal / Tidak Lanjut. Ada catatan internal bebas untuk tiap inquiry.
- FR-5.5 Owner bisa menghapus inquiry beserta filenya, misalnya atas permintaan klien.

### F6. Pengaturan katalog

- FR-6.1 Owner bisa CRUD model kaos (nama, bahan, ukuran tersedia, area cetak depan/belakang dalam koordinat foto) dan warna (nama, hex).
- FR-6.2 Owner bisa meng-upload foto mockup per kombinasi model × warna × sisi. Kombinasi tanpa foto tidak muncul di Drop Your Design.
- FR-6.3 Opsi bisa dinonaktifkan tanpa dihapus.
- FR-6.4 Pengaturan umum: nomor WhatsApp tujuan, template salam pesan WA, batas jumlah partai, dan teks FAQ/metode.

## 7. Sketsa data model

Semua infrastruktur di Cloudflare (paket Workers Paid $5/bulan): **D1** (SQLite) untuk data dan **R2** untuk file desain dan mockup. Next.js di-deploy ke Cloudflare Workers dan mengakses D1 serta R2 lewat binding. Field JSON disimpan sebagai `TEXT` berisi JSON. Tidak ada entitas order, payment, atau invoice, karena transaksi terjadi di WhatsApp.

| Entitas | Field kunci | Relasi |
| --- | --- | --- |
| `inquiry` | id, code (KK-XXXXXX, unik), share_token (unik), type (single/bulk), customer_name?, product_id, color_id, method_pref (DTF/DTG/POLYFLEX/unknown), qty_estimate?, needed_by?, lead_status (new/contacted/deal/lost), internal_note?, rights_confirmed (bool), wa_opened_at?, expires_at, created_at, updated_at | N inquiry_side, N roster_row |
| `inquiry_side` | id, inquiry_id, side (front/back), design_file_id, mockup_r2_key, placement (JSON: x, y, scale, rotation), preset (center/left_chest/full_back/custom) | |
| `roster_row` | id, inquiry_id, size, qty, name_text?, number_text? | Rekap partai |
| `design_file` | id, r2_key, original_filename, mime (png/jpeg), size_bytes, width_px, height_px, has_alpha, uploaded_at | Dipakai oleh inquiry_side |
| `product` | id, name, material, sizes (JSON), print_area_front (JSON), print_area_back (JSON), sort_order, active | N product_variant |
| `color` | id, name, hex, sort_order, active | |
| `product_variant` | id, product_id, color_id, mockup_front_r2_key, mockup_back_r2_key, active | Satu baris per model × warna |
| `admin_user` | id, email, password_hash, role (owner/admin), active, last_login_at | |
| `setting` | key, value (wa_number, wa_greeting_template, bulk_threshold, link_ttl_days, faq_content, method_content) | |
| `event` | id, name (upload_success, upload_rejected, color_changed, mockup_downloaded, wa_clicked), session_id, inquiry_id?, meta (JSON), created_at | Untuk success metrics |

## 8. Edge case dan failure state

| Area | Kasus | Perilaku yang diharapkan |
| --- | --- | --- |
| Upload | File bukan PNG/JPG (PDF, AI, PSD, SVG) | Tolak dengan pesan "Hanya PNG atau JPG yang didukung" dan tombol "Kirim file lain lewat WhatsApp" |
| Upload | File di atas 10 MB | Tolak dengan pesan berisi batas ukuran |
| Upload | JPG, atau PNG tanpa transparansi | Peringatan: latar desain akan ikut tercetak. Upload tetap boleh. |
| Upload | Resolusi rendah untuk ukuran desain di kaos (di bawah 150 dpi efektif) | Peringatan "hasil cetak bisa pecah" |
| Upload | File rusak atau tidak bisa dibaca meski ekstensinya benar | Cek isi file (magic bytes). Tolak dengan pesan "File tidak bisa dibaca". |
| Upload | Desain mengandung logo atau karakter berhak cipta | Checkbox hak desain wajib. Admin berhak menolak di WhatsApp. Kebijakan detailnya **[OQ]**. |
| Preview | HP dengan memori kecil atau browser lama gagal merender canvas | Fallback: tetap bisa lanjut ke WhatsApp dengan file asli, dengan pesan "Preview tidak tersedia, admin akan mengirim mockup" |
| Preview | Kombinasi model × warna belum punya foto mockup | Kombinasi itu tidak ditampilkan |
| WhatsApp | Upload ke server gagal saat klik "Lanjut ke WhatsApp" | Coba ulang otomatis 2 kali. Jika tetap gagal, buka WA dengan pesan teks saja + instruksi kirim file manual (FR-3.7). |
| WhatsApp | Klien di desktop tanpa WhatsApp terpasang | wa.me otomatis membuka WhatsApp Web. Tampilkan juga nomor WA dan tombol "Salin pesan" sebagai cadangan. |
| WhatsApp | Klien menghapus kode dari pesan sebelum mengirim | Admin mencari inquiry berdasarkan waktu dan mencocokkan mockup. Link inquiry tetap ada di pesan bila tidak dihapus. |
| WhatsApp | Klien klik lanjut tapi tidak jadi mengirim chat | Inquiry tetap tersimpan dengan status Baru. Tidak ada tindak lanjut otomatis karena web tidak tahu nomor klien. |
| WhatsApp | Klien menekan tombol dua kali | Tombol dinonaktifkan setelah klik pertama. Idempotency key mencegah inquiry ganda. |
| WhatsApp | Rekap partai sangat panjang (lebih dari 100 baris) | Rekap tidak ditulis di pesan WA, hanya lewat link (FR-3.4) |
| WhatsApp | Chat masuk di luar jam operasional | Teks di halaman: "Admin membalas pada jam ...". Jam operasional **[OQ]**. |
| Rekap | CSV rusak (kolom salah, ukuran tidak dikenal, baris kosong) | Baris error ditandai beserta alasannya. Baris valid tetap masuk. |
| Rekap | Nama terlalu panjang untuk dicetak | Batas karakter per nama, nilainya **[OQ]** |
| Privasi | Link inquiry tersebar ke orang lain | Token acak, `noindex`, kedaluwarsa setelah masa berlaku. Owner bisa menghapus inquiry. |
| Keamanan | Bot atau spam upload massal | Cloudflare Turnstile pada tombol lanjut + rate limit 10 inquiry per IP per jam |
| Admin | Dua admin mengubah status inquiry yang sama | Perubahan terakhir menang, dicatat di catatan internal |
| Infrastruktur | R2 atau D1 tidak tersedia | Preview tetap jalan (di browser). Tombol lanjut memakai jalur pesan teks saja (FR-3.7). |

## 9. Success metrics

MVP dinyatakan **selesai** jika F1–F6 live di kongkaos.com, dan satu inquiry uji coba (satuan dan partai) berhasil sampai WhatsApp lalu dibuka admin di inbox. MVP dinyatakan **berhasil** jika target di bawah tercapai dalam 60 hari setelah launch. Semua angka target adalah usulan PM dan perlu disetujui owner **[OQ]**.

| Metrik | Definisi | Sumber data | Target usulan (60 hari) |
| --- | --- | --- | --- |
| Upload desain | Jumlah sesi dengan minimal 1 upload berhasil | event upload_success | 150 |
| Klik ke WhatsApp | Jumlah inquiry dengan wa_opened_at terisi | inquiry | 40 |
| Konversi upload → WhatsApp | Klik ke WhatsApp dibagi sesi dengan upload | event | 25% |
| Lead menjadi deal | Inquiry berstatus Deal dibagi inquiry yang dihubungi | lead_status (diisi admin) | 30% |
| Kelengkapan inquiry | Persentase chat WA berisi kode inquiry dibanding semua chat pemesanan baru | Hitung manual oleh admin | 70% |
| Waktu ke WhatsApp | Median waktu dari upload pertama sampai klik WhatsApp | event | Kurang dari 5 menit |
| Salah produksi karena data | Pesanan yang harus dicetak ulang karena salah ukuran, nama, atau warna | Catatan admin | Kurang dari 2% |

**Guardrail:** error rate tombol "Lanjut ke WhatsApp" di bawah 1%, LCP mobile di bawah 2,5 detik, dan tidak ada file desain klien yang bisa diakses tanpa token.

## 10. Open questions

Semua poin bertanda **[OQ]** di dokumen ini merujuk ke daftar ini. Prioritas P0 harus dijawab sebelum development dimulai.

| # | Pertanyaan | Prioritas | Berdampak ke |
| --- | --- | --- | --- |
| 1 | Apakah desain dan mockup disimpan di server lalu dikirim sebagai link di pesan WA (rekomendasi PM; infrastruktur Cloudflare D1 + R2 sudah dikonfirmasi owner)? Alternatifnya, klien mengirim file sendiri di chat, sehingga tidak perlu server, tapi admin bisa tidak menerima file atau menerima file yang salah. | P0 | F3, F5, data model |
| 2 | Apakah harga (kisaran atau mulai dari) boleh ditampilkan di web, atau sama sekali tidak ada harga? | P0 | F1, F7 |
| 3 | Model kaos, bahan, warna, dan ukuran apa saja yang tersedia saat launch? Apakah sudah ada foto mockup per model × warna × sisi? | P0 | F2, F6 |
| 4 | Berapa nomor WhatsApp tujuan? Satu nomor untuk semua, atau satuan dan partai dipisah? | P0 | F3, F10 |
| 5 | Berapa batas jumlah antara satuan dan partai? (asumsi 12 pcs) | P1 | F2, F4 |
| 6 | Apa isi penjelasan tiap metode: bahan yang didukung, minimal order, dan kelebihan/kekurangan? | P1 | F1 |
| 7 | Apa maksud "kaos brand lokal Bandung": kongkaos sendiri brand lokal Bandung, atau brand lokal adalah target klien (makloon)? | P1 | Target user, F13 |
| 8 | Berapa lama link inquiry dan file desain disimpan? (asumsi 90 hari) | P1 | F3, privasi |
| 9 | Apa kebijakan desain berhak cipta, dan apakah admin wajib menolak? | P1 | F3, edge case |
| 10 | Apa jam operasional admin WhatsApp? | P1 | Edge case, FAQ |
| 11 | Berapa target bisnis final (jumlah inquiry, deal, deadline launch)? | P1 | Metrik |
| 12 | Apakah melayani pengiriman seluruh Indonesia atau hanya Bandung? Apakah ada opsi ambil di workshop? (untuk FAQ) | P2 | F1 |
| 13 | Siapa yang mengoperasikan inbox admin, dan berapa orang? | P2 | F5 |
| 14 | Berapa batas karakter nama di rekap partai? | P2 | F4 |
| 15 | Terjawab: database Cloudflare D1, file Cloudflare R2, paket Workers Paid $5/bulan (dikonfirmasi owner). | — | Data model |
