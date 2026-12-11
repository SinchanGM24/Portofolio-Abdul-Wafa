# Studi kasus QA — Website portofolio Abdul Wafa'

Studi kasus ini menunjukkan pengujian terhadap website React/Vite dalam repositori yang sama. Fokus awalnya adalah memastikan pengunjung dapat membuka konten, berpindah halaman, menggunakan menu mobile, serta melihat dan memfilter foto galeri.

## Alur pekerjaan

1. Mengidentifikasi perilaku utama dan menyusun [test plan](docs/test-plan.md) serta [12 test case awal](docs/test-cases.md).
2. Menulis pengujian browser dengan Playwright dan Selenium WebDriver menggunakan JavaScript.
3. Menjalankan test, mencatat lingkungan dan hasil di [laporan pengujian](docs/hasil-pengujian.md), serta membuat [bug report](docs/bugs/BUG-001-galeri-foto-transparan.md) ketika hasil tidak sesuai.
4. Menguji ulang perbaikan dan mempertahankan test regresi agar perilaku yang sama dapat diperiksa lagi.

## Cakupan automation

| ID | Skenario | Playwright | Selenium |
| --- | --- | --- | --- |
| TC-001 | Pemuatan profil Professional | Ya | Ya |
| TC-002 | Pergantian Professional dan Adventure di desktop | Ya | Ya |
| TC-003 | Pergantian halaman melalui menu mobile | Ya | Ya |
| TC-004 | Kemunculan konten saat digulir | Ya | Ya |
| TC-006 | Filter galeri dan kembalikan semua foto | Ya | Ya |
| TC-007 | Membuka dan menutup foto galeri | Ya | Ya |
| Tambahan | Galeri tanpa `IntersectionObserver` | Ya | Belum |

Kolom di atas menunjukkan **skenario yang telah ditulis**, bukan hasil setiap eksekusi. Skenario TC-005 dan TC-008–TC-012 belum diotomatisasi dalam cakupan saat ini; periksa [laporan pengujian](docs/hasil-pengujian.md) untuk status dan hasil yang benar-benar tercatat.

## Temuan utama: BUG-001

**Masalah:** setelah memilih kategori Bukit dan kembali ke Semua, sebagian foto galeri ada di halaman tetapi tetap transparan.

**Dampak:** pengunjung tidak dapat melihat sebagian foto yang seharusnya tersedia. Dalam test Playwright, foto yang diperiksa memiliki opacity `0`; test Selenium juga tidak dapat melihat salah satu foto dalam batas waktu.

**Perbaikan dan uji ulang:** pengamatan animasi galeri diperbarui saat filter berubah. TC-006 kemudian lulus di kedua framework; Playwright juga memeriksa kondisi tanpa `IntersectionObserver`. Lihat [laporan lengkap BUG-001](docs/bugs/BUG-001-galeri-foto-transparan.md) dan [hasil uji ulang](docs/hasil-pengujian.md).

## Struktur dan cara menjalankan

```text
tests/
├── docs/             # Rencana, test case, hasil, dan bug report
├── playwright/       # Test Playwright dan panduan
└── selenium/         # Test Selenium + Mocha dan panduan
```

Mulai dari [README utama](../README.md#menjalankan-proyek-dan-test), atau langsung buka [panduan Playwright](playwright/README.md) dan [panduan Selenium](selenium/README.md). [Template bug report](docs/bug-report-template.md) tersedia untuk temuan berikutnya.

Test menggunakan browser desktop headless. Ukuran mobile disimulasikan, dan test galeri bergantung pada konten saat ini. Pengujian pada ponsel fisik, validasi isi PDF, serta pengujian keamanan dan performa menyeluruh belum dicakup oleh rangkaian automation ini.
