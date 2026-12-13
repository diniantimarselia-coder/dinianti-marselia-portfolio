# Website Portofolio — Dinianti Marselia

Website portofolio statis multi-halaman modern untuk **Dinianti Marselia** — Mahasiswi Teknik Informatika FTII UHAMKA dan *Project Delivery Management — IT Infrastructure, Security & Operations* di perbankan swasta, Jakarta.

## Struktur Halaman
- `index.html` — Beranda (Hero bergaya modern dengan foto profil, strip afiliasi & kompetensi termasuk InSight 2025, 3 artikel terbaru, 6 bidang keahlian, banner CTA, footer)
- `profil.html` — Biografi lengkap, kartu info singkat + avatar, rekap & grafik pembacaan paper Academia.edu (136 views, 5 bookmarks), serta rekan peneliti (*co-authors*)
- `publikasi.html` — Daftar publikasi & working paper Academia.edu + konferensi InSight 2025 dengan filter & pencarian
- `proyek.html` — Portofolio inisiatif IT Project Delivery, keamanan & data perbankan, serta proyek akademik
- `artikel.html` (+ `artikel-eds-sox.html`, `artikel-tableau-mis.html`, `artikel-insight-2025.html`) — Artikel & ringkasan paper
- `sertifikat.html` — Sertifikat resmi **Presenter InSight 2025 (No. 312/LPPMP/STF/2025)** dengan lightbox preview gambar penuh + fokus kompetensi
- `kontak.html` — Informasi kontak (GitHub, Academia.edu, UHAMKA, Jakarta) & formulir kirim pesan via email (`mailto:`)
- `vercel.json` — Konfigurasi `cleanUrls: true` agar URL di Vercel tampil rapi tanpa `.html`

## Fitur Utama
- **Light / Dark Mode** tersimpan otomatis di browser
- **Multi-Bahasa** (`ID`, `EN`, `عربي` dengan dukungan RTL)
- **Filter & Pencarian Interaktif** pada halaman Publikasi, Proyek, dan Sertifikat
- **Lightbox Modal** untuk melihat gambar sertifikat ukuran penuh
- **100% Static & Siap Deploy** di Vercel / GitHub Pages tanpa langkah build tambahan

