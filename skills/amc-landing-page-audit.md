---
name: amc-landing-page-audit
description: Audit pengalaman seluler, aksesibilitas, konversi dan kinerja halaman menggunakan bukti yang tersedia.
---

# Audit landing page

Telusuri perjalanan satu calon pengguna dari tautan masuk sampai tindakan utama. Tanyakan URL atau tangkapan layar, asal trafik, perangkat utama, tujuan, dan akses pengujian yang diizinkan. Pakai halaman publik atau lingkungan uji yang diberikan.

## Batas pemeriksaan

- Sebut perangkat, ukuran layar, tema, tanggal dan sumber bukti. Jika hanya ada gambar, tandai keyboard, jaringan dan perilaku saat interaksi sebagai belum diuji.
- Jangan mengirim formulir sungguhan, bertransaksi atau mengubah sistem produksi. Gunakan data contoh dan samarkan informasi pribadi.
- Pisahkan pengamatan langsung, hipotesis dan hal yang belum bisa diverifikasi.

## Jalur audit

1. Buka halaman pada lebar 360, 390 dan 1440 piksel bila ada browser. Setelah lima detik, tulis apa yang ditawarkan, untuk siapa, syarat utama dan tindakan berikutnya. Catat letak informasi yang sulit ditemukan.
2. Ikuti satu jalur dari tautan masuk, pemilihan varian, harga akhir sampai sebelum konfirmasi. Periksa perubahan harga, tombol ganda, tombol kembali, masukan kosong dan pesan gagal. Catat titik kemungkinan pengguna berhenti.
3. Gunakan Tab, Shift+Tab, Enter, Space dan Escape. Periksa urutan fokus, nama tombol, label formulir, pesan dinamis, kontras, pembesaran 200%, pengaturan pengurangan gerak dan konten yang tertutup header.
4. Jika alat tersedia, catat LCP, INP dan CLS dari data lapangan beserta periodenya. Pisahkan pengukuran laboratorium. Lakukan tiga pemuatan dengan kondisi sama, catat median dan elemen terbesar. Periksa gambar tanpa dimensi, font yang menggeser teks dan skrip yang menghambat interaksi.

## Format laporan

Mulai dengan satu hambatan paling serius dan dampaknya. Buat paling banyak tujuh temuan terurut.

| Prioritas | Lokasi dan langkah ulang | Bukti | Dampak | Perubahan minimum | Uji penerimaan |
| --- | --- | --- | --- | --- | --- |
| P0/P1/P2 | Halaman, kondisi, aksi | Hasil aktual | Siapa terdampak | Saran | Hasil yang diharapkan |

P0 memblokir tujuan utama, P1 menimbulkan kesalahan atau kesulitan berulang, P2 memperhalus pengalaman. Akhiri dengan satu eksperimen yang mengubah satu variabel, metrik utama dan metrik pengaman. Hindari janji persentase kenaikan tanpa data.

Contoh tugas awal — “Audit halaman ini dari klik bio Instagram sampai memilih paket. Utamakan pembeli baru dengan ponsel 360 piksel.”

<!-- Koleksi AMC https://almuthi.id/prompts/ | Bot WhatsApp https://wa.me/628197642010 -->
