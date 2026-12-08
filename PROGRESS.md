# PROGRESS: Portofolio Syafiq Akmal Fauzan

Diperbarui di akhir setiap sesi. Sesi baru mulai dengan membaca berkas ini.

## Target

Situs tayang sebelum lamaran magang Januari 2027. Kerangka jadi lebih dulu, lalu tautan dan foto menyusul. Bila waktu mepet, Fase 4 yang dipangkas, bukan Fase 2 dan 3.

## Fase

| Fase | Isi | Status |
|---|---|---|
| 0 | Perencanaan dan audit: baca semua dokumen, perbarui PRD, CONTENT, dan ARCHITECTURE bila perlu, laporan dan diff. Tanpa kode. | selesai (7 Des 2026) |
| 1 | Desain: `DESIGN.md` dari `referensi/` (atau dari saya), lalu saya setujui. | DESIGN.md ditulis, menunggu penilaian dari tampilan |
| 2 | Kerangka: setup Astro, skema konten, semua section dan sembilan halaman proyek dengan konten nyata dan placeholder gambar, menu ponsel, tombol bersyarat, deploy preview di Vercel. | dibangun tanpa deploy, menunggu penilaian |
| 3 | Aset dan tautan: saya kirim foto, sertifikat, tangkapan layar, dan tautan. Placeholder diganti sampai `npm run check` lolos. | belum |
| 4 | Poles: gerak sesuai `DESIGN.md`, performa, aksesibilitas, SEO dan Open Graph. | belum |
| 5 | Audit akhir, cek tautan, Lighthouse, README, merge ke `main`, rilis production. | belum |

Satu fase selesai bila pemeriksaannya lolos dan hasilnya sudah saya lihat.

## Tugas saya

Sebelum Fase 1:
- Mengisi `referensi/` dengan tangkapan layar atau tautan referensi desain, dan satu kalimat tentang suasana yang saya inginkan.

Sebelum Fase 3:
- Gambar ke `src/assets/media/` sesuai struktur di ARCHITECTURE.md: tangkapan layar sembilan proyek (OJK dengan data yang sudah diubah), gambar sertifikat dan bukti penghargaan, foto kegiatan bila mau ditampilkan, dan foto profil bila desain memakainya. Ambil dari file asli, bukan dari PDF LinkedIn.
- Tautan: email pribadi, repo GitHub yang belum tercatat, dan credential URL sertifikat.
- Data volunteer, daftar sertifikat final, dan jawaban pertanyaan di bagian akhir CONTENT.md.

Sebelum Fase 5:
- `cv.pdf` versi situs, tanpa nomor telepon.
- Memastikan semua repo yang ditautkan publik, README-nya rapi, dan bersih dari `.env`.

## Selesai

- Repo EduRemap dipublikasikan di https://github.com/Artadipura/EduRemap (tanpa demo).

- Fase 0 (7 Des 2026): audit dokumen dan repo. PRD, ARCHITECTURE, dan CONTENT diperbarui (salinan di `/tmp/sebelum/`): format tanggal, cara skema menerima `[[TODO]]`, field `unit`/`location`/`description` di experience, `rank` opsional di awards, minimal dua gambar per proyek, URL situs untuk sitemap, serta `[[TODO]]` baru untuk penyelenggara lomba, konteks angka evaluasi, Java dan Pandas.

- Sesi 2 (7 Des 2026), rencana diubah menjadi "bangun semua sekarang":
  - `CONTENT (1).md` → `CONTENT.md`, `LINKS.md` → `referensi/LINKS.md`. git init, branch `dev`, `.gitignore`. Belum ada commit.
  - Dokumen diperbarui (salinan di `/tmp/sebelum/sesi2/`): ARCHITECTURE-ESSENTIALS poin 13 (aturan modul 3D), catatan risiko tangkapan layar OJK dihapus dari AGENTS dan PRD, Java dihapus, Pandas jadi `[[TODO]]` di stack proyek, foto profil di About.
  - DESIGN.md ditulis. Situs dibangun: Astro 7.4 + TypeScript strict, skema konten, beranda lengkap, 9 halaman proyek, 404, sitemap, robots.txt, `check-content.mjs`, `check-links.mjs`.
  - Robot hero dibuat dengan Three.js dari geometri di kode. Gambar statisnya (`src/assets/decor/robot-still.png`) dirender dari scene yang sama lewat mode capture khusus dev (`/?robot-capture`, tidak ikut build).
  - Ukuran: JS awal 1,3 KB gzip, modul 3D 133 KB gzip (110 KB brotli).

