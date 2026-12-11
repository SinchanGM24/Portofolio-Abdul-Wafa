# Riwayat perbaikan dan kandidat pengujian regresi

Dokumen ini disusun dari riwayat Git yang tersedia hingga commit `688a293` pada branch `QA-Test`. Ini adalah rekonstruksi untuk membantu pekerjaan QA, bukan laporan pengujian yang dibuat ketika masalah terjadi. Jika suatu area diubah beberapa kali, catatan mengacu pada commit relevan terakhir yang ditemukan; perubahan sebelumnya tidak dihitung sebagai bug terpisah.

**Status seluruh item: perubahan tercatat di Git, belum diuji ulang dalam penyusunan laporan ini.** Browser, perangkat, langkah asli, bukti visual, tingkat keparahan, dan hasil pengujian terdahulu tidak diketahui kecuali disebutkan. Langkah di bawah merupakan usulan untuk verifikasi sekarang, bukan rekaman langkah saat bug ditemukan.

## Kandidat laporan bug historis

### HIST-001 — Konten halaman tidak selalu muncul setelah dimuat

- **Area:** efek munculnya konten Professional dan Adventure.
- **Dasar:** commit [`55ea441`](https://github.com/SinchanGM24/Portofolio-Abdul-Wafa/commit/55ea441) menyebut perbaikan kemunculan konten; perubahan kode menunggu data siap sebelum mengamati elemen dan menambahkan fallback jika `IntersectionObserver` tidak tersedia.
- **Perilaku yang diharapkan:** setelah data selesai dimuat, konten yang dikunjungi terlihat saat pengguna menggulir halaman.
- **Usulan regresi:** buka kedua halaman, tunggu pemuatan selesai, gulir ke beberapa bagian dan periksa kontennya. Lakukan pemeriksaan fallback pada browser atau lingkungan uji yang tidak menyediakan `IntersectionObserver`.
- **Hasil sebelumnya:** tidak terdokumentasi; perbedaan perilaku disimpulkan dari commit dan perubahan kode.

### HIST-002 — Menu mobile perlu ditutup saat halaman berganti

- **Area:** menu navigasi pada layar kecil.
- **Dasar:** [`55ea441`](https://github.com/SinchanGM24/Portofolio-Abdul-Wafa/commit/55ea441) menambahkan penutupan menu ketika rute berubah.
- **Perilaku yang diharapkan:** setelah pengguna memilih halaman lain lewat menu mobile, halaman yang dipilih tampil dan menu tertutup.
- **Usulan regresi:** gunakan ukuran layar mobile, buka menu, pilih Adventure, lalu ulangi untuk kembali ke Professional; pastikan menu tertutup setelah setiap perpindahan.
- **Hasil sebelumnya:** tidak terdokumentasi; perilaku sebelum perbaikan disimpulkan dari perubahan kode.

### HIST-003 — Posisi label cerita dan kompas Adventure

- **Area:** tampilan bagian cerita Adventure.
- **Dasar:** [`9784da3`](https://github.com/SinchanGM24/Portofolio-Abdul-Wafa/commit/9784da3) adalah perbaikan terakhir yang ditemukan untuk posisi label cerita dan kompas desktop, setelah beberapa perubahan pada area yang sama.
- **Perilaku yang diharapkan:** label cerita dan kompas tertata dengan baik pada tampilan desktop maupun mobile.
- **Usulan regresi:** buka bagian Cerita di kedua ukuran layar; periksa posisi, keterbacaan, dan kemungkinan tumpang tindih. Bandingkan dengan desain acuan jika tersedia.
- **Hasil sebelumnya:** tidak terdokumentasi; rincian visual yang salah tidak dapat dipastikan hanya dari commit.

### HIST-004 — Periode dan rincian pengalaman profesional

- **Area:** konten Professional.
- **Dasar:** [`e144b2d`](https://github.com/SinchanGM24/Portofolio-Abdul-Wafa/commit/e144b2d) mengubah periode Sistem Manajemen Distribusi dari `Nov 2025 - Sekarang` menjadi `Nov 2025 - Sep 2026`, serta memperbarui periode dan rincian pelatihan BRIDA.
- **Perilaku yang diharapkan:** periode dan deskripsi yang ditampilkan sesuai data yang telah disetujui pemilik portofolio.
- **Usulan regresi:** periksa informasi pada halaman Professional dan bandingkan dengan `public/content/professional.json` serta sumber yang disetujui pemilik.
- **Hasil sebelumnya:** perubahan nilai tersedia pada diff; kebenaran faktual di luar repositori belum diverifikasi.

### HIST-005 — Rincian kegiatan HMIF

- **Area:** konten pengalaman organisasi.
- **Dasar:** [`d4efdf3`](https://github.com/SinchanGM24/Portofolio-Abdul-Wafa/commit/d4efdf3) memperbarui deskripsi dan rincian kegiatan Divisi Pemberdayaan Anggota HMIF.
- **Perilaku yang diharapkan:** kegiatan organisasi yang tampil sesuai informasi yang disetujui pemilik.
- **Usulan regresi:** buka bagian pengalaman, temukan entri HMIF dan cocokkan rincian yang ditampilkan dengan sumber yang disetujui pemilik.
- **Hasil sebelumnya:** tersedia dalam diff commit; alasan dan kebenaran faktual tidak didokumentasikan lebih lanjut.

## Perubahan fitur dan refactor yang perlu diuji

Perubahan berikut berguna sebagai dasar regresi, tetapi riwayat yang diperiksa tidak cukup untuk menyatakan bahwa masing-masing merupakan bug.

| Area | Perubahan relevan terakhir yang ditemukan | Usulan pengujian |
| --- | --- | --- |
| Unduh CV dan portofolio | [`52186bf`](https://github.com/SinchanGM24/Portofolio-Abdul-Wafa/commit/52186bf) mengubah pilihan isi dokumen; profil dan kontak selalu disertakan, serta keahlian dan bahasa selalu disertakan pada CV. | Uji unduh lengkap dan pilihan khusus; periksa dokumen PDF dan isinya. |
| Diagram portofolio | [`1ab4f2d`](https://github.com/SinchanGM24/Portofolio-Abdul-Wafa/commit/1ab4f2d) memperbarui diagram agar mendukung galeri. | Unduh portofolio dan periksa gambar serta diagram untuk proyek yang memiliki galeri. |
| Foto pada CV | [`2b63da9`](https://github.com/SinchanGM24/Portofolio-Abdul-Wafa/commit/2b63da9) menambahkan foto dan menyesuaikan lebar teks header CV. | Unduh CV dan periksa foto, teks, serta tata letak header. |
| Efek Professional pada perangkat sentuh | [`d131ca1`](https://github.com/SinchanGM24/Portofolio-Abdul-Wafa/commit/d131ca1) menambahkan gaya untuk perangkat tanpa hover atau dengan pointer kasar. | Periksa keterbacaan konten pada perangkat sentuh dan bandingkan dengan desktop. |

## Cara memakai laporan ini

1. Pilih satu item dan jalankan usulan regresinya pada versi terbaru.
2. Catat tanggal, commit yang diuji, sistem operasi, browser, ukuran layar, hasil aktual, dan bukti bila tersedia.
3. Jika perilaku tidak sesuai, buat bug report baru yang berisi langkah reproduksi yang benar-benar dilakukan dan hasil aktual. Hubungkan dengan ID historis terkait.
4. Setelah perbaikan baru tersedia, uji kembali dan catat hasilnya. Jangan menganggap commit lama sebagai bukti bahwa kondisi saat ini sudah lulus.
