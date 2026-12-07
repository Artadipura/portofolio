# PRD: Portofolio Syafiq Akmal Fauzan

## 1. Ringkasan

Website portofolio pribadi untuk melamar magang AI Engineer mulai Januari 2027. Satu halaman beranda yang bisa di-scroll berisi perkenalan, pendidikan, pengalaman, proyek, keahlian, penghargaan, sertifikasi, dan kontak. Tiap proyek punya halaman detail sendiri. Isi situs berbahasa Inggris, sama dengan LinkedIn.

Prinsip pengembangan: **fungsi dulu, performa kedua, polesan visual tanpa mengorbankan keduanya.** Situs yang sederhana tapi cepat lebih baik daripada situs penuh animasi yang berat.

## 2. Tujuan

1. Pengunjung cepat memahami siapa saya, bidang yang saya tekuni, pendidikan dan pengalaman saya, proyek yang pernah saya buat, teknologi yang saya pakai, prestasi dan pelatihan saya, dan cara menghubungi saya.
2. Setiap proyek punya bukti yang bisa diperiksa: demo, kode di GitHub, atau tangkapan layar.
3. Setiap klaim sama dengan CV dan LinkedIn, tanpa dilebih-lebihkan.
4. Halaman ringan saat dibuka dan di-scroll, termasuk di ponsel dan laptop kelas menengah.
5. Menambah proyek, sertifikat, atau penghargaan cukup dengan menambah data, tanpa menyentuh komponen.
6. Kerangka situs bisa jadi lebih dulu. Tautan dan foto menyusul tanpa mengubah tata letak.

## 3. Bukan tujuan

- Tidak ada blog, testimoni, layanan, harga, FAQ, statistik buatan, akun, formulir kontak berbasis server, atau basis data.
- Tidak ada analytics pihak ketiga dan cookie.
- Tidak menampilkan nomor telepon atau WhatsApp.
- Tidak dua bahasa.
- Tidak membuat desain baru di luar `DESIGN.md` dan `referensi/`.

Section tambahan hanya boleh diusulkan, bukan langsung dibuat.

## 4. Pengunjung

Recruiter, hiring manager, engineer di perusahaan yang saya lamar (contohnya Botika, ITSEC Asia, BRIN), developer lain, dan calon rekan kolaborasi. Mereka membuka tautan dari CV atau LinkedIn, sering dari ponsel, dan memutuskan dalam beberapa menit.

## 5. Struktur dan kebutuhan per section

1. **Header / Navigation.** Tautan ke Home, About, Experience, Projects, Skills, Awards, Certifications, dan Contact. Tautan menuju section yang benar. Di ponsel berupa menu yang bisa dibuka dan ditutup, dan bisa dipakai dengan keyboard.
2. **Hero.** Nama lengkap, professional title, pengenalan singkat tentang bidang dan fokus saya, tombol ke Projects, dan tombol Download CV bila `cv.pdf` ada. Teks singkat, faktual, tanpa klaim yang tidak terbukti.
3. **About Me.** Foto profil, ringkasan latar belakang, bidang, minat, fokus keahlian, dan cara saya membangun solusi. Tanpa biografi panjang atau informasi pribadi yang tidak relevan. Selama foto belum ada, tampil placeholder "Coming soon".
   - **Education** (subbagian About): Universitas Negeri Semarang (Teknik Informatika, periode, IPK) dan SMA Negeri 2 Kota Cirebon (IPA, periode, nilai akhir). Istilah IPK atau GPA hanya untuk perguruan tinggi.
4. **Experience**, dibagi tiga kategori yang terpisah dan tidak saling duplikat:
   - **Work Experience:** OJK dengan 2 sampai 3 baris pendek (aplikasi rekap otomatis, dashboard Financial Highlight, indikator pengawasan). KlikKlikDadi dengan 2 baris pendek tentang pekerjaan edit foto. Setiap peran bisa menampilkan foto kegiatan sebagai thumbnail kecil.
   - **Organization Experience:** organisasi, posisi, periode, dan kontribusi bila ada.
   - **Volunteer Experience:** kegiatan, penyelenggara, peran, periode, dan deskripsi singkat.