- Sesi 3 (7 Des 2026), atas penilaian saya:
  - Robot sempat dicoba dalam dua desain lain (antagonis bersudut, lalu robot tempur berlapis baja tebal), lalu dikembalikan ke robot pertama atas keputusan saya. Kode kedua desain itu disimpan di `/tmp/sebelum/sesi3/scene-antagonis.ts` dan `scene-heavy.ts`. Kemiripan dengan karakter film tidak dikejar karena hak cipta.
  - Robot akhir sesi 3 (diganti di sesi 4): kepala bersudut close-up dengan satu pita mata yang menyatu dan armor tebal. Mengambil ciri umum dari poster yang saya kirim, tanpa meniru bentuk karakternya. Kode robot pertama disimpan di `/tmp/sebelum/sesi3/scene-pertama.ts`.
  - Garis latar putih glossy yang tipis dan statis.
  - Intro "PORTFOLIO" sekitar 3 detik, sekali per sesi, bisa dilewati. PRD, ARCHITECTURE, dan DESIGN.md diperbarui (salinan di `/tmp/sebelum/sesi3/`).

- Sesi 4 (7 Des 2026): robot sempat diganti menjadi humanoid setengah badan (kepala krom oval, mata titik LED, torso rajut, lengan besar) berdasarkan tiga gambar referensi dari WhatsApp, lalu dibatalkan atas keputusan saya. Robot dikembalikan ke robot pertama (kepala oval hitam mengkilap, mata tiga garis, pod telinga, leher bersegmen) dari `/tmp/sebelum/sesi3/scene-pertama.ts`. `robot-still.png` dirender ulang, DESIGN.md §1 dan §3 kembali ke deskripsi robot pertama. Cadangan: versi humanoid di `/tmp/sebelum/sesi4/humanoid/`, versi kepala bersudut di `/tmp/sebelum/sesi4/bersudut/`.

- Sesi 5 (7 Des 2026), sinkronisasi konten dan tautan:
  - CONTENT.md versi terbaru tidak ditemukan, jadi atas keputusan saya dipakai CONTENT.md yang ada. 11 peran organisasi sudah ada di situ, tetapi tanpa periode per peran. Webinar Merdeka Siber dan pelatihan DPM KM memang tidak tercatat, jadi tidak ada yang dihapus.
  - Tautan dari `referensi/TAUTAN.md` dipasang: repo CreditIntelligence, SiagaGula, PneumoVision, S-Box, KRS Online, rekap OJK; email; berita BIESA (field baru `news` di experience); credential URL lima sertifikat Dicoding. Oracle dan Huawei tanpa credential URL.
  - Repo `laporan-otomatis` diperiksa: tanpa file laporan, nama perusahaan, atau jalur internal. `ojk-report-automation` menjadi `confidential: false` dengan tautan repo. Dashboard Financial Highlight tetap confidential. AGENTS, PRD, dan ARCHITECTURE diperbarui.
  - Coding Camp 3.0 dihapus dari Awards, tetap disebut di paragraf About.
  - Gambar dipasang dengan alt dan caption: foto profil, 12 gambar penghargaan (gambar pertama besar, sisanya baris thumbnail), lima sertifikat Dicoding yang dirender dari PDF lewat WinRT ke JPG. Tangkapan Zoom SENANDIKA tidak dipakai dan tidak di-commit karena memuat nama dan wajah peserta lain.
  - Experience di bawah 640 px: monogram sebaris dengan kepala entri, peran memakai lebar penuh kartu.
  - `.gitignore` menambah poster referensi, `referensi/*.jpg`, PDF sertifikat asli, dan tangkapan Zoom.
  - Salinan dokumen sebelum sesi ada di `/tmp/sebelum/sesi5/`.
  - Lanjutan: Courses & Certifications kini hanya tujuh sertifikat Dicoding (tanggal dan credential dari PDF dan TAUTAN.md). Oracle, Huawei, dan Fundamental Deep Learning disembunyikan sementara. Belajar Dasar AI memakai tanggal sertifikat (Agustus 2026).
  - Tangkapan layar halaman depan demo 1280×800 dipasang sebagai `1.png` untuk RansomwareIQ, CreditIntelligence, SiagaGula, PneumoVision, dan S-Box. CreditIntelligence diambil dengan reduced-motion karena animasi pembukanya tidak selesai di browser headless.
  - Experience: `src/content/experience.json` diganti dengan isi `referensi/experience.json` (file itu sendiri tidak ada di `referensi/`, isinya sudah tersalin ke `src/content/`). Field `links.news` disesuaikan menjadi `news` sesuai skema; teks, tanggal, dan urutan tidak diubah. CONTENT.md §4–6 disamakan. Data lama pun sebenarnya sudah tampil di build dan di Chrome; yang kurang adalah periode tiap peran dan deskripsi. Tanggal di Experience kini disingkat ("Dec 2025", "Feb 2025 – Dec 2025"), dan peran dalam satu organisasi diurutkan di komponen dari yang terbaru (bulan selesai, lalu bulan mulai).

