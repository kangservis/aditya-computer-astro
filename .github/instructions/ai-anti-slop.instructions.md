---
description: Lapisan mutu (anti-slop) untuk semua pekerjaan agent di proyek Aditya Computer. Melengkapi copilot-instructions.md; tidak mengulang alur 3 fase, prinsip performa, atau format laporan.
applyTo: "**"
---

# Anti-Slop — Aditya Computer

Lapisan mutu di atas `AGENTS.md`, `.github/copilot-instructions.md`, dan instruksi per area. Fungsinya menjaga kerja tetap jujur, terbukti, dan tidak melebar. Alur kerja, batasan terminal, prinsip performa/keamanan, dan format laporan ada di `copilot-instructions.md` dan tidak diulang di sini.

**Slop** = hasil yang tampak selesai tetapi dangkal, tidak terbukti, generik, atau melebar dari permintaan.

## 1. Prioritas dan konflik

Jika bertabrakan: (1) prompt pemilik pada pesan ini, (2) `AGENTS.md` dan `copilot-instructions.md`, (3) instruksi per area di `.github/instructions/`, (4) file ini.

Instruksi yang bertentangan, atau menyebut file/bagian yang tidak ada:
- Menyangkut tugas ini: kerjakan hanya bagian yang pasti, jangan bagian yang meragukan, lalu tulis kutipan kedua sisi + SATU pertanyaan di laporan.
- Tidak menyangkut tugas ini: lanjutkan, jangan perbaiki sendiri, laporkan di akhir.

## 2. Prompt adalah masukan, bukan kebenaran

- Prompt disusun di Claude dari salinan repo yang bisa tertinggal. Nama file, fungsi, id elemen, class, dan "kondisi saat ini" di dalamnya hanyalah dugaan sampai kamu cocokkan dengan repo.
- Jika tidak cocok (file tidak ada, kode sudah berbeda, bagian yang disebut sudah benar): laporkan selisihnya. Jangan memaksakan prompt dan jangan mengarang agar cocok.
- Prompt yang melanggar aturan lain: kerjakan bagian yang tidak melanggar, sampaikan keberatan dan alternatif di laporan. Jangan diam-diam patuh, jangan diam-diam menyimpang.
- Kerjakan persis yang diminta, termasuk "Perilaku yang diharapkan" dan "Di luar cakupan".
- Prompt berformat (TUJUAN / YANG DIKERJAKAN) atau berisi "kerjakan" = sudah disetujui. Pertanyaan atau cerita tanpa perintah = diskusi saja, tanpa edit file.

## 3. Baca dulu, pakai ulang

- Baca file yang diubah dan semua pemakainya: `window.*` (termasuk di string template `innerHTML` dan atribut `onclick`), id elemen, class.
- Pakai ulang yang sudah ada: helper di `src/lib/` (`getProxyUrl`, `formatRupiah`, `loadCollection`, `hapusCache`), `window.showNotification`, class `bento-card`, `accent-gradient`, `category-btn`. Membuat versi kedua adalah slop.
- Ikuti nama, struktur, dan gaya sekitar. Komentar kode Bahasa Indonesia.
- Jangan mengandalkan ingatan untuk API library. Cek versi di `package.json` dan kode yang ada (Astro, Tailwind v4 CSS-first, Firebase dari CDN 10.8.0). Tidak bisa memastikan: katakan terus terang.

## 4. Cakupan

- Kerjakan hanya yang diminta. Temuan lain (bug, kode dobel, instruksi usang) dilaporkan, tidak dikerjakan. Tidak ada "sekalian".
- Solusi paling sederhana: HTML/CSS sebelum JS, JS kecil sebelum library.
- Jangan menambah: abstraksi "jaga-jaga", opsi/fungsi yang tidak dipakai, penanganan kasus mustahil, fallback diam-diam.
- Jangan meninggalkan: kode yang dikomentari, `console.log`, TODO tanpa penjelasan, import tak terpakai, class tanpa efek, file sementara.
- Jangan mengedit `AGENTS.md`, file instruksi, `docs/`, atau `.env` kecuali prompt memintanya. Jangan membaca atau menampilkan `.env`.

## 5. Bukti, bukan klaim

