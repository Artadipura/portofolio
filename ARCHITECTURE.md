# ARCHITECTURE: Portofolio Syafiq Akmal Fauzan

## 1. Struktur repositori

```
portfolio/
├── src/
│   ├── content/
│   │   ├── site.json             # identitas, hero, about, kontak, footer, SEO
│   │   ├── education.json
│   │   ├── experience.json       # kategori work, organization, volunteer
│   │   ├── awards.json
│   │   ├── certifications.json
│   │   ├── skills.json
│   │   └── projects/<slug>.json  # satu berkas per proyek
│   ├── content.config.ts         # skema semua koleksi
│   ├── assets/
│   │   ├── media/projects/<slug>/
│   │   ├── media/awards/<slug>/
│   │   ├── media/certifications/
│   │   ├── media/experience/<slug>/
│   │   ├── media/profile/        # foto profil di About
│   │   ├── decor/                # gambar statis robot hero, hasil render kode sendiri
│   │   └── logos/                # SVG logo teknologi; orgs/ berisi logo organisasi
│   ├── components/
│   ├── layouts/
│   ├── pages/
│   │   ├── index.astro
│   │   ├── projects/[slug].astro
│   │   └── 404.astro
│   ├── styles/
│   │   ├── tokens.css            # token dari DESIGN.md, satu-satunya sumber nilai desain
│   │   └── global.css
│   └── scripts/                  # JavaScript kecil: menu ponsel, reveal; robot/ untuk modul 3D
├── public/
│   ├── cv.pdf                    # menyusul
│   ├── favicon.svg
│   └── robots.txt
├── scripts/
│   ├── check-content.mjs         # TODO, gambar hilang, tautan wajib, duplikasi
│   └── check-links.mjs           # cek tautan keluar, dijalankan manual
├── referensi/                    # referensi desain, tidak ikut tayang
├── DESIGN.md
├── astro.config.mjs
├── package.json
├── tsconfig.json
├── .nvmrc
├── .gitignore
├── README.md
└── PRD.md, ARCHITECTURE.md, ARCHITECTURE-ESSENTIALS.md, SKILLS.md, AGENTS.md, PROGRESS.md, CONTENT.md
```

Nama komponen mengikuti tanggung jawabnya, misalnya `Navigation`, `Hero`, `About`, `Education`, `ExperienceGroup`, `ProjectCard`, `SkillGroup`, `AwardCard`, `CertificateCard`, `Contact`, dan `Footer`. Pembagian akhirnya mengikuti `DESIGN.md`. Hindari komponen yang terlalu besar, juga file kecil yang tidak memberi manfaat.

## 2. Model konten

Semua koleksi divalidasi saat build. Field wajib yang hilang atau tipe yang salah membuat build gagal dengan pesan yang menyebut berkas dan field-nya. Gambar ditulis sebagai `{ src, alt, caption }` dengan `src` relatif terhadap `src/assets/media/`. `alt` wajib dan tidak boleh kosong. `caption` opsional dan tampil sebagai keterangan kecil di bawah gambar, kecuali di kartu proyek.

Tanggal disimpan sebagai `YYYY-MM` dan ditampilkan sebagai nama bulan dan tahun (misalnya `July 2026`). `end: null` ditampilkan sebagai `Present`.

Nilai `[[TODO: ...]]` dari CONTENT.md disalin apa adanya. Skema menerimanya sebagai string di field teks, tanggal, dan URL supaya preview tetap bisa dibangun. URL yang masih `[[TODO]]` diperlakukan seperti kosong saat rendering, jadi tombolnya tidak muncul. `check-content` mode ketat menolak semua nilai `[[TODO]]`.

### site.json

`name`, `title`, `intro`, `about` (daftar paragraf), `contact` (`email`, `linkedin`, `github`), `footer` (`links`), `seo` (`title`, `description`).

### education.json

Daftar objek: `institution`, `logo` opsional (nama berkas di `src/assets/logos/orgs/`), `program`, `start`, `end` (boleh `null` untuk "present"), `score` (`type` bernilai `gpa` atau `final_grade`, `value`, `scale`), `note`.

Education ditampilkan sebagai subbagian About, bukan section sendiri. Label `GPA` hanya dipakai untuk `type: gpa`. SMA memakai `final_grade`.

### experience.json