- Sesi 6 (8 Desember 2026):
  - `referensi/TAUTAN.md` ditulis ulang sesuai daftar tautan terbaru. Semua tautan proyek dan kontak sudah cocok dengan konten. Repo `laporan-otomatis` belum berubah sejak diperiksa (HEAD `516ebb7`), jadi tautannya dipertahankan.
  - Courses & Certifications berisi sembilan entri sesuai urutan instruksi: Oracle (dengan "Valid until October 2027", field baru `valid_until`), HCIA-AI V3.5 Course dari Huawei Talent Online (ditulis sebagai sertifikat kursus), lalu tujuh Dicoding Indonesia. Gambar Oracle dan Huawei dirender dari PDF ke PNG; kedua PDF dihapus dari root.
  - Experience diganti dengan data terbaru: KlikKlikDadi kini punya dua bullet, I-SECRET Studi Banding diberi `Remote`, judul Connective Link mengikuti instruksi. Peran tampil sesuai urutan di berkas (pengurutan otomatis di komponen dihapus). Aturan "KlikKlikDadi tanpa bullet" dihapus dari ARCHITECTURE, PRD, dan `check-content`.
  - Foto peran Experience: field `media` per peran menunjuk ke folder di `src/assets/media/experience/`. Komponen `RoleMedia` menampilkan semua gambar di folder sebagai thumbnail 4:3 lebar 5rem yang membuka gambar besar lewat tautan biasa. Alt text dari `alt.json`; `check-content` memperingatkan gambar tanpa alt. Diuji dengan gambar sementara di 360 dan 1280 px, lalu gambar uji dihapus.
  - Folder media dibuat dengan `.gitkeep` (14 folder peran, 9 proyek, 4 penghargaan, profil) dan `src/assets/media/README.md` menjelaskan isi tiap folder. Folder penghargaan diganti ke nama slug (`pkm-gft-2026`, `dimas-ti-2026`, `alec-2026`, `senandika-2026`). Placeholder gambar proyek memakai `1.png` dan `2.png`.
  - Tangkapan demo diambil ulang di 1280×800. S-Box dipotret langsung dari bingkai aplikasinya (`/~/+/`) karena halaman pembungkus Streamlit berhenti di layar loading di browser otomatis.
  - `check-links`: 23 tautan, 8 ditandai gagal tapi bukan tautan rusak (Dicoding 403 untuk skrip, 200 dengan user-agent browser; Streamlit mengalihkan skrip ke login tapi terbuka di browser).
  - Salinan dokumen sebelum sesi ada di `/tmp/sebelum/sesi6/`.