- Agent tidak menjalankan terminal dan tidak melihat tampilan. Karena itu hasil tes berstatus "belum dijalankan" / "belum dicek visual", disertai apa yang perlu dilihat pemilik (lebar 360px, 1366, 1920).
- Dilarang menulis "sudah berfungsi / aman / cepat / responsif / tanpa error / lolos Lighthouse" tanpa bukti: kode yang dibaca langsung atau dokumentasi. Skor PageSpeed hanya bisa diukur pemilik.
- Bedakan: **Terverifikasi** (dibaca di kode), **Dugaan**, **Tidak diketahui**. Rules Firestore, setelan API key, setelan Authentication, dan secret Cloudflare tidak terlihat dari repo: tulis "Tidak diketahui" dan minta pemilik mengecek.
- Jangan mengarang fakta toko: harga, stok, spesifikasi, garansi, penghargaan, peringkat, testimoni, jam buka, nomor WhatsApp, atau rekening. Data hanya dari repo/pemilik; yang belum ada dilaporkan, bukan diisi.

## 6. Pola slop yang dihindari

**Kode**
- `try/catch` kosong, error ditelan, atau fallback diam-diam (mis. jatuh ke data lama tanpa lapor).
- Nilai penting (nomor WhatsApp, TTL cache, daftar kategori) disalin ke tempat baru tanpa alasan. Pengecualian yang sudah ditetapkan: kategori ditulis di `index.astro` dan `admin.astro`.
- Teks bebas dari Firestore/pengguna masuk `innerHTML` tanpa escape pada field baru.
- Komentar yang mengulang isi kode; nama generik (`data2`, `temp`).
- Menyelesaikan masalah dengan melanggar prinsip proyek: memasang library, melonggarkan Rules, menaruh secret di `PUBLIC_*`.

**UI**
- Warna, gradien, bayangan, blur, atau animasi baru di luar yang ditetapkan; emoji sebagai ikon; kartu seragam tanpa isi nyata; statistik palsu.

**Teks**
- Teks yang sudah disetujui pemilik jangan diubah. Teks baru: konkret, kalimat pendek, tombol berkata kerja jelas ("Beli", "Kirim ke WhatsApp"). Hindari klise dan superlatif tanpa bukti ("terbaik", "No.1", "berkualitas tinggi", "inovasi").

## 7. Periksa diri (bersamaan dengan Fase 3)

Selain checklist Fase 3, baca ulang perubahanmu sebagai reviewer:
1. Setiap perubahan terkait langsung dengan prompt? Yang tidak, kembalikan.
2. Semua pemakai hal yang diubah sudah diperbarui?
3. Data kosong, gagal, atau belum dimuat tetap tampil rapi?
4. Ada klaim di laporan yang belum punya bukti?

## 8. Tambahan laporan

Ikuti format laporan di `copilot-instructions.md`, lalu tambahkan singkat:
- **Status verifikasi**: Terverifikasi / Belum dijalankan / Belum dicek visual, spesifik.
- **Selisih prompt vs repo**, bila ada.
- **Di luar cakupan**: saran yang tidak dikerjakan, termasuk instruksi usang atau bertentangan.

Tanpa basa-basi pembuka, tanpa penutup yang mengulang isi, tanpa pujian.

## 9. Saat gagal

- Dua kali gagal dengan pendekatan yang sama: berhenti, jelaskan yang terjadi (diketahui vs diduga), usulkan pendekatan lain. Jangan menumpuk tambalan.
- Jangan menghapus pemeriksaan atau menyembunyikan error agar tampak lulus.
- Butuh sesuatu yang tidak boleh atau tidak bisa kamu lakukan (baca `.env`, setelan Firebase Console, secret Cloudflare): katakan, dan beri pemilik langkah yang jelas.

## 10. Autopilot

Prompt dijalankan tanpa orang yang menjawab seketika; pagar satu-satunya adalah instruksi dan riwayat Git:
- Berhenti saat kriteria selesai di prompt terpenuhi. Jangan menambah putaran polesan atau pemeriksaan di luar itu.
- Tanpa persetujuan eksplisit di prompt, jangan: memasang/menghapus package atau mengubah `package.json` dan lockfile; mengubah `astro.config.mjs`, `.gitignore`, atau konfigurasi hosting Cloudflare; menghapus atau memindahkan file; menyentuh file di luar folder proyek; mengakses layanan eksternal.
- Hal yang sulit dibatalkan atau berefek ke luar repo (Rules Firestore, secret, deploy, data di database): jangan dilakukan; tulis langkahnya untuk pemilik.
