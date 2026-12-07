# AGENTS: aturan kerja AI di proyek ini

Dibaca di awal setiap sesi, bersama PRD.md, ARCHITECTURE.md, ARCHITECTURE-ESSENTIALS.md, SKILLS.md, CONTENT.md, PROGRESS.md, dan DESIGN.md bila sudah ada.

## Cara kerja

- Kerjakan satu fase dalam satu waktu sesuai PROGRESS.md. Fase berikutnya dimulai setelah saya memeriksa hasilnya.
- Urutan prioritas bila ada konflik: ARCHITECTURE-ESSENTIALS.md, lalu instruksi terbaru saya, lalu DESIGN.md untuk desain, lalu dokumen lain.
- Bila `DESIGN.md` atau `referensi/` belum ada saat dibutuhkan, catat sebagai `[[TODO]]` dan beri tahu saya. Jangan menebak desain.
- Sebelum mengubah dokumen, simpan salinannya ke `/tmp/sebelum/`, lalu laporkan perubahan dengan `diff -u`.
- Di akhir tiap sesi, perbarui PROGRESS.md: yang selesai, yang sedang dikerjakan, kendala, langkah berikutnya, dan keputusan penting.
- Bila ada ketidakjelasan yang mengubah arah, tanyakan. Jangan bertanya ulang tentang hal yang sudah tertulis di dokumen.

## Konvensi kode

- Astro dan TypeScript dalam mode ketat. Satu komponen untuk satu tanggung jawab.
- Nama komponen, fungsi, dan variabel dalam bahasa Inggris yang jelas.
- Komentar hanya untuk alasan keputusan yang tidak terlihat dari kode. Tanpa komentar tutorial, kode mati, atau `console.log`.
- CSS: semua nilai desain dari variabel di `tokens.css`. Tanpa `!important`. Tanpa framework CSS kecuali disetujui.
- JavaScript hanya untuk interaksi yang tidak bisa dibuat dengan CSS. Halaman tetap terbaca tanpa JavaScript.
- Setiap dependency baru disertai alasan dan ukurannya di laporan.

## Aturan konten

- Semua teks, angka, tanggal, peran, dan penghargaan hanya dari CONTENT.md. Jangan menambah atau membulatkan apa pun. Bila perlu informasi baru, tanyakan.
- Wording yang sudah dikunci tidak boleh dilunakkan atau dilebih-lebihkan. S-Box tidak boleh disebut lebih kuat dari AES. RansomwareIQ tidak boleh disebut akurasi 100%. SiagaGula dan PneumoVision tidak boleh disebut mendiagnosis.
- Setiap angka evaluasi disertai konteksnya (jumlah data uji atau dataset).
- Proyek OJK: tangkapan layar hanya dengan data yang sudah diubah, tanpa nama perusahaan atau angka asli. Dashboard Financial Highlight tanpa tautan apa pun. Aplikasi rekap laporan boleh menautkan repo publiknya (`laporan-otomatis`), yang sudah diperiksa bersih dari laporan asli, nama perusahaan, dan jalur internal. Setiap perubahan repo itu diperiksa ulang sebelum tautannya dipertahankan.
- Jangan menyalin teks, merek, atau gambar dari situs referensi.

## Aturan gambar

- Gambar konten hanya dari `src/assets/media/` yang saya isi. Jangan mengunduh foto dari internet.
- Logo teknologi boleh diambil sekali dari sumber berlisensi jelas (Simple Icons CC0 atau kit pers resmi), disimpan di `src/assets/logos/`, dan dicatat sumbernya di `src/assets/logos/SOURCES.md`.
- Setiap gambar punya teks alt yang menjelaskan isinya.
- Nama dan nomor kredensial pada sertifikat boleh tampil, tapi dokumen identitas tidak.
- Foto yang memuat orang lain hanya dipakai bila saya yang memilihnya. Jangan menebak identitas siapa pun di foto.

## Keamanan dan privasi

- Jangan menaruh kunci, token, atau `.env` di repositori. `.gitignore` memuat `.env`, `node_modules/`, dan `dist/` sejak commit pertama.
- Tanpa analytics, cookie, atau skrip pihak ketiga.
- Nomor telepon dan WhatsApp tidak boleh ada di situs, metadata, maupun `cv.pdf`.

## Syarat sebelum fase dinyatakan selesai

- `npm run build` dan `npm run check` lolos.
- Tampilan diperiksa di lebar 360, 768, dan 1280 px. Bila memungkinkan, ambil tangkapan layar dan laporkan kekurangannya.
- Mulai Fase 4: Lighthouse mobile memenuhi anggaran di ARCHITECTURE-ESSENTIALS.md.

## Git

- Commit kecil dengan pesan yang jelas dalam bahasa Inggris.
- Jangan menambahkan `Co-Authored-By` atau `Claude-Session` di commit mana pun.
- Jangan menjalankan `push --force` atau `git filter-repo` tanpa persetujuan saya.
- Sebelum push pertama, jalankan `git ls-files` dan laporkan file yang tidak seharusnya ada.
- Pengerjaan di branch `dev`. Merge ke `main` hanya atas persetujuan saya.

## Berhenti dan laporkan bila

- `DESIGN.md` belum disetujui tapi tugas membutuhkan tampilan.
- Konten yang dibutuhkan tidak ada di CONTENT.md.
- Dua klaim di CONTENT.md tampak tidak konsisten.
- Anggaran performa terlampaui dan penyebabnya tidak jelas.