5. **Projects.** Sembilan proyek dengan kedudukan setara: RansomwareIQ, CreditIntelligence, EduRemap, SiagaGula, PneumoVision, S-Box, KRS Online, dan dua proyek OJK. Satu komponen kartu dan satu template detail untuk semua. Tiap proyek memuat nama, ringkasan, masalah, peran dan kontribusi, teknologi, periode, minimal dua tangkapan layar, serta tombol GitHub dan Live demo bila ada. Proyek tidak disembunyikan karena tidak punya demo atau repo.
6. **Skills & Technologies.** Dikelompokkan per kategori, dengan logo SVG lokal bila tersedia. Tanpa bar persentase atau rating. Hanya teknologi yang benar-benar saya pakai di proyek atau pekerjaan.
7. **Awards & Achievements.** Prestasi lomba dan penghargaan: nama penghargaan, kegiatan, penyelenggara, peringkat bila ada, tahun, dan gambar bukti. Sertifikat juara atau finalis masuk ke sini.
8. **Courses & Certifications.** Kursus, pelatihan, dan sertifikasi: nama, penerbit, tanggal, topik, gambar sertifikat, dan credential URL bila ada. Sertifikat lomba tidak masuk ke sini, dan satu sertifikat tidak tampil dua kali.
9. **Let's Connect.** Email, LinkedIn, dan GitHub. Tidak ada kanal lain.
10. **Footer.** Nama, copyright, dan tautan profesional bila sesuai. Tidak mengulang isi halaman.

## 6. Kebutuhan fungsional

- F1. Konten dari data terstruktur. Satu entri baru langsung tampil tanpa mengubah komponen.
- F2. Tombol Download CV tampil hanya bila `cv.pdf` ada.
- F3. Tombol GitHub dan Live demo tampil hanya bila URL-nya ada. EduRemap hanya punya GitHub. Rekap laporan OJK hanya punya GitHub. Dashboard Financial Highlight tidak punya tautan apa pun.
- F4. Halaman detail tiap proyek di `/projects/<slug>/` dengan tautan ke proyek sebelum dan sesudahnya.
- F5. Gambar penghargaan dan sertifikat dalam grid ringkas. Klik membuka gambar besar lewat tautan biasa, tanpa lightbox.
- F6. Tautan keluar terbuka di tab baru dengan `rel="noopener"`.
- F7. Halaman 404 dengan tautan kembali ke beranda.
- F8. Metadata berbagi per halaman (judul, deskripsi, Open Graph), `sitemap.xml`, dan `robots.txt`.
- F9. Preview boleh berisi placeholder. Production tidak boleh memuat `[[TODO]]`, gambar hilang, atau tombol tanpa tujuan.

## 7. Kebutuhan non-fungsional

- **Performa:** Lighthouse mobile minimal 95 di empat kategori, LCP di bawah 2,5 detik, CLS di bawah 0,1, INP di bawah 200 ms, JavaScript beranda maksimal 20 KB terkompresi. Rinciannya di ARCHITECTURE-ESSENTIALS.md.
- **Responsif:** nyaman dari lebar 360 px sampai layar desktop, tanpa scroll horizontal.
- **Aksesibilitas:** HTML semantik, satu `h1` per halaman, teks alt, kontras AA, fokus keyboard terlihat, dan isi tetap terbaca tanpa JavaScript.
- **Gerak:** modern dan halus tapi tidak berlebihan, mengikuti `DESIGN.md`. Tanpa parallax berat, scroll hijacking, animasi berulang tanpa fungsi, atau animasi yang menghalangi interaksi. Pengecualian atas permintaan saya: intro "PORTFOLIO" sekitar 3 detik, hanya sekali per sesi, bisa dilewati dengan klik atau tombol, dan dimatikan saat `prefers-reduced-motion`. `prefers-reduced-motion` dihormati.
- **Privasi:** tanpa analytics, cookie, nomor telepon, WhatsApp, atau data internal OJK.

## 8. Isi dan desain

Seluruh teks ada di `CONTENT.md`. Bagian yang belum pasti ditandai `[[TODO: ...]]`.

Tampilan mengikuti `DESIGN.md` dan `referensi/`. Dokumen ini tidak menetapkan warna, tipografi, tata letak, ukuran kartu, atau jenis animasi.

## 9. Risiko

| Risiko | Penanganan |
|---|---|
| Klaim berlebih pada angka atau peringkat | Semua angka dan peringkat hanya dari CONTENT.md, dengan wording yang sudah dikunci |
| Nomor telepon bocor lewat `cv.pdf` | CV versi situs dibuat tanpa nomor telepon |
| Placeholder ikut tayang di production | Build production gagal bila pemeriksaan konten belum lolos |
| Tautan demo mati saat dibuka recruiter | Cek tautan manual sebelum mengirim lamaran, dan buka aplikasi Streamlit sehari sebelumnya |
| Animasi membuat situs berat | Anggaran performa di ARCHITECTURE-ESSENTIALS.md dan pengujian Lighthouse tiap fase |
| Hiasan 3D membuat situs berat | Modul Three.js dimuat setelah halaman tampil, maksimal 200 KB terkompresi, render berhenti di luar layar, dan gambar statis di ponsel atau saat `prefers-reduced-motion` (ARCHITECTURE-ESSENTIALS.md poin 13) |
| Email kampus nonaktif setelah lulus | Email pribadi di situs |
