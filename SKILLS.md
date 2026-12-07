# SKILLS: Portofolio Syafiq Akmal Fauzan

Kemampuan dan alur kerja yang dipakai di proyek ini, kapan dipakai, dan hasil yang diharapkan.

## 1. Audit dan perencanaan

Dipakai di Fase 0.

- Baca semua dokumen, struktur repo, aset, dan `referensi/` sebelum mengubah apa pun.
- Simpan salinan dokumen yang akan diubah ke `/tmp/sebelum/`, lalu tampilkan perubahan dengan `diff -u`.
- Hasil: laporan risiko, daftar `[[TODO]]`, dan pertanyaan yang benar-benar menghambat.

## 2. Menerjemahkan referensi menjadi DESIGN.md

Dipakai di Fase 1, hanya bila `DESIGN.md` belum ada.

- Catat dari `referensi/`: warna, tipografi, kerapatan, bentuk komponen, dan gerak. Jangan menyalin teks, merek, atau aset dari referensi.
- Tulis token (warna bernama dengan nilai heksadesimal, font dan perannya, skala tipografi, jarak, radius, bayangan, durasi dan easing gerak), tata letak tiap section dalam satu sampai dua kalimat dengan sketsa ASCII, dan perilaku di ponsel.
- Hasil: `DESIGN.md` untuk saya setujui. Setelah disetujui, tidak diubah tanpa izin saya.

## 3. Skema dan data konten

Dipakai di Fase 2.

- Skema di `src/content.config.ts` sesuai ARCHITECTURE.md bagian 2, termasuk aturan `confidential` dan `alt` wajib.
- Pindahkan isi CONTENT.md ke `src/content/` apa adanya. `[[TODO]]` tetap ditulis sebagai `[[TODO]]`, bukan diisi tebakan.
- Hasil: build gagal dengan pesan jelas bila data salah.

## 4. Komponen dan halaman

Dipakai di Fase 2 dan 4.

- Bangun dari atas ke bawah: navigasi, hero, About dan Education, Experience, Projects, Skills, Awards, Certifications, Contact, Footer, lalu halaman detail proyek.
- Satu `ProjectCard` dan satu template detail untuk sembilan proyek.
- Semua nilai gaya dari `tokens.css`.
- Hasil: kerangka lengkap di lebar 360, 768, dan 1280 px.

## 5. Aksesibilitas dan responsif

Dipakai di Fase 2 sampai 4.

- Periksa dengan keyboard saja: semua tautan dan tombol bisa dijangkau dan fokusnya terlihat.
- Periksa kontras, termasuk teks di atas gambar.
- Teks alt menjelaskan isi gambar.
- Hasil: tidak ada temuan Lighthouse Accessibility dan tidak ada scroll horizontal di 360 px.

## 6. Performa dan gerak

Dipakai di Fase 4.

- Gambar dioptimalkan, berdimensi eksplisit, dan lazy di bawah layar pertama.
- Gerak hanya `transform` dan `opacity`, satu `IntersectionObserver`, dan mati saat `prefers-reduced-motion`.
- Ukur JavaScript beranda dan Lighthouse mobile sebelum dan sesudah menambah gerak.
- Hasil: anggaran di ARCHITECTURE-ESSENTIALS.md terpenuhi.

## 7. SEO dan berbagi tautan

Dipakai di Fase 4.

- `title` dan `description` unik per halaman, `canonical`, Open Graph, `sitemap.xml`, dan `robots.txt`.
- Hasil: tautan beranda dan proyek menampilkan pratinjau yang benar saat dibagikan di LinkedIn.

## 8. Menulis dan memeriksa konten

Dipakai di seluruh fase.

- Konten hanya dari CONTENT.md. Bila perlu berubah, ubah CONTENT.md dan `src/content/` bersama-sama, lalu beri tahu saya.
- Bahasa Inggris sederhana dan langsung, supaya setiap kalimat bisa saya jelaskan saat wawancara.
- Hasil: tidak ada klaim yang tidak bisa saya pertanggungjawabkan.

## 9. Pemeriksaan tautan dan rilis

Dipakai di Fase 3 dan 5.

- `npm run check` harus lolos.
- `scripts/check-links.mjs` untuk semua tautan keluar.
- Hasil: situs production tanpa placeholder dan tanpa tautan mati.
