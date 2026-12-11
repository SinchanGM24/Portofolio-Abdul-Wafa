# Pengujian portofolio

Dokumentasi ini membantu menjalankan pengujian secara bertahap:

1. Baca [rencana pengujian](docs/test-plan.md) untuk memahami cakupan.
2. Jalankan langkah di [daftar test case](docs/test-cases.md), lalu catat hasil yang benar-benar diamati.
3. Gunakan [riwayat perbaikan](docs/riwayat-perbaikan.md) untuk melihat hubungan kasus regresi dengan commit terdahulu.
4. Jika menemukan masalah, gunakan [template bug report](docs/bug-report-template.md).
5. Lihat [catatan hasil pengujian](docs/hasil-pengujian.md) untuk pemeriksaan yang sudah dilakukan.

Folder [`selenium/`](selenium/README.md) dan [`playwright/`](playwright/README.md) masing-masing berisi test otomatis dan panduan menjalankannya. Keduanya memeriksa TC-001–TC-004, TC-006, dan TC-007. Perbaikan [BUG-001](docs/bugs/BUG-001-galeri-foto-transparan.md) sudah lulus pengujian ulang.
