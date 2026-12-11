# Rencana pengujian portofolio

## Tujuan

Memeriksa bahwa pengunjung dapat menggunakan fitur utama situs Professional dan Adventure, serta mendeteksi jika perbaikan terdahulu kembali bermasalah. Pengujian dilakukan manual terlebih dahulu; kasus yang stabil dapat diotomatisasi dengan Selenium dan Playwright.

## Cakupan

- Pemuatan konten dan pergantian halaman.
- Navigasi desktop, menu mobile, dan visibilitas konten.
- Galeri Adventure dan tata letak bagian cerita.
- Konten pengalaman dan organisasi yang pernah diperbarui.
- Dialog unduhan serta hasil PDF CV dan portofolio.
- Pesan gagal memuat konten, jika kondisi gagal dapat disimulasikan.

Di luar cakupan awal: mengubah data atau melakukan transaksi pada layanan eksternal, pengujian keamanan dan performa yang menyeluruh, serta pembuktian kebenaran faktual konten tanpa sumber dari pemilik.

## Lingkungan awal

- Situs lokal: jalankan `npm install` jika dependensi belum tersedia, lalu `npm run dev`; gunakan alamat yang ditampilkan terminal.
- Browser awal: satu browser desktop yang tersedia. Catat nama dan versinya pada setiap hasil.
- Ukuran layar: desktop dan mobile, misalnya 390 × 844 piksel melalui alat pengembang browser. Emulasi mobile tidak menggantikan pengujian pada perangkat fisik.
- Catat commit yang diuji dengan `git rev-parse --short HEAD` dan sistem operasinya.

## Cara dan kriteria

Jalankan langkah pada `test-cases.md` secara terpisah. Tandai **Pass** hanya jika seluruh hasil yang diharapkan terlihat; **Fail** jika ada perbedaan, dan **Blocked** jika tidak dapat diuji beserta alasannya. Status awal adalah **Belum diuji**. Catat bukti dan buat bug report untuk kegagalan yang dapat direproduksi.

Pemeriksaan `npm run build` dan validasi konten mendukung pengujian, tetapi keberhasilannya tidak membuktikan bahwa interaksi pengguna berjalan dengan benar. Pengujian visual tetap memerlukan pemeriksaan manusia, dan isi PDF perlu diperiksa selain keberhasilan unduhnya.
