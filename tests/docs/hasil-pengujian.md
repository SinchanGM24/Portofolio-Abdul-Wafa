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
