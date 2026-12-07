# Aditya Computer

Website katalog toko komputer Aditya Computer di Kediri. Pesanan diselesaikan
melalui WhatsApp. Situs live: https://aditya-computer.pages.dev/.

## Teknologi

- Astro `^7.4.2` untuk situs multi-halaman dan navigasi `ClientRouter`.
- Tailwind CSS dan plugin Vite `^4.3.3` dengan konfigurasi CSS-first.
- JavaScript vanilla untuk interaksi halaman.
- Firestore REST untuk data publik; Firebase SDK dan Authentication 10.8.0
  untuk login serta pengelolaan admin.
- Cloudflare Pages untuk situs statis dan Pages Function.
- ImgBB untuk penyimpanan foto; wsrv.nl untuk proxy dan optimasi gambar.
- RemixIcon 3.5.0 melalui CDN.

## Struktur proyek

```text
src/
├── pages/             Halaman katalog, artikel, lokasi, kontak, dan admin.
├── components/        Header, navigasi bawah, dan dialog publik.
├── layouts/           Layout publik, ClientRouter, dan pengelola dialog.
├── lib/
│   ├── util.js        esc, getProxyUrl, dan formatRupiah.
│   ├── data.js        Pembacaan Firestore REST dan cache data publik.
│   ├── firebase.js    Inisialisasi Firebase untuk halaman admin.
│   ├── store.js       Keranjang, checkout WhatsApp, detail produk, dan toast.
│   └── hero-scroll.js Perpindahan hero dan katalog pada desktop.
└── styles/
    └── globals.css   Gaya global dan utilitas proyek.
functions/
└── api/upload.js      Verifikasi admin dan proxy upload foto ke ImgBB.
public/                Aset statis seperti logo, favicon, dan robots.txt.
.github/               Instruksi dan panduan kerja untuk agent.
```

## Menjalankan di komputer

Gunakan Node.js `>=22.23.4` (syarat pada `package.json`). Jalankan perintah
berikut dari folder proyek:

```sh
npm install
npm run dev
npm run build
npm run preview
```

`npm run dev` menampilkan alamat lokal Astro di terminal (umumnya
`http://localhost:4321`). `npm run build` membuat hasil statis di `dist/`;
`npm run preview` menyajikan hasil build secara lokal.
Untuk data dan login lokal, siapkan variabel `PUBLIC_FIREBASE_*` di `.env`
mengacu pada `.env.example`; jangan commit `.env`.

## Variabel lingkungan

Nama berikut tersedia di `.env.example`; berkas tersebut tidak berisi nilai.

| Variabel | Dipakai di | Fungsi |
| --- | --- | --- |
| `PUBLIC_FIREBASE_API_KEY` | Browser/build | Konfigurasi Firebase web dan kunci API Firestore REST. |
| `PUBLIC_FIREBASE_AUTH_DOMAIN` | Browser/build | Konfigurasi domain Authentication untuk Firebase web. |
| `PUBLIC_FIREBASE_PROJECT_ID` | Browser/build | ID proyek Firebase untuk aplikasi dan endpoint Firestore REST. |
| `PUBLIC_FIREBASE_STORAGE_BUCKET` | Browser/build | Nilai konfigurasi aplikasi Firebase web. |
| `PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Browser/build | Nilai konfigurasi aplikasi Firebase web. |
| `PUBLIC_FIREBASE_APP_ID` | Browser/build | Nilai konfigurasi aplikasi Firebase web. |
| `PUBLIC_FIREBASE_MEASUREMENT_ID` | Browser/build | Nilai konfigurasi aplikasi Firebase web. |
| `IMGBB_API_KEY` | Server Cloudflare | Kredensial server untuk mengunggah foto ke ImgBB. |
| `ADMIN_UIDS` | Server Cloudflare | Daftar UID Firebase yang diizinkan mengunggah foto. |
| `FIREBASE_API_KEY` | Server Cloudflare | Kunci opsional untuk memverifikasi token; bila kosong memakai `PUBLIC_FIREBASE_API_KEY`. |

Variabel berawalan `PUBLIC_` tertanam di browser dan bukan tempat menyimpan
rahasia. Isi `IMGBB_API_KEY`, `ADMIN_UIDS`, `FIREBASE_API_KEY`, dan rahasia
server lain hanya melalui pengaturan Cloudflare Pages; jangan beri awalan
`PUBLIC_`.

## Deploy dan admin

Cloudflare Pages membangun situs secara otomatis dari Git. Atur variabel di
pengaturan proyek Pages; setelah mengubahnya, jalankan deploy ulang.

Dashboard admin tersedia di `/admin` dan login menggunakan Firebase
Authentication. Firestore Security Rules tetap menjadi penjaga akses data:
atur agar penulisan hanya diizinkan untuk UID admin. Foto dikirim ke
`/api/upload`; Pages Function memverifikasi token Firebase dan mencocokkan UID
dengan `ADMIN_UIDS` sebelum meneruskan upload.

## Panduan agent

Agent AI harus mengikuti `AGENTS.md` dan `.github/copilot-instructions.md`.
