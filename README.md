# Abdul Wafa' — Portfolio & QA Automation

Repositori ini berisi website portofolio pribadi sekaligus studi kasus quality assurance untuk website tersebut. Website memiliki dua sisi: **Professional**, yang menampilkan profil dan pengalaman, serta **Adventure**, yang berisi dokumentasi perjalanan dan galeri.

Proyek QA ini mendokumentasikan proses dari menyusun test case, membuat automation, menemukan bug, hingga menguji ulang perbaikannya.

**[Lihat website](https://sinchangm24.github.io/Portofolio-Abdul-Wafa/)** · **[Baca studi kasus QA](tests/README.md)** · **[Lihat bug report](tests/docs/bugs/BUG-001-galeri-foto-transparan.md)** · **[Hasil pengujian](tests/docs/hasil-pengujian.md)**

## Studi kasus QA

| Aspek | Keterangan |
| --- | --- |
| Objek pengujian | Website portofolio berbasis React dan Vite dalam repositori ini |
| Pendekatan | Test case berbasis perilaku pengguna, browser automation, bug report, dan pengujian regresi |
| Automation | JavaScript, Selenium WebDriver + Mocha, dan Playwright |
| Cakupan otomatis | Pemuatan profil, perpindahan halaman, menu mobile, konten saat digulir, filter dan dialog galeri |
| Hasil terakhir yang tercatat | 7 test Playwright dan 6 test Selenium lulus pada 12 Desember 2026 |

Hasil di atas adalah hasil satu sesi pengujian yang tercatat, bukan jaminan untuk setiap browser dan versi situs. Pengujian mobile menggunakan ukuran layar yang disimulasikan, bukan perangkat fisik. Lihat [rincian lingkungan dan batasan](tests/docs/hasil-pengujian.md).

### Contoh temuan: foto galeri tidak muncul

Pada pengujian filter galeri, sebagian foto kembali ke halaman dalam keadaan transparan setelah pengguna memilih **Bukit** lalu kembali ke **Semua**. Masalah direproduksi menggunakan Playwright dan Selenium, dicatat sebagai [BUG-001](tests/docs/bugs/BUG-001-galeri-foto-transparan.md), lalu diperbaiki dengan mengamati kembali foto yang muncul setelah filter berubah. Test regresi lulus pada kedua framework setelah perbaikan.

Jejaknya dapat ditinjau melalui [test dan laporan bug](https://github.com/SinchanGM24/Portofolio-Abdul-Wafa/commit/c188021) serta [commit perbaikan dan pengujian ulang](https://github.com/SinchanGM24/Portofolio-Abdul-Wafa/commit/d1f65c4).

### Dokumentasi QA

- [Test plan](tests/docs/test-plan.md) — tujuan, cakupan, lingkungan, dan kriteria hasil.
- [Test cases](tests/docs/test-cases.md) — 12 skenario awal; sebagian sudah diotomatisasi.
- [Laporan hasil](tests/docs/hasil-pengujian.md) — riwayat eksekusi, hasil, dan keterbatasannya.
- [Bug report BUG-001](tests/docs/bugs/BUG-001-galeri-foto-transparan.md) — langkah reproduksi dan uji ulang.
- [Riwayat perbaikan](tests/docs/riwayat-perbaikan.md) — kandidat regresi yang ditelusuri dari Git.

## Menjalankan proyek dan test

Gunakan Node.js **20.19 atau lebih baru**, npm, dan akses internet untuk instalasi awal. Dari direktori utama repositori:

```bash
npm ci
npx playwright install chromium
npm run test:playwright
```

Playwright akan memulai server lokal secara otomatis. Untuk Selenium, pastikan Chrome dan driver yang sesuai tersedia; Selenium Manager dapat mengunduh driver saat pertama kali dijalankan. Jalankan perintah berikut di **dua terminal**:

```bash
# Terminal 1: biarkan server berjalan
npm run dev

# Terminal 2: jalankan test Selenium
npm run test:selenium
```

Pilihan Microsoft Edge dan rincian troubleshooting tersedia di [panduan Selenium](tests/selenium/README.md); informasi tambahan Playwright tersedia di [panduannya](tests/playwright/README.md). Untuk memeriksa validasi konten dan build, jalankan `npm run build`.

## Batasan dan pekerjaan berikutnya

Test unduhan dan isi PDF, pemeriksaan visual yang lebih luas, dan verifikasi pada perangkat fisik belum tercakup dalam automation yang tercatat. Test galeri menggunakan data konten saat ini, sehingga perlu ditinjau jika kategori atau foto berubah. Rencana selanjutnya adalah memperluas cakupan tersebut dan menjalankan test secara otomatis di CI.

Deskripsi proyek dan pengalaman pengembangan website tersedia di [PORTFOLIO.md](PORTFOLIO.md).
