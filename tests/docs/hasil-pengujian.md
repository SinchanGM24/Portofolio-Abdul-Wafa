# Catatan hasil pengujian

## Pemeriksaan awal — 12 Desember 2026

- **Commit aplikasi:** `688a293` (`QA-Test`); dokumentasi QA sedang disiapkan sebagai perubahan lokal.
- **Lingkungan:** Windows, Node.js `v24.15.0`, npm `11.12.1`.
- **Pemeriksaan:** `npm run build`, yang menjalankan validasi konten dan build Vite.
- **Hasil aktual:** **Pass** — validasi melaporkan `Konten valid: site, professional, adventure`; Vite menyelesaikan build dengan exit code 0.
- **Catatan:** build menampilkan pemberitahuan bahwa data Browserslist sudah berumur enam bulan. Pemeriksaan ini tidak membuktikan perilaku fitur di browser.
- **Test case manual:** TC-001 sampai TC-012 belum dijalankan. Belum ada hasil Selenium atau Playwright.

## Pemeriksaan lokal lanjutan — 12 Desember 2026

- **Commit aplikasi:** `e40bcc0` (`QA-Test`).
- **Lingkungan:** Windows, Node.js `v24.15.0`, Vite `6.4.3`, server lokal pada `127.0.0.1:5173`.
- **Ketersediaan server:** **Pass** — halaman utama dan `content/site.json`, `content/professional.json`, serta `content/adventure.json` masing-masing merespons HTTP 200.
- **TC-001:** **Belum selesai** — satu percobaan Edge headless menunjukkan elemen halaman Professional dirender, tetapi pemeriksaan profil belum dapat diselesaikan secara andal. Ini bukan bukti lulus untuk seluruh test case.
- **TC-002 sampai TC-012:** **Belum diuji** — interaksi dan pemeriksaan visual belum dilakukan. Belum ada hasil Selenium atau Playwright.
- **Kendala:** Edge headless gagal memulai proses grafis di lingkungan terbatas. Percobaan berikutnya dengan izin tambahan menghasilkan render parsial, tetapi pemeriksaan ulang tidak menghasilkan keluaran DOM yang dapat dinilai. Ini adalah kendala lingkungan pengujian, bukan bukti bug pada website.

HTTP 200 hanya membuktikan server mengirim respons; status tersebut tidak membuktikan isi dan fungsi halaman sudah benar.

## Automation awal — 12 Desember 2026

- **Kode aplikasi:** commit `5a752a4`, dengan perubahan lokal untuk menambahkan setup dan test automation; aplikasi tidak diubah.
- **Lingkungan:** Windows, Node.js `v24.15.0`, npm `11.12.1`; server Vite lokal.
- **TC-001 — Playwright:** **Pass** menggunakan Chromium 160.0.8195.19; halaman Professional, judul profil, dan URL diperiksa. Playwright juga berhasil memulai server secara otomatis.
- **TC-001 — Selenium:** **Pass** menggunakan Microsoft Edge 158.0.4370.61; halaman Professional, judul profil, dan URL diperiksa. Sebelumnya driver gagal didapatkan dengan Selenium 4.27; percobaan menggunakan 4.35 berhasil.
- **Build:** `npm run build` lulus setelah dependensi pengujian dipasang.
- **Cakupan:** ini adalah satu skenario otomatis pada masing-masing framework; TC-002 sampai TC-012 belum dijalankan dalam sesi ini.
- **Catatan dependensi:** instalasi npm melaporkan 10 temuan audit (5 moderate, 5 high). Pemeriksaan `npm audit --omit=dev --audit-level=high` melaporkan 4 temuan pada pohon dependensi produksi (1 moderate, 3 high). Temuan belum dianalisis dampaknya dan tidak membuktikan kerentanan dapat dieksploitasi pada situs.

## Automation navigasi — 12 Desember 2026

- **Kode aplikasi:** commit `3d82b0f`, dengan perubahan lokal pada skrip pengujian dan dokumentasi; kode aplikasi tidak diubah.
- **Lingkungan:** Windows, Node.js `v24.15.0`; Playwright dengan Chromium 160.0.8195.19, Selenium dengan Microsoft Edge 158.0.4370.61.
- **Hasil Playwright:** **3 lulus** — TC-001, TC-002, dan TC-003.
- **Hasil Selenium:** **3 lulus** — TC-001, TC-002, dan TC-003.
- **TC-002:** perpindahan Professional → Adventure → Professional dan URL diperiksa pada ukuran desktop.
- **TC-003:** kedua perpindahan, URL, tampilan halaman, dan penutupan menu diperiksa pada ukuran mobile. Ini adalah ukuran layar yang disimulasikan dalam browser desktop, bukan pengujian pada ponsel fisik.
- **Belum diuji dalam sesi ini:** TC-004 sampai TC-012.

## Automation konten dan galeri — 12 Desember 2026

- **Kode aplikasi:** commit `d1b2cdd`, dengan test dan dokumentasi lokal; kode aplikasi tidak diubah.
- **Lingkungan:** Windows, Node.js `v24.15.0`; Playwright + Chromium `160.0.8195.19` dan Selenium + Edge `158.0.4370.61`, browser desktop headless.
- **Playwright:** 5 lulus, 1 gagal. **Selenium:** 5 lulus, 1 gagal.
- **TC-004:** Pass di kedua framework untuk kemunculan heading Project, Pengalaman, Cerita, dan Galeri saat digulir.
- **TC-006:** Fail di kedua framework. Setelah kategori Bukit dipilih dan kembali ke Semua, sebagian foto tidak terlihat. Lihat [BUG-001](bugs/BUG-001-galeri-foto-transparan.md).
- **TC-007:** Pass di kedua framework untuk membuka foto pertama dan menutup dialog.
- **TC-001–TC-003:** lulus kembali di kedua framework. TC-005 dan TC-008–TC-012 belum diuji dalam sesi ini.
- **Catatan:** TC-006 membandingkan foto dan kategori yang tersedia pada data saat ini. Bila konten galeri berubah, data acuan test perlu ditinjau.

## Uji ulang BUG-001 — 12 Desember 2026

- **Kode yang diuji:** perbaikan lokal di atas commit `c188021`; pengamatan ulang untuk foto galeri ditambahkan saat kategori berubah.
- **Lingkungan:** Windows, Node.js `v24.15.0`; Playwright + Chromium `160.0.8195.19` dan Selenium + Edge `158.0.4370.61` dalam mode headless.
- **Hasil:** Playwright **7 lulus**, Selenium **6 lulus**; termasuk TC-006 setelah kembali dari Bukit ke Semua dan setelah memilih kategori Random. Playwright juga memeriksa fallback ketika `IntersectionObserver` tidak tersedia.
- **Build:** `npm run build` lulus, termasuk validasi konten.
- **Batasan:** hasil ini tidak mencakup ponsel fisik atau browser selain yang disebutkan.
