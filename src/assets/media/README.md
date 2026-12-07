# Folder gambar

Taruh foto di folder yang sesuai. Format yang dibaca: PNG, JPG, JPEG, WebP, AVIF. Jangan menaruh PDF di sini (PDF diabaikan Git). Setiap folder punya `.gitkeep` supaya tetap ada walau kosong.

Sebelum menaruh foto, pastikan tidak ada nomor telepon, dokumen internal atau identitas, data asli OJK, atau wajah anak-anak yang bisa dikenali.

## experience/

Satu folder untuk setiap peran. Semua gambar di folder itu otomatis tampil sebagai thumbnail kecil di bawah deskripsi peran, diurutkan menurut nama file (`1.jpg`, `2.jpg`, ...). Folder kosong berarti peran itu tampil tanpa gambar.

Setiap folder yang berisi foto perlu `alt.json` yang memetakan nama file ke alt text berbahasa Inggris, misalnya:

```json
{
  "1.jpg": "Team members testing a fixed-wing drone on a grass field"
}
```

Tanpa `alt.json`, situs tetap memakai alt umum ("Photo 1 from ..."), tapi `npm run check` akan memberi peringatan.

| Folder | Peran |
|---|---|
| `experience/ojk/magang/` | OJK, Data Analyst Intern |
| `experience/klikklikdadi/photo-editor/` | KlikKlikDadi, Photo Editor |
| `experience/riptek/mc-musyawarah/` | RIPTEK, Master of Ceremonies, Annual General Meeting |
| `experience/riptek/humas-robotics-school/` | RIPTEK, Public Relations Staff, Robotics School |
| `experience/riptek/krti/` | RIPTEK, Expert Staff, KRTI Division |
| `experience/riptek/hackathon-technoday/` | RIPTEK, Vice Head of Hackathon Competition Division, TECHNODAY |
| `experience/riptek/konsumsi-orientasi/` | RIPTEK, Consumption & Catering Staff, Robotics Orientation |
| `experience/riptek/grand-launching-krti/` | RIPTEK, Project Officer, KRTI Grand Launching & Prayer Event |
| `experience/riptek/workshop-figma/` | RIPTEK, Logistics & Equipment Staff, Figma Design Workshop |
| `experience/isecret/networking/` | I-SECRET, Expert Staff, Networking |
| `experience/isecret/larut-maba/` | I-SECRET, Public Relations Coordinator, LARUT for Maba |
| `experience/isecret/studi-banding-ugm/` | I-SECRET, Project Officer, Comparative Study Program with OmahTI UGM |
| `experience/isecret/connective-link/` | I-SECRET, Logistics & Equipment Staff, Connective Link |
| `experience/biesa/biesa/` | BIESA, Robotics & Technical Support Volunteer |

## projects/

Tangkapan layar proyek. Nama file `1.png` (gambar utama, tampil di kartu) dan `2.png` (gambar kedua di halaman detail). Alt text dan caption ditulis di `src/content/projects/<slug>.json`.

| Folder | Proyek | Status |
|---|---|---|
| `projects/ransomwareiq/` | RansomwareIQ | `1.png` sudah ada (halaman depan demo) |
| `projects/creditintelligence/` | CreditIntelligence | `1.png` sudah ada |
| `projects/eduremap/` | EduRemap | belum ada |
| `projects/siagagula/` | SiagaGula | `1.png` sudah ada |
| `projects/pneumovision/` | PneumoVision | `1.png` sudah ada |
| `projects/s-box/` | S-Box | `1.png` sudah ada |
| `projects/krs-online/` | KRS Online | belum ada |
| `projects/ojk-report-automation/` | Rekap laporan OJK | belum ada; hanya tangkapan layar dengan data yang sudah diubah |
| `projects/ojk-financial-highlight/` | Dashboard Financial Highlight OJK | belum ada; hanya tangkapan layar dengan data yang sudah diubah |

## awards/

Bukti penghargaan. Gambar pertama tampil besar, sisanya sebagai thumbnail. Alt text dan caption ditulis di `src/content/awards.json`.

| Folder | Penghargaan |
|---|---|
| `awards/pkm-gft-2026/` | PKM-GFT, AMLI 2026 |
| `awards/dimas-ti-2026/` | DIMAS-TI AMLI 2026 |
| `awards/alec-2026/` | AMPHI Law Essay Competition Vol. 3 |
| `awards/senandika-2026/` | SENANDIKA National Seminar & Call for Papers |

## certifications/

Gambar sertifikat (PNG atau JPG hasil render PDF). Diisi lewat `src/content/certifications.json`.

## profile/

Foto profil untuk bagian About. Nama file dan alt text ada di `src/content/site.json`.
