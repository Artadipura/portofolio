# DESIGN: Portofolio Syafiq Akmal Fauzan

Sumber arah: arahan saya di Fase 1, `referensi/robot.jpg`, dan `referensi/LINKS.md` (polar.sh, hanya pewarnaan). Tidak ada teks, merek, atau aset yang disalin. Nilai di bawah ini adalah satu-satunya sumber untuk `src/styles/tokens.css`.

## 1. Suasana

Hitam elegan dan abu-abu monokrom. Kesan premium datang dari kontras, garis tipis, dan ruang lega, bukan dari warna. Satu titik fokus per layar: di hero, kepala robot hitam mengkilap dengan mata putih bersinar. Sisanya tenang dan teratur seperti profil LinkedIn: kolom jelas, kartu seragam, metadata rapi, tetapi dengan tipografi besar, sudut membulat, dan cahaya lembut yang lebih modern.

Yang dihindari: warna aksen selain putih, gradien pada teks, glow berlebihan, emoji, label huruf kapital berjarak lebar, animasi berulang tanpa fungsi.

## 2. Token

### Warna

| Token | Nilai | Peran |
|---|---|---|
| `--color-bg` | `#090909` | latar halaman |
| `--color-surface` | `#111111` | kartu |
| `--color-surface-raised` | `#171717` | kartu saat hover, chip, placeholder |
| `--color-border` | `#212121` | garis kartu dan pemisah |
| `--color-border-strong` | `#333333` | garis saat hover, placeholder |
| `--color-text` | `#f2f2f2` | teks utama |
| `--color-text-muted` | `#a3a3a3` | teks pendukung (kontras 7,9:1 di latar) |
| `--color-text-subtle` | `#8a8a8a` | metadata kecil (kontras 5,8:1 di latar) |
| `--color-accent` | `#ffffff` | tombol utama, fokus, mata robot |
| `--color-accent-ink` | `#0a0a0a` | teks di atas tombol putih |
| `--color-glow` | `rgb(255 255 255 / 0.07)` | cahaya lembut di belakang robot dan kartu |
| `--color-grid` | `rgb(255 255 255 / 0.045)` | garis kisi latar hero |

Palet ini berasal dari skala abu-abu netral yang dipakai polar.sh dalam mode gelap (`#090909`, `#111`, `#212121`, `#757575` sampai `#d9d9d9`). Abu-abu teks dinaikkan supaya kontras AA terpenuhi.

### Tipografi

- Sans: **Geist Variable** (OFL, di-host sendiri lewat Fontsource) untuk semua teks. Pengganti terbuka untuk grotesk komersial di referensi.
- Mono: **Geist Mono Variable** untuk tanggal, periode, label section, angka hasil, dan chip.
- Bobot: 400 teks, 500 judul kecil dan tombol, 600 judul besar.

| Token | Nilai | Pemakaian |
|---|---|---|
| `--text-xs` | `0.75rem` | chip, label "Coming soon" |
| `--text-sm` | `0.8125rem` | metadata mono |
| `--text-base` | `1rem` | teks isi |
| `--text-md` | `1.125rem` | intro, ringkasan |
| `--text-lg` | `1.375rem` | judul kartu |
| `--text-xl` | `clamp(1.75rem, 1.2rem + 2.2vw, 2.75rem)` | judul section (h2), tanpa nomor urut di depannya |
| `--text-display` | `clamp(2.75rem, 1.4rem + 6vw, 5.75rem)` | nama di hero (h1) |
| `--tracking-display` | `-0.04em` | h1 |
| `--tracking-heading` | `-0.025em` | h2, h3 |
| `--leading-tight` | `1.02` | h1 |
| `--leading-body` | `1.6` | paragraf |

### Jarak, ukuran, radius, bayangan

- Skala jarak (basis 4 px): `--space-1` 4, `-2` 8, `-3` 12, `-4` 16, `-5` 24, `-6` 32, `-7` 48, `-8` 64, `-9` 96, `-10` 128 px.
- Kontainer: lebar maksimal `72rem`, gutter `20px` (ponsel), `32px` (≥768), `40px` (≥1280).
- Jarak antar section: `--space-8` di ponsel, `--space-9` (≥768).
- Radius: `--radius-sm` 8 px (chip kecil, ikon), `--radius-md` 12 px (gambar dalam kartu), `--radius-lg` 18 px (kartu), `--radius-xl` 28 px (panel kontak), `--radius-full` (tombol, navigasi, chip).
- Bayangan: hampir tidak ada. Kartu memakai sorot tipis di sisi atas `inset 0 1px 0 rgb(255 255 255 / 0.04)`. Navigasi memakai `0 8px 32px rgb(0 0 0 / 0.5)`.

### Gerak