- Sesi 7 (8 Desember 2026):
  - Skills: JavaScript ditambahkan ke Programming Languages; Design & Productivity berisi Adobe Photoshop (teks, tanpa logo berlisensi jelas) dan Figma. Logo JavaScript dan Figma dari Simple Icons v16.40.0, dicatat di `src/assets/logos/SOURCES.md`.
  - Logo organisasi di Experience dan Education (field `logo` baru di kedua skema, komponen `OrgLogo`): kotak 48 px, sudut 8 px, latar terang `--color-logo-bg`. OJK dipotong ke lambangnya dan UNNES dibersihkan dari bingkai abu-abu supaya terbaca di 48 px; aslinya di `/tmp/sebelum/sesi7/orgs/`. SMA Negeri 2 Kota Cirebon dan KlikKlikDadi memakai kotak inisial.
  - Thumbnail Experience dan Awards diperbesar: 200–240 px di desktop, dua kolom di ponsel, rasio 4:3. Thumbnail Awards pindah ke bawah kartu selebar kartu.
  - Nomor di depan judul section dihapus.
  - Foto Experience dari pemilik dipasang dengan `alt.json` (14 foto). Foto BIESA bersama siswa SD dan formulir penilaian magang OJK ditahan di `referensi/ditahan/` (diabaikan Git). Tangkapan EduRemap dan KRS Online dipasang sebagai `1.png`.

- Sesi 7, lanjutan:
  - Ukuran thumbnail Experience (5rem) dan Awards (3 kolom di kolom gambar) dikembalikan. Thumbnail peran dirender 80×60 px pada 1x/2x/3x, thumbnail Awards sampai 330 px untuk 3x. Klik di Experience, Awards, sertifikat, dan galeri proyek kini membuka berkas asli beresolusi penuh, bukan versi WebP 1600 px.
  - Logo organisasi dibuat ulang dari file asli (hanya margin putih dan bingkai dipangkas, tanpa padding tertanam, JPEG kualitas 95 tanpa chroma subsampling) dan dirender PNG 40 px pada 1x/2x/3x. Kotak logo diubah dari grid menjadi block bertinggi tetap supaya `object-fit: contain` dengan padding seragam memuat seluruh logo; sebelumnya bagian bawah logo UNNES dan RIPTEK terpotong.
  - Logo kecil: I-SECRET dan RIPTEK aslinya 200×200 px; setelah margin dipangkas isinya 126×132 dan 177×200 px.
  - Foto presentasi SENANDIKA: `acara.jpg` dikonfirmasi pemilik sebagai fotonya, diganti nama menjadi `senandika-presentation.jpg`, dikeluarkan dari `.gitignore`, dan tampil sebelum sertifikat. Foto memuat wajah dan nama peserta lain; dipakai karena dipilih pemilik.

- Sesi 8 (8 Desember 2026): mode ketat `check-content` kini dipicu `STRICT_CONTENT=1`, bukan `VERCEL_ENV=production`. Tanpa variabel itu build selalu jalan dan "Coming soon" tetap tampil, termasuk di production Vercel. ARCHITECTURE-ESSENTIALS.md dan ARCHITECTURE.md diperbarui.

- Sesi 9 (8 Desember 2026): repo `laporan-otomatis` dijadikan private, jadi kedua proyek OJK kini `confidential: true` tanpa tautan (juga di CONTENT.md dan referensi/TAUTAN.md). Badge "Confidential" (ikon gembok SVG inline, `role="note"`, `aria-label="Confidential"`) dipisah ke `ConfidentialBadge.astro`; halaman detail proyek confidential memuat catatan magang OJK di bawah judul. Deskripsi I-SECRET Networking diganti. Logo SMA Negeri 2 Kota Cirebon (`orgs/sman2-cirebon.png`, 1308×1600 px) dipasang. Periode RansomwareIQ, PneumoVision, CreditIntelligence diisi. Awards: jumlah peserta dihapus, judul DIMAS-TI diganti, ALEC memakai field baru `honors` (daftar chip). Badge EduRemap ditulis eksplisit "DIMAS-TI AMLI 2026" agar tidak meluap di 360 px. Perbaikan tata letak: item grid proyek diberi `min-width: 0` karena kartu meluap sekitar 40 px di layar 360 px.

