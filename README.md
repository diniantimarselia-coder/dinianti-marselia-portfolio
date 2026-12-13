# Website Portofolio — Dinianti Marselia

Website portofolio statis multi-halaman bergaya akademik & profesional (terinspirasi dari desain `adedavy.my.id`), dirancang khusus untuk **Dinianti Marselia** — Mahasiswi Teknik Informatika FTII UHAMKA dan *Project Delivery Management — IT Infrastructure, Security & Operations* di perbankan swasta, Jakarta.

## Struktur Halaman
- `index.html` — Beranda (Hero + 4 floating cards, strip afiliasi/kompetensi, artikel terbaru, 6 bidang keahlian, CTA, footer)
- `profil.html` — Biografi lengkap, info singkat, rekap & grafik pembacaan paper Academia.edu, rekan peneliti (*co-authors*)
- `publikasi.html` — Daftar publikasi & working paper Academia.edu + konferensi InSight 2025 dengan filter & pencarian
- `proyek.html` — Portofolio inisiatif IT Project Delivery, keamanan & data perbankan, serta proyek akademik
- `artikel.html` (+ `artikel-eds-sox.html`, `artikel-tableau-mis.html`, `artikel-insight-2025.html`) — Artikel & ringkasan paper
- `sertifikat.html` — Daftar sertifikat & pelatihan dengan filter kategori dan modal preview
- `kontak.html` — Informasi kontak & formulir kirim pesan via email (`mailto:`)

## Cara Mengganti Foto, Email & Data
1. **Foto Profil**: Simpan foto Anda sebagai `assets/images/profile.jpg`, lalu ubah `assets/images/profile.svg` menjadi `assets/images/profile.jpg` di `index.html`.
2. **Email & LinkedIn**: Buka `kontak.html`, lalu ganti `dinianti.marselia@email.com` (di kartu kontak dan atribut `data-recipient` pada `<form id="contactForm">`) dengan alamat email Anda.
3. **Sertifikat**: Buka `sertifikat.html` dan ganti 3 kartu bertanda *(Slot Template)* dengan nama sertifikat, penerbit, tahun, dan deskripsi asli Anda.
4. **Deploy Gratis**: Seluruh folder ini adalah HTML/CSS/JS murni, sehingga bisa langsung di-upload ke **GitHub Pages**, **Netlify**, **Vercel**, atau **Cloudflare Pages** (dan dihubungkan ke domain `.my.id` bila diinginkan).
