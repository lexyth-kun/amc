# Al Muthi Creative

Situs statis di [almuthi.id](https://almuthi.id) menggunakan Astro 5, Plus Jakarta Sans lokal, dan JavaScript tanpa framework antarmuka. Tema terang menjadi pilihan awal. Preferensi tema tersimpan di browser.

## Katalog dan kanal resmi

- `npm run build` menjalankan `scripts/catalog.mjs` sebelum Astro. Generator membaca `../payment gateway amcpay/AMC-Master-Database.csv` atau path dari `AMC_CSV`, memfilter `ACTIVE` dan `show_web=TRUE`, lalu menyimpan hanya data produk publik di `src/data/products.json`. Cloudflare tanpa CSV memakai snapshot Git. Jangan tambahkan CSV atau data inventori ke repo.
- `src/data/services.json` memetakan layanan ke logo, grup, dan slug. Pertahankan slug lama untuk produk habis. Entri `inline` tetap memiliki ringkasan dalam katalog untuk tautan lama. Setiap produk punya halaman HTML sendiri di `/<slug-publik>/`. Petakan ID toko ke slug publik di `src/data/product-paths.json` saat menambah produk. Pastikan tidak berbenturan dengan rute yang sudah ada. Jangan mengganti ID toko saat mengubah URL. Tambahkan redirect 301 dari URL sebelumnya di `public/_redirects`. Jika ada layanan baru yang belum dipetakan, generator berhenti agar tidak salah kategori.
- Harga reguler mengikuti CSV. Promo NET saat ini hanya berjalan di Bot Telegram, jadi `src/data/offers.json` kosong dan situs menampilkan harga reguler tanpa harga coret. Untuk membuka promo web lagi, isi berkas itu dengan `sku`, `name`, `duration`, `regular`, dan `net`, lalu sesuaikan harga di artikel dan tes. Koreksi web di generator memperjelas durasi 1 bulan pada AMC-0011. Hapus koreksi saat CSV memuat label final.
- Stok dan tagihan akhir diperiksa di Web Shop. Pembaruan katalog memerlukan build dan rilis ulang. Lihat juga rujukan harga di artikel saat mengubah promo.
- `src/data/site.ts` berisi kanal resmi, tautan grup WhatsApp publik, panduan order, dan FAQ. Pisahkan Bot WA untuk order dari CS WhatsApp untuk bantuan.
- `src/layouts/BaseLayout.astro` mengatur navigasi, pencarian, modal, dan metadata. Kebijakan keamanan dan cache berada di `public/_headers`. Kedua logo AMC asli dipakai langsung dari root.

## Sky Ascent dan halaman Tentang

Beranda dan `/about/` memakai `src/scripts/motion-core.ts` untuk membaca posisi scroll lokal, meredam gerak pointer, dan menghentikan frame ketika adegan keluar layar atau tab tersembunyi. Posisi scroll halaman tetap diatur browser. Gerbang footer menuju Tentang AMC, lalu Web Shop. Pengguna reduced motion dapat memakai tautan langsung tanpa perpindahan otomatis.

- `CinematicSequence.astro` memakai katalog aktif dan preview yang sama dengan beranda. Saat menambah kategori, perbarui urutan kategori dan posisi di `cinematic-tunnel.ts`. Tes Sky Ascent membandingkan daftar slug di tur dengan seluruh katalog aktif.
- `sky-renderer.ts` membentuk tekstur kerapatan awan sekali lalu memproyeksikannya pada enam kedalaman. Batas piksel dan DPR adaptif hanya berlaku untuk canvas. Tanpa WebGL2, dua lapisan CSS memakai aset awan header. Pada layar pendek atau reduced motion, gunakan pemilih kategori tanpa pin.
- `review-archive.json` memuat sembilan kutipan dari `src/data/about.json` di commit `8180667`. Periksa kembali sumber kutipan di Web Shop sebelum memperbarui arsip.

## Build dan verifikasi

Gunakan Node.js 22.12+ dan npm. Playwright menggunakan Chrome pada macOS atau Chromium Playwright di lingkungan lain.

```sh
npm ci
npm run build
npm run check
npm test
npm run verify
npm run test:e2e
npm run sync:root
```

`npm run verify` memeriksa halaman sitemap, skema, tautan internal, aset, dan RSS. Playwright menjalankan empat ukuran layar dalam dua tema dengan axe-core, memakai `tests/preview.mjs` di 127.0.0.1 port 4321 dengan CSP dari build. Untuk uji produksi gunakan `AMC_LIVE=1 npm run test:e2e`.

## Cloudflare Pages

Project `amc` menerbitkan branch `main`. Mode static root memakai hasil `npm run sync:root` yang ikut di-commit. Mode build Astro memakai `npm run build` dengan output `dist`. Sinkronisasi memeriksa sitemap sebelumnya dan logo, menyalin berkas build, lalu membersihkan bundle lama di `_astro`. Periksa `git diff` sebelum push. Redirect HTTP untuk halaman produk lama, `/order` dan `/blog` berada di `public/_redirects`.

Dokumen perencanaan lama dan tangkapan layar historis di repo menggambarkan desain sebelum pembaruan ini.