- Sesi 10 (8 Desember 2026): penyelenggara keempat penghargaan diisi; chip ALEC tanpa "3rd Place (Bronze Medal)"; nilai SMA berlabel "Average grade" (tipe baru `average_grade`). Proyek OJK diberi nama final; selama belum ada tangkapan layar, kartu dan halaman detail memakai `ConfidentialCover.astro` (logo OJK, gembok SVG inline, "Confidential", rasio 16:10). Angka dari repo publik: CreditIntelligence (Brier CV latih 0.12152 → 0.09217 pada 25,927 baris, Brier uji 0.0901 pada 6,482 baris, Credit Risk Dataset dari Kaggle), PneumoVision (ROC-AUC 0.967, sensitivity 98%, specificity 78% pada 624 citra uji), EduRemap (uji 634 komentar tahap 1, 72 komentar tahap 2), S-Box (9 citra uji). Pandas ditambahkan ke CreditIntelligence, EduRemap, SiagaGula. Aturan baru: data yang belum ada disembunyikan, bukan "Coming soon" (kecuali penyelenggara, periode, gambar utama). Gambar kedua yang belum ada dihapus dari JSON; `check-content` kini mensyaratkan gambar utama untuk proyek non-confidential, bukan dua gambar. Mode ketat lolos: 0 TODO, 0 masalah. AGENTS.md: kedua proyek OJK confidential tanpa tautan.

- Sesi 11 (8 Desember 2026): CreditIntelligence "28,000+ records" menjadi "32,000+ records" (sesuai 32,409 baris bersih di repo). `dev` di-merge ke `main` setelah build dengan `STRICT_CONTENT=1` lolos.

- Sesi 12 (8 Desember 2026): `main` dibuat dari `dev` dan memicu deploy production. Domain production https://syafiqakmal-portofolio.vercel.app ditulis di `astro.config.mjs` untuk canonical, sitemap, dan Open Graph.

## Sedang dikerjakan

- Menunggu foto LARUT for Maba, Konsumsi Orientasi, dan KlikKlikDadi; tangkapan layar dua proyek OJK (data diubah) dan `2.png` tiap proyek.
- Branch `dev` sudah di-push ke https://github.com/Artadipura/portofolio (8 Desember 2026). Berikutnya: import repo di Vercel untuk preview.
- Preview Vercel dari branch `dev`.

## Bug dan kendala

- `npm run check` lolos dalam mode biasa: 67 nilai `[[TODO]]` dan 32 masalah (sebagian besar gambar belum ada). Mode ketat (`--strict` atau `STRICT_CONTENT=1`) masih gagal, dan memang seharusnya begitu.
- Tangkapan layar halaman penuh di headless Edge rusak di atas tinggi sekitar 8.000 px (batas tekstur SwiftShader). Ini masalah alat, bukan halaman.
- Lighthouse belum dijalankan (baru wajib mulai Fase 4).

## Langkah berikutnya

1. Saya menilai tampilan di http://localhost:4321.
2. Revisi desain atau robot sesuai penilaian, lalu commit pertama di `dev`.
3. Fase 3: aset dan tautan.

## Keputusan penting

- Situs berbahasa Inggris, konsisten dengan LinkedIn.
- Stack: Astro + TypeScript + CSS biasa, deploy di Vercel, tanpa backend. Alasannya di ARCHITECTURE-ESSENTIALS.md.
- Beranda satu halaman ditambah halaman detail untuk tiap proyek.
- Sembilan proyek tampil setara, termasuk dua proyek OJK sebagai proyek `confidential` tanpa tautan. Tidak ada kartu unggulan. Urutan diatur lewat field `order`.
- Experience dibagi Work, Organization, dan Volunteer. Education menjadi subbagian About.
- Awards & Achievements terpisah dari Courses & Certifications.
- Kontak hanya email, LinkedIn, dan GitHub. Tanpa telepon dan WhatsApp.
- Kerangka boleh tayang sebagai preview dengan placeholder. Production hanya setelah pemeriksaan konten lolos.
- EduRemap hanya tautan GitHub, tanpa demo.
- Ayat untuk Hati dan proyek layanan pelanggan ditambahkan nanti sebagai berkas proyek baru.
- Domain production: https://syafiqakmal-portofolio.vercel.app (subdomain Vercel, ditulis tetap di `astro.config.mjs`). Domain kustom opsional.
- Hiasan hero: kepala robot Three.js dari kode, dimuat setelah load, maksimal 200 KB terkompresi, gambar statis di layar < 768 px, saat reduced-motion, atau tanpa WebGL.
- Font: Geist dan Geist Mono (OFL) lewat Fontsource. Logo: Simple Icons v16.40.0 (CC0).
- Foto profil tampil di About.