Daftar objek dengan `category` bernilai `work`, `organization`, atau `volunteer`, lalu `org`, `logo` opsional (nama berkas di `src/assets/logos/orgs/`), `unit` opsional, `location` opsional, `start`, `end`, dan `roles`. Tiap role berisi `title`, `start` dan `end` opsional, `location` opsional (misalnya `Remote`, tampil di samping periode), `description` opsional (satu paragraf, dipakai Organization dan Volunteer), `bullets` opsional (dipakai Work), dan `media` opsional berisi folder gambar peran relatif terhadap `src/assets/media/` (misalnya `experience/riptek/krti`). Semua gambar di folder itu tampil otomatis sebagai thumbnail kecil di bawah deskripsi peran, urut menurut nama file; alt text dibaca dari `alt.json` di folder yang sama. Folder kosong berarti tanpa gambar dan tanpa placeholder. Peran ditampilkan sesuai urutan di berkas. `news` opsional berisi URL liputan kegiatan, tampil sebagai tautan "News coverage". `images` opsional. Satu pengalaman hanya muncul di satu kategori.

Pemeriksaan konten memastikan OJK punya dua sampai tiga `bullets`, folder `media` tiap peran ada, dan setiap gambar di folder itu punya alt text di `alt.json`.

### projects/<slug>.json

```json
{
  "name": "RansomwareIQ",
  "order": 1,
  "start": "[[TODO: bulan pengerjaan]]",
  "end": null,
  "summary": "One-line description.",
  "problem": "What problem it solves.",
  "role": "Solo project",
  "contribution": ["What I built or did."],
  "stack": ["Python", "FastAPI"],
  "results": [{ "label": "Recall@5", "value": "1.000", "note": "41 test questions" }],
  "limits": ["..."],
  "badge": null,
  "confidential": false,
  "links": { "repo": "https://...", "live": "https://..." },
  "images": [{ "src": "projects/ransomwareiq/chat.png", "alt": "...", "caption": "..." }]
}
```

`slug` diambil dari nama berkas. `results`, `limits`, dan `badge` boleh kosong. `images` boleh kosong di preview (tampil placeholder), tetapi `check-content` mode ketat mewajibkan minimal dua gambar per proyek sesuai CONTENT.md. Bila `confidential` bernilai `true`, skema menolak `links.repo` dan `links.live`. Dashboard Financial Highlight memakai `confidential: true`. Rekap laporan OJK memakai `confidential: false` dengan tautan repo saja.

### awards.json

Daftar objek: `title`, `event`, `organizer`, `rank` opsional (tidak semua penghargaan berupa peringkat, misalnya presenter atau awardee), `date`, `description` opsional, `project` opsional (slug proyek terkait), dan `images`. Sertifikat juara, finalis, atau penghargaan lomba masuk ke sini.

### certifications.json

Daftar objek: `name`, `issuer`, `date`, `topic`, `valid_until` opsional (tampil sebagai "Valid until ..."), `image` opsional, dan `credential_url` opsional. Urutan tampil mengikuti urutan di berkas. Hanya untuk kursus, pelatihan, dan sertifikasi pembelajaran.

Pemeriksaan konten menolak berkas gambar yang dirujuk lebih dari sekali di `awards.json` dan `certifications.json`.

### skills.json

Daftar kategori: `name` dan `items`. Tiap item berisi `name` dan `logo` opsional (nama berkas di `src/assets/logos/`). Item tanpa logo ditampilkan sebagai teks. Tidak ada field tingkat kemampuan.

## 3. Rendering bersyarat

- **Download CV:** saat build diperiksa apakah `public/cv.pdf` ada. Bila tidak ada, tombol tidak dirender sama sekali.
- **GitHub dan Live demo:** dirender hanya bila `links.repo` atau `links.live` berisi URL.
- **Gambar:** di preview, gambar yang belum ada diganti placeholder netral dengan rasio yang sama. Di production, build gagal.
- **Kontak:** hanya kanal yang punya nilai yang dirender. Skema `contact` tidak punya field untuk telepon atau WhatsApp.

## 4. Halaman

- `/`: Navigation, Hero, About (dengan Education), Experience (Work, Organization, Volunteer), Projects, Skills & Technologies, Awards & Achievements, Courses & Certifications, Let's Connect, Footer.
- `/projects/<slug>/`: halaman detail untuk sembilan proyek, dengan template yang sama. Berisi ringkasan, masalah, kontribusi, stack, hasil bila ada, batasan bila ada, galeri, dan tombol yang tersedia. Di bawahnya ada tautan ke proyek sebelum dan sesudahnya.
- `/404`.

Navigasi beranda memakai anchor ke tiap section: Home, About, Experience, Projects, Skills, Awards, Certifications, Contact.

## 5. Gambar dan aset

