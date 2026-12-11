# Selenium

Test saat ini memeriksa pemuatan profil (`TC-001`), navigasi desktop dan mobile (`TC-002`–`TC-003`), kemunculan konten (`TC-004`), serta filter dan dialog galeri (`TC-006`–`TC-007`). TC-006 diketahui gagal; lihat [BUG-001](../docs/bugs/BUG-001-galeri-foto-transparan.md). Gunakan Node.js 20.19 atau yang lebih baru, npm, dan browser Chrome atau Microsoft Edge.

1. Di root proyek, jalankan `npm ci`.
2. Di terminal pertama, jalankan `npm run dev` dan biarkan tetap berjalan.
3. Di terminal kedua, jalankan `npm run test:selenium` untuk Chrome headless.

Untuk Microsoft Edge di PowerShell, jalankan `$env:SELENIUM_BROWSER = 'MicrosoftEdge'` sebelum `npm run test:selenium`. Hapus pilihan tersebut dengan `Remove-Item Env:SELENIUM_BROWSER` jika ingin kembali ke Chrome.

Selenium Manager memerlukan driver yang sesuai dengan browser. Saat pertama kali dijalankan, driver mungkin perlu diunduh dan memerlukan akses internet. Server lokal harus tetap berjalan saat test dijalankan. Untuk alamat lain, set `QA_BASE_URL` ke URL lengkap termasuk awalan proyek dan garis miring terakhir.

Mocha menampilkan jumlah test yang lulus atau gagal. Status gagal dapat menunjukkan masalah pada aplikasi **atau** masalah setup browser/driver; baca pesan kesalahannya sebelum membuat bug report.
