# BUG-001 — Sebagian foto galeri tidak terlihat setelah kembali ke Semua

- **Status:** Baru; perlu perbaikan dan pengujian ulang.
- **Test case:** TC-006.
- **Versi aplikasi yang diuji:** commit `d1b2cdd`; skrip pengujian dibuat sebagai perubahan lokal, tanpa mengubah kode aplikasi.
- **Lingkungan:** Windows, server Vite lokal, browser desktop headless. Direproduksi menggunakan Playwright + Chromium `160.0.8195.19` dan Selenium + Edge `158.0.4370.61`.
- **Dampak:** pengunjung dapat kehilangan visibilitas sebagian foto setelah mengganti filter. Tingkat keparahan belum ditetapkan.

## Langkah reproduksi

1. Buka halaman Adventure pada situs lokal, misalnya `http://127.0.0.1:5173/Portofolio-Abdul-Wafa/#/adventure`.
2. Gulir hingga galeri dan tunggu foto muncul.
3. Pilih kategori **Bukit**.
4. Pilih **Semua** dan gulir ke foto yang ditampilkan kembali.

## Hasil

- **Diharapkan:** seluruh foto yang diterbitkan untuk kategori Semua kembali terlihat.
- **Aktual:** setelah kembali ke Semua, foto kedua pada data saat pengujian memiliki opacity `0` meskipun elemen foto kembali ada di halaman. Test Selenium juga melewati batas waktu saat menunggu salah satu foto terlihat.
- **Bukti:** test Playwright `tests/playwright/content-gallery.spec.js` melaporkan opacity `0` untuk foto kedua; test Selenium `tests/selenium/content-gallery.test.js` melaporkan timeout saat menunggu elemen terlihat. Untuk mengulang, jalankan perintah test sesuai README masing-masing.
- **Frekuensi:** teramati satu kali pada masing-masing framework dalam sesi pengujian ini; belum ada pengukuran frekuensi lebih lanjut.

## Uji ulang

Belum dilakukan. Setelah perbaikan tersedia, jalankan ulang TC-006 di kedua framework dan catat commit serta hasilnya di dokumen hasil pengujian.