- Semua gambar konten diproses saat build menjadi WebP atau AVIF dengan `width` dan `height` eksplisit. Metadata (EXIF, termasuk lokasi GPS) dibuang.
- Gambar di bawah layar pertama memakai lazy loading. Gambar di layar pertama tidak ditunda.
- Gambar penghargaan dan sertifikat tampil sebagai thumbnail di grid. Thumbnail dirender untuk densitas 1x, 2x, dan 3x. Klik membuka berkas asli beresolusi penuh lewat tautan biasa, tanpa pustaka lightbox.
- Logo organisasi di Experience dan Education (`logo` opsional, berkas di `src/assets/logos/orgs/`) tampil di kotak 48 px berlatar terang; tanpa logo, kotak inisial.
- Logo teknologi berupa SVG lokal di `src/assets/logos/`, hanya dari sumber yang lisensinya jelas, seperti Simple Icons (CC0) atau kit pers resmi. Bila tidak ada logo yang boleh dipakai, item ditampilkan sebagai teks.
- Font di-host sendiri, hanya subset dan bobot yang dipakai, dengan `font-display: swap`.

## 6. Interaksi dan gerak

Detail gerak mengikuti `DESIGN.md`. Batasan teknisnya:

- CSS transition dan animation lebih dulu. JavaScript hanya bila CSS tidak cukup.
- Hanya `transform` dan `opacity` yang dianimasikan.
- Interaksi berbasis viewport memakai satu `IntersectionObserver`, bukan listener scroll per frame.
- Semua gerak dimatikan atau disederhanakan saat `prefers-reduced-motion` aktif.
- Hiasan robot hero memakai Three.js dengan geometri, material, dan lingkungan pantulan yang dibuat di kode, tanpa model atau tekstur unduhan. Modul dimuat lewat `import()` dinamis setelah event `load` dan saat browser senggang, hanya di layar minimal 768 px, tanpa `prefers-reduced-motion`, dan bila WebGL tersedia. Selain itu tampil gambar statis di `src/assets/decor/`, hasil render scene yang sama. Render berhenti saat hero di luar layar (IntersectionObserver) atau tab tidak aktif (`visibilitychange`).
- Intro "PORTFOLIO" murni CSS animation (hanya `transform` dan `opacity`). JavaScript kecil hanya untuk melewati intro dan menandai sesi di `sessionStorage`. Tanpa JavaScript, intro tetap berjalan sekali lalu hilang.
- Garis latar berupa SVG inline statis dalam lapisan `position: fixed`.
- Library animasi lain (misalnya Motion atau GSAP) hanya bila `DESIGN.md` meminta efek yang tidak bisa dibuat dengan CSS, dan itu dilaporkan dulu beserta ukuran tambahannya.

## 7. Build dan deploy

- Vercel mendeteksi Astro otomatis. Build `npm run build`, keluaran `dist/`. Versi Node dikunci di `.nvmrc` dan `engines`.
- `npm run check` menjalankan `astro check` dan `scripts/check-content.mjs`.
- `npm run build` selalu menjalankan `check-content`. Mode ketat hanya aktif bila environment variable `STRICT_CONTENT=1` (atau argumen `--strict`); dalam mode itu build gagal bila masih ada `[[TODO]]`, gambar hilang, atau tombol tanpa tujuan, dan situs yang sedang tayang tidak berubah. Tanpa variabel itu build tetap jalan dan "Coming soon" tampil, termasuk di production. Nyalakan `STRICT_CONTENT=1` di environment Production Vercel saat konten sudah lengkap.
- Alur kerja: pengerjaan di branch `dev`, sehingga setiap push jadi preview. Merge ke `main` hanya saat konten lengkap.
- `sitemap.xml`, `robots.txt`, `canonical`, dan metadata Open Graph per halaman dihasilkan saat build. Nilai `site` di `astro.config.mjs` diambil dari variabel Vercel `VERCEL_PROJECT_PRODUCTION_URL` saat build, dan `http://localhost:4321` di lokal, jadi domain tidak ditulis tangan.

## 8. Pemeriksaan

- `astro check`: tipe dan skema.
- `scripts/check-content.mjs`: daftar `[[TODO]]`, gambar yang dirujuk tapi tidak ada, gambar tanpa alt, duplikasi gambar antara awards dan certifications, proyek `confidential` dengan tautan, aturan bullet OJK, folder dan alt text gambar peran Experience, dan kontak di luar tiga kanal.
- `scripts/check-links.mjs`: meminta semua tautan keluar dan melaporkan status. Dijalankan manual sebelum mengirim lamaran.
- Manual: tampilan di lebar 360, 768, dan 1280 px, navigasi keyboard, dan Lighthouse mobile.
