# Daftar test case awal

Semua kasus di bawah **belum diuji**, kecuali hasilnya dicatat secara terpisah di [hasil-pengujian.md](hasil-pengujian.md). Jalankan situs lokal sesuai [rencana pengujian](test-plan.md). Pastikan data konten selesai dimuat sebelum memulai interaksi.

| ID | Prioritas | Kondisi dan langkah | Hasil yang diharapkan | Referensi |
| --- | --- | --- | --- | --- |
| TC-001 | Tinggi | Buka alamat lokal tanpa hash. | Halaman Professional dan konten profil tampil. | Pemuatan awal |
| TC-002 | Tinggi | Pada desktop, pilih Adventure lalu Professional. | Halaman yang dipilih tampil; URL berakhir dengan `#/adventure` lalu `#/professional`. | Navigasi |
| TC-003 | Tinggi | Dengan lebar mobile, buka menu, pilih Adventure, buka lagi dan pilih Professional. | Halaman berganti dan menu tertutup setelah setiap pilihan. | HIST-002 |
| TC-004 | Tinggi | Buka Professional, tunggu konten siap, lalu gulir ke Project dan Pengalaman; ulangi pada bagian Cerita dan Galeri di Adventure. | Konten pada bagian yang dikunjungi terlihat. | HIST-001 |
| TC-005 | Sedang | Di Adventure, lihat bagian Cerita pada desktop dan mobile. | Label dan kompas terlihat, terbaca, dan tidak saling menutupi. | HIST-003 |
| TC-006 | Tinggi | Di galeri Adventure, pilih kategori yang tersedia, lalu pilih Semua. | Tombol kategori terpilih ditandai dan galeri mengikuti kategori; Semua mengembalikan seluruh foto yang diterbitkan. | Galeri |
| TC-007 | Tinggi | Buka satu foto di galeri lalu tutup menggunakan tombol Tutup. | Foto yang dipilih muncul dalam tampilan besar dan tampilan tertutup saat tombol dipilih. | Galeri |
| TC-008 | Tinggi | Pada Professional, pilih Unduh CV lalu Unduh lengkap; buka file yang dihasilkan. | File PDF terunduh dan dapat dibuka; profil serta kontak tampil. | Unduhan CV |
| TC-009 | Tinggi | Pilih Unduh CV, Sesuaikan isi, pilih satu materi dan unduh; buka PDF. | PDF dapat dibuka; profil, kontak, keahlian, bahasa, dan materi yang dipilih tersedia. | Perubahan `52186bf` |
| TC-010 | Sedang | Pilih Unduh Portofolio lalu Unduh lengkap; buka PDF dan periksa proyek dengan galeri. | PDF dapat dibuka dan dokumentasi proyek yang tersedia tampil. | Perubahan `1ab4f2d` |
| TC-011 | Sedang | Pada Professional, periksa periode Sistem Manajemen Distribusi dan pelatihan BRIDA terhadap data konten dan sumber yang disetujui pemilik. | Nilai di halaman sesuai sumber yang disetujui. | HIST-004 |
| TC-012 | Sedang | Pada Professional, periksa rincian kegiatan HMIF terhadap data konten dan sumber yang disetujui pemilik. | Rincian di halaman sesuai sumber yang disetujui. | HIST-005 |

Untuk setiap pelaksanaan catat: ID, tanggal, commit aplikasi, browser dan versi, sistem operasi, ukuran layar, hasil aktual, status, serta tautan bukti atau ID bug bila ada. Jangan memberi status Pass hanya karena kode tampak benar.
