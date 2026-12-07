# ARCHITECTURE-ESSENTIALS: Portofolio Syafiq Akmal Fauzan

Keputusan teknis yang tidak boleh dilanggar. Bila ada konflik dengan dokumen lain, berkas ini yang dipakai. Berkas ini hanya saya yang mengubah.

Prinsip utama: **fungsi dulu, performa kedua, polesan visual tanpa mengorbankan keduanya.**

## Keputusan kritis

1. **Situs statis.** Tanpa backend, server, basis data, atau formulir berbasis server. Semua halaman dihasilkan saat build.
2. **Stack: Astro + TypeScript, CSS biasa dengan custom properties, deploy di Vercel.** Alasannya: keluaran HTML statis tanpa JavaScript bawaan, komponen yang bisa dipakai ulang sehingga markup tidak berulang, content collections dengan skema yang memvalidasi data saat build, dan optimasi gambar bawaan. Tidak memakai React, Vue, atau pustaka UI lain kecuali ada interaksi yang benar-benar tidak bisa dibuat dengan CSS dan sedikit JavaScript, dan itu dilaporkan dulu. Di Fase 0 boleh diusulkan stack lain dengan alasan teknis, berlaku setelah saya setujui.
3. **Konten terpisah dari tampilan.** Semua teks, angka, tanggal, dan tautan ada di `src/content/`. Komponen tidak memuat teks konten yang ditulis tangan, kecuali label antarmuka yang tetap (judul section, label tombol).
4. **Satu bahasa: Inggris.** Dokumen proyek berbahasa Indonesia.
5. **Tidak ada sumber eksternal saat runtime.** Font, skrip, logo, dan gambar disajikan dari situs sendiri. Tanpa analytics, cookie, atau widget pihak ketiga.
6. **Desain hanya dari `DESIGN.md` dan `referensi/`.** Warna, tipografi, jarak, radius, dan gerak diambil dari token di `DESIGN.md`. Tampilan tidak dibangun sebelum `DESIGN.md` saya setujui. Setelah disetujui, hanya saya yang mengubahnya.
7. **Kerangka boleh tayang, pemeriksaan ketat dinyalakan sendiri.** Tanpa environment variable `STRICT_CONTENT=1`, build selalu jalan dan data yang belum ada tampil sebagai "Coming soon", baik di preview maupun production. Dengan `STRICT_CONTENT=1`, build gagal bila masih ada `[[TODO]]`, gambar yang dirujuk tidak ada, atau ada tombol tanpa tujuan. Pemeriksaan ini tidak lagi bergantung pada `VERCEL_ENV`.
8. **Klaim hanya dari `CONTENT.md`.** Tidak ada angka, peran, penghargaan, atau tanggal yang ditambahkan di luar berkas itu.
9. **Kontak hanya email, LinkedIn, dan GitHub.** Nomor telepon dan WhatsApp tidak pernah tampil, termasuk di metadata dan di `cv.pdf` versi situs.
10. **Tombol hanya ada bila tujuannya ada.** Download CV bila `cv.pdf` ada, GitHub bila repo ada, Live demo bila tautan live ada. Proyek bertanda `confidential` tidak boleh punya tautan apa pun.
11. **Sembilan proyek setara.** Satu komponen kartu dan satu template halaman detail untuk semua proyek. Tidak ada kartu unggulan. Urutan diatur dari field `order`.
12. **Aksesibilitas dasar wajib:** HTML semantik, satu `h1` per halaman, teks alt, kontras AA, fokus keyboard terlihat, dan `prefers-reduced-motion` dihormati.
13. **Anggaran performa:** Lighthouse mobile minimal 95 untuk Performance, Accessibility, Best Practices, dan SEO. LCP di bawah 2,5 detik, CLS di bawah 0,1, INP di bawah 200 ms. JavaScript awal di beranda maksimal 20 KB terkompresi. Tanpa scroll hijacking, smooth scroll buatan, parallax, atau animasi yang terus berjalan, kecuali hiasan 3D hero di bawah ini.
    - **Hiasan 3D hero (kepala robot):** modul 3D dimuat setelah halaman tampil sehingga tidak memblokir LCP, maksimal 200 KB terkompresi, dengan import Three.js seminimal mungkin. Render berhenti saat hero tidak terlihat atau tab tidak aktif. Di layar kecil, saat `prefers-reduced-motion`, atau bila WebGL tidak tersedia, tampil gambar statis hasil render robot yang sama.

## Kontrak yang harus stabil

- Skema koleksi konten di `src/content.config.ts`. Perubahan skema diikuti pembaruan semua berkas konten dan pemeriksaan.
- URL proyek: `/projects/<slug>/`. Slug tidak berubah setelah tayang.
- CV di `/cv.pdf`.

## Cara cadangan

- Gambar belum ada: preview menampilkan placeholder netral dengan rasio yang sama, sehingga tata letak tidak berubah saat gambar asli masuk.
- Demo mati: kosongkan `links.live`, tombolnya hilang otomatis.
- JavaScript gagal dimuat: seluruh isi tetap terbaca. Hanya menu ponsel dan animasi yang tidak aktif.
