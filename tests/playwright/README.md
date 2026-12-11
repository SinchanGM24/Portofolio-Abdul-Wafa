# Playwright

Test saat ini memeriksa pemuatan profil (`TC-001`), navigasi desktop dan mobile (`TC-002`–`TC-003`), kemunculan konten (`TC-004`), serta filter dan dialog galeri (`TC-006`–`TC-007`). TC-006 diketahui gagal; lihat [BUG-001](../docs/bugs/BUG-001-galeri-foto-transparan.md). Gunakan Node.js 20.19 atau yang lebih baru dan npm untuk kompatibilitas dengan dependensi pengujian proyek.

1. Di root proyek, jalankan `npm ci`.
2. Pasang browser pengujian dengan `npx playwright install chromium`.
3. Jalankan `npm run test:playwright`.

Playwright menjalankan server lokal secara otomatis jika belum tersedia. Output terminal menunjukkan test yang lulus atau gagal. Folder `test-results/` dan `playwright-report/` tidak disimpan di Git.

Untuk melihat browser saat test berjalan, gunakan `npm run test:playwright -- --headed`. Jika test gagal, baca pesan kesalahan untuk membedakan masalah aplikasi dari masalah instalasi atau lingkungan.