| Token | Nilai |
|---|---|
| `--duration-fast` | `150ms` (warna, garis) |
| `--duration-base` | `250ms` (hover kartu, menu) |
| `--duration-slow` | `700ms` (reveal, robot muncul) |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--reveal-distance` | `16px` |

- Reveal saat masuk layar: `opacity` 0→1 dan `translateY(16px)`→0, sekali saja, jeda bertahap 60 ms antar kartu dalam satu grid.
- Hover kartu: garis menjadi `--color-border-strong`, kartu naik `translateY(-2px)`, gambar sedikit membesar `scale(1.02)`.
- Tombol: latar berubah dalam `--duration-fast`. Ikon panah bergeser 2 px.
- Saat `prefers-reduced-motion`: reveal, hover transform, dan robot 3D dimatikan. Hanya perubahan warna yang tersisa.

## 3. Hiasan hero: kepala robot

- Kepala humanoid close-up, oval seperti helm, hitam mengkilap. Visor melengkung di depan wajah, lebih gelap dan lebih memantul. Tiap mata terdiri dari tiga garis horizontal putih yang bersinar, dengan halo lembut. Ada pod di kedua sisi kepala dengan cincin abu-abu metalik, leher bersegmen, dan bahu yang terpotong di bawah bingkai.
- Dibangun dengan Three.js dari geometri di kode. Lingkungan pantulannya studio buatan dari panel cahaya putih di dalam ruang gelap (PMREM), jadi tanpa model, HDRI, atau tekstur unduhan.
- Kepala dan mata mengikuti kursor dengan peredaman halus (sekitar 0,5 detik). Bila kursor keluar, kepala kembali ke tengah. Mata berkedip pelan setiap 3,5 sampai 7 detik.
- Di belakang robot ada cahaya radial `--color-glow` dan kisi garis tipis yang memudar ke tepi.

## 3a. Garis latar

- Beberapa garis lengkung tipis 1 px melintasi latar halaman dalam lapisan tetap (fixed) di belakang konten. Tiap garis memakai gradien putih yang memudar di kedua ujung dengan titik kilap di tengah, sehingga terlihat glossy. Garis utama punya halo samar 8 px.
- Statis, tanpa animasi. Opasitas `--lines-opacity` (0,55) di ≥768 px, dan `--lines-opacity-mobile` (0,35) dengan satu garis disembunyikan di ponsel.

## 3b. Intro

- Saat halaman pertama dibuka dalam satu sesi: layar hitam penuh dengan kata "PORTFOLIO" (bahasa Inggris, sesuai bahasa situs). Huruf muncul satu per satu dari bawah, lalu garis putih glossy melebar di bawahnya dan nama tampil kecil dalam mono. Setelah sekitar 3 detik layar bergeser ke atas (0,9 detik) dan situs terlihat.
- Klik atau tombol apa pun mempercepat keluarnya. Tidak tampil lagi di halaman berikutnya dalam sesi yang sama (`sessionStorage`), dan tidak tampil sama sekali saat `prefers-reduced-motion`.
- Durasi dan jeda ada di token `--intro-*`.
- Fallback (layar < 768 px, `prefers-reduced-motion`, tanpa WebGL, tanpa JavaScript) berupa gambar statis hasil render scene yang sama, di posisi dan ukuran yang sama.

## 4. Tata letak per section

### Navigasi
Pil melayang di tengah atas, latar semi-transparan dengan blur, garis tipis. Nama di kiri, tautan section di tengah, tombol Download CV di kanan bila `cv.pdf` ada. Di ponsel: nama dan tombol menu. Panel menu turun di bawah pil, berisi tautan bertumpuk.
```
[ Syafiq Akmal Fauzan   About Experience Projects Skills Awards Certifications Contact   (CV) ]
```

### Hero
Dua kolom di desktop: teks di kiri (7/12), robot di kanan (5/12). Label mono berisi title, h1 nama dengan kata terakhir berwarna abu-abu, intro, lalu tombol View projects (putih) dan Download CV (garis). Di bawahnya tautan GitHub dan LinkedIn kecil. Di ponsel teks di atas, robot statis di bawah dengan lebar maksimal 320 px.
```
| AI Engineer & ML Developer        |        .-"""-.        |
| Syafiq Akmal                       |       /  ===  \       |
| Fauzan                             |      |  ≡   ≡  |      |
| intro...                           |       \_______/       |
| [View projects] (Download CV)      |         |||||         |
```

### About
Kiri: foto profil rasio 4:5 (placeholder "Coming soon" sampai foto ada). Kanan: empat paragraf About, lalu subjudul Education dengan dua kartu berdampingan (institusi, program, periode mono, skor). Di ponsel foto di atas dengan lebar maksimal 280 px.

### Experience
Gaya daftar LinkedIn. Tiga grup berurutan: Work, Organization, Volunteer. Di desktop judul grup ada di kolom kiri (3/12) dan entri di kanan (9/12). Tiap entri berisi logo organisasi di kotak 48 px bersudut sedikit membulat dengan latar terang (`--color-logo-bg`) supaya logo berwarna terlihat di tema gelap, `object-fit: contain` dengan padding seragam, dirender PNG 1x/2x/3x; organisasi tanpa logo memakai kotak inisial gelap berukuran sama, nama organisasi, unit dan lokasi, periode mono, lalu peran dalam garis waktu tipis vertikal dengan judul peran dan deskripsi. Di bawah 640 px monogram hanya sebaris dengan kepala entri, dan garis waktu peran memakai lebar penuh kartu. Bila ada `news`, tautan kecil "News coverage" tampil di bawah peran. Periode memakai bulan singkat (`Dec 2025`, `Feb 2025 – Dec 2025`). Foto tiap peran tampil sebagai deretan thumbnail kecil 4:3 (lebar 5rem, sudut kecil, garis tipis, dirender 1x/2x/3x) di bawah deskripsi, membungkus ke baris berikutnya di ponsel; klik membuka gambar besar lewat tautan biasa.
```
Work          | [F] Financial Services Authority (OJK)        July 2026
              |     Department ... · Central Jakarta
              |     • Data Analyst Intern  - bullet - bullet
```

### Projects
Grid kartu setara: 3 kolom (≥1024), 2 kolom (≥640), 1 kolom. Kartu berisi gambar 16:10, baris meta (periode, badge Confidential atau Award), nama, ringkasan, maksimal empat chip stack, lalu tombol kecil GitHub dan Live demo bila ada. Seluruh kartu menuju halaman detail.

### Halaman detail proyek
Kolom tunggal 48rem dengan galeri lebih lebar. Tautan kembali, h1 nama, ringkasan, baris meta (periode, peran), tombol. Galeri dua gambar 16:10. Bagian Problem, Contribution, Stack, Results (kartu angka mono besar dengan konteks di bawahnya), dan Limits. Navigasi proyek sebelum dan sesudah di bawah.

### Skills & Technologies
Grid kartu kategori: 3 kolom (≥1024), 2 (≥640), 1. Tiap item berupa chip dengan logo SVG monokrom abu-abu (berubah putih saat hover) dan nama. Konsep tanpa logo hanya teks.

### Awards & Achievements
Grid 2 kolom di desktop. Kartu horizontal: thumbnail bukti 4:3 di kiri, teks di kanan (tanggal mono, judul, kegiatan, penyelenggara, deskripsi). Di ponsel thumbnail di atas. Thumbnail menuju gambar besar lewat tautan biasa. Gambar pertama tampil besar dengan caption kecil. Gambar lain tampil sebagai baris thumbnail 3 kolom dengan caption masing-masing, dirender sampai 3x lebar tampilnya. Klik membuka berkas asli beresolusi penuh.

### Courses & Certifications
Grid 4 kolom (≥1024), 2 (≥640), 1. Kartu berisi gambar sertifikat rasio 1,414:1, nama, penerbit, tanggal mono, topik, dan tautan credential bila ada.

### Let's Connect
Panel besar membulat dengan cahaya lembut di sudut. Judul besar dan tiga baris kanal (Email, LinkedIn, GitHub), masing-masing berisi label mono, alamat, dan panah. Kanal tanpa nilai menampilkan "Coming soon".

### Footer
Satu baris: © tahun dan nama di kiri, tautan LinkedIn dan GitHub di kanan, dipisahkan garis tipis di atasnya.

## 5. Komponen kecil

- **Coming soon (inline):** chip mono `--text-xs`, garis putus-putus `--color-border-strong`, teks `--color-text-subtle`.
- **Placeholder gambar:** kotak dengan rasio yang benar, latar `--color-surface-raised`, garis diagonal tipis, garis putus-putus, dan label "Coming soon" di tengah.
- **Tombol utama:** pil putih, teks hitam. **Tombol sekunder:** pil bergaris, teks putih.
- **Fokus keyboard:** outline 2 px `--color-accent` dengan jarak 3 px, di semua elemen interaktif.

## 6. Ponsel

- Tanpa scroll horizontal di 360 px. Semua grid menjadi satu kolom.
- Navigasi menjadi tombol menu. Tanpa JavaScript, tautan tampil sebagai baris yang bisa di-scroll di dalam pil.
- Robot memakai gambar statis. Tanpa efek kursor.

## 7. Yang belum tertangkap dari referensi

- polar.sh hanya terbaca sebagai teks dan kode CSS (warna, font, radius). Tata letak visual, gambar, dan animasinya tidak terlihat oleh saya.
- `robot.jpg` adalah foto layar dari jarak jauh. Detail material, jumlah garis mata, dan bentuk persis telinga atau leher robot tidak terbaca jelas, jadi bentuk di atas adalah tafsiran saya.
