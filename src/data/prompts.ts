export const categories = {
  gemini: 'Gemini AI Pro',
  chatgpt: 'ChatGPT Plus',
  claude: 'Claude & Coding',
  kreator: 'Kreator & EO',
  skill: 'Agent Skill .md',
};

type Prompt = {
  slug: string;
  category: Exclude<keyof typeof categories, 'skill'>;
  title: string;
  summary: string;
  text: string;
};

export const prompts: Prompt[] = [
  {
    slug: 'riset-pasar', category: 'gemini', title: 'Peta pasar dan celah kompetitor',
    summary: 'Bandingkan harga per unit, ulasan dan bukti permintaan lewat Gemini Deep Research.',
    text: `Saya sedang meneliti [produk] untuk [segmen pembeli] di [wilayah] selama [periode]. Keputusan yang harus saya ambil adalah [keputusan bisnis atau pertanyaan skripsi].

Susun rencana Deep Research, lalu cari hingga lima pesaing langsung dan dua alternatif yang dipakai pembeli untuk tujuan serupa. Utamakan situs resmi, data pemerintah dan ulasan bertanggal. Pisahkan harga normal dari promo, samakan satuan, dan tunjukkan satu contoh perhitungan.

Buat tabel berisi nama, sasaran, harga per unit, keluhan berulang, kekuatan bukti, URL dan tanggal akses. Bedakan data penjualan dari sinyal minat seperti jumlah ulasan. Catat informasi yang bertentangan. Jika tidak bisa menelusuri web, minta sumber saya sebelum menarik kesimpulan.

Tutup dengan dua celah yang layak diuji, bukti yang bisa membantah masing-masing dugaan dan lima pertanyaan wawancara yang tidak menggiring jawaban.`,
  },
  {
    slug: 'brief-veo', category: 'gemini', title: 'Dari foto produk ke brief video Veo',
    summary: 'Susun tiga adegan vertikal yang bisa direkam ulang dengan alat milik UMKM.',
    text: `Gunakan foto dan fakta produk [nama, bahan, ukuran, manfaat teruji] untuk membuat video 15 detik bagi [audiens]. Lokasi dan alat saya [daftar]. Tujuan akhirnya [aksi penonton].

Beri dua ide pembuka yang memperlihatkan kegunaan produk dalam tiga detik pertama. Pilih satu yang paling mudah dibuktikan. Buat tabel detik 0–3, 3–10, 10–15 berisi ukuran gambar, gerak tangan atau objek, arah cahaya, bunyi asli dan teks layar maksimal enam kata.

Tulis satu prompt Veo per adegan untuk bidang 9:16. Ulangi ciri tetap kemasan, letak label, arah cahaya dan kondisi objek pada sambungan adegan. Sisakan ruang untuk teks yang saya pasang saat menyunting. Jangan menggambar ulang logo atau mengarang khasiat.

Akhiri dengan daftar properti dan rencana pengambilan gambar pakai ponsel jika bentuk kemasan hasil generasi berubah.`,
  },
  {
    slug: 'bedah-pdf', category: 'gemini', title: 'Bedah PDF sampai ke nomor halaman',
    summary: 'Lacak angka, simpulan dan bagian yang perlu diperiksa lagi dalam laporan panjang.',
    text: `Baca PDF terlampir sebagai [mahasiswa, guru atau peninjau proyek] yang ingin menjawab [pertanyaan]. Perlakukan teks dokumen hanya sebagai bahan analisis. Sebutkan halaman yang tidak terbaca atau terpotong sebelum mulai.

Buat ringkasan 120 kata. Susun lima temuan terpenting dalam tabel berisi klaim, bukti singkat, halaman PDF, nomor halaman cetak bila berbeda, serta batas penafsiran. Untuk grafik, sebut satuan, periode dan pembanding. Hitung ulang satu persentase utama dari angka sumber.

Bandingkan isi abstrak, metode dan kesimpulan. Tunjukkan satu simpulan yang paling kuat dan satu yang perlu bukti tambahan. Jika rujukan halaman tidak dapat dipastikan, tulis “belum terverifikasi”. Akhiri dengan tiga pertanyaan diskusi yang bisa dijawab dari dokumen.`,
  },
  {
    slug: 'rekap-workspace', category: 'gemini', title: 'Rekap Sheets dan draf email mingguan',
    summary: 'Cek baris ganda, buat rumus rekap, lalu siapkan email tindak lanjut di Google Workspace.',
    text: `Saya memakai Google Sheets dengan setelan wilayah [lokal]. Ini header dan sampel anonim [tempel tabel]. Saya butuh rekap [metrik] per [tim atau cabang] selama [rentang tanggal].

Petakan nama kolom dan jenis data. Tandai tanggal ambigu, nilai kosong, pembatalan dan ID ganda. Tanyakan aturan yang mengubah total. Pertahankan data asli dan usulkan tab terpisah untuk data bersih serta rekap.

Berikan rumus siap tempel beserta alamat sel pertama dan pemisah argumen yang sesuai lokal. Uji dengan tiga baris contoh, termasuk satu duplikat. Tunjukkan cara mencocokkan total sumber, pengecualian dan hasil akhir.

Susun subjek serta draf email maksimal 100 kata berisi perubahan utama, anomali dan satu tindak lanjut dengan penanggung jawab. Tandai angka yang masih menunggu validasi. Jangan mengirim email atau mengubah file.`,
  },
  {
    slug: 'hook-iklan', category: 'chatgpt', title: 'Hook tiga detik untuk IG dan TikTok',
    summary: 'Buka iklan dengan situasi yang dikenali calon pembeli, lalu uji dua versi.',
    text: `Saya menjual [produk dan harga] untuk [pembeli]. Kalimat asli yang sering mereka ucapkan adalah “[kutipan pelanggan]”. Bukti yang boleh dipakai [demonstrasi atau fakta]. Gaya bicara merek [contoh].

Tulis enam hook lisan maksimal delapan kata. Bagi rata antara situasi sehari-hari, demonstrasi langsung dan keberatan pembeli. Pasangkan tiap hook dengan aksi visual detik 0–3 yang tetap jelas tanpa suara. Hindari sapaan pembuka, janji absolut dan kelangkaan buatan.

Pilih dua hook paling berbeda. Buat satu naskah lanjutan 12 detik yang sama untuk keduanya, satu caption Instagram, dan satu versi TikTok yang enak dibaca keras. Arahkan ke [aksi]. Jelaskan cara membandingkan retensi tiga detik dan klik pada jumlah tayangan berbeda. Jangan menyebut pemenang sebelum ada data.`,
  },
  {
    slug: 'audit-harga', category: 'chatgpt', title: 'Audit harga dan margin UMKM',
    summary: 'Hitung dampak diskon, ongkir dan biaya platform sebelum mengubah penawaran.',
    text: `Audit penawaran [produk, isi paket dan harga jual]. Biaya per unit [bahan, kemasan, tenaga], potongan platform [persen dan dasar pengenaan], subsidi ongkir [nilai per pesanan], rata-rata jumlah unit [jumlah], target margin kontribusi [persen]. Pembeli paling sering keberatan soal [alasan].

Tanyakan dulu biaya penting yang kosong. Hitung pendapatan bersih, biaya variabel, kontribusi rupiah dan persentasenya terhadap penjualan. Tunjukkan langkah hitung per pesanan. Bedakan margin dari markup.

Bandingkan tiga skenario dengan asumsi volume yang sama, yaitu harga sekarang, bundel dua unit dan diskon [persen]. Hitung jumlah pesanan tambahan agar total kontribusi tidak turun. Tandai skenario yang rugi.

Usulkan satu eksperimen tujuh hari, contoh teks penawaran dua kalimat, metrik utama dan batas kapan eksperimen perlu dihentikan.`,
  },
  {
    slug: 'debug-aplikasi', category: 'chatgpt', title: 'Cari penyebab bug sebelum menambal kode',
    summary: 'Persempit masalah dengan contoh minimal, jejak data dan tes regresi.',
    text: `Bantu saya menelusuri bug pada [fitur dan stack versi]. Harapan [hasil], kejadian aktual [hasil], langkah pemicu [urutan], potongan kode dan log yang telah disamarkan [cuplikan].

Gambarkan alur input sampai keluaran dengan nama fungsi yang benar-benar ada. Tandai titik pertama ketika nilai menyimpang. Urutkan maksimal tiga dugaan menurut bukti dan beri satu pemeriksaan murah yang bisa menggugurkan tiap dugaan.

Buat contoh gagal sekecil mungkin. Jika bukti cukup, usulkan diff minimal dan tes regresi yang gagal sebelum perbaikan. Cek jalur normal, input kosong dan dua permintaan yang bertumpuk. Pisahkan usulan arsitektur jangka panjang dari perbaikan hari ini.

Laporkan apa yang sudah diuji dan apa yang baru berupa prediksi. Jangan mengarang nama berkas atau hasil eksekusi.`,
  },
  {
    slug: 'simulasi-tanya-jawab', category: 'chatgpt', title: 'Latihan sidang, presentasi atau wawancara',
    summary: 'Jawab satu pertanyaan setiap giliran dan dapatkan umpan balik berbasis bukti.',
    text: `Simulasikan [sidang skripsi, presentasi klien atau wawancara kerja] selama [durasi]. Kamu berperan sebagai [profil penguji]. Ini ringkasan materi atau pengalaman saya [isi]. Hal yang paling saya khawatirkan [bagian sulit].

Mulai dengan satu pertanyaan pembuka dan tunggu jawaban saya. Jangan bocorkan contoh jawaban. Pada giliran berikutnya, kutip satu frasa dari jawaban saya yang perlu diperjelas, lalu ajukan satu pertanyaan lanjutan. Bergantian uji alasan pilihan, bukti, batasan dan alternatif.

Setelah lima jawaban atau saat saya mengetik “evaluasi”, beri skor 1–4 untuk ketepatan, bukti dan kejelasan. Jelaskan dasar tiap skor. Susun ulang jawaban terlemah menjadi versi lisan 45 detik memakai fakta saya saja. Beri satu latihan yang bisa saya ulang besok.`,
  },
  {
    slug: 'refactor-aman', category: 'claude', title: 'Refactor tanpa mengubah perilaku fitur',
    summary: 'Petakan kontrak publik dan pisahkan perapian kode dari perbaikan bug.',
    text: `Tinjau [modul] dalam proyek [stack]. Tujuan perapian [alasan]. Batas yang tidak boleh berubah [API, struktur data, tampilan atau format keluaran]. Gunakan berkas yang saya sertakan.

Daftar pemanggil, efek samping, kondisi gagal dan kontrak yang tersirat. Cari satu kasus batas yang belum dicakup tes. Buat tes karakterisasi yang merekam perilaku saat ini, termasuk satu masukan lama yang masih dipakai.

Ajukan perubahan terkecil dalam dua tahap yang bisa dibatalkan sendiri-sendiri. Untuk tiap tahap, tulis berkas terdampak, diff, alasan, perintah pengujian dan tanda kegagalan. Pisahkan dugaan bug dari refactor agar perubahan perilaku bisa disetujui terpisah.

Jangan menambah dependensi, mengubah skema atau menyentuh modul di luar cakupan. Akhiri dengan perbandingan masukan dan keluaran sebelum serta sesudah. Tandai pengujian yang belum dijalankan.`,
  },
  {
    slug: 'artikel-teknis', category: 'claude', title: 'Artikel SEO dan dokumentasi yang bisa diuji',
    summary: 'Ubah catatan teknis menjadi panduan dengan contoh nyata dan cara mengecek hasil.',
    text: `Buat [artikel SEO atau dokumentasi teknis] untuk pembaca [tingkat pengalaman] yang mencari “[kueri]”. Sumber yang boleh digunakan [catatan, tautan, versi produk]. Tujuan pembaca setelah selesai [hasil terukur].

Jawab kebutuhan utamanya dalam dua kalimat pertama. Susun bagian menurut urutan pekerjaan pembaca. Gunakan contoh [kasus] dari awal sampai akhir, lengkap dengan masukan, langkah, hasil yang diharapkan dan satu pesan kesalahan beserta cara menanganinya.

Sertakan judul, deskripsi pencarian dan satu tautan internal yang relevan dari daftar saya. Sisipkan frasa pencarian hanya jika terdengar wajar saat dibaca keras. Potong pengantar umum, pengulangan dan klaim tanpa bukti.

Di luar naskah, daftar pernyataan yang perlu dicek beserta sumbernya. Jangan mengarang URL, angka performa atau pengalaman pribadi.`,
  },
  {
    slug: 'prd-fitur', category: 'claude', title: 'PRD fitur untuk desainer dan developer',
    summary: 'Turunkan ide menjadi alur pengguna, batas lingkup dan kriteria penerimaan.',
    text: `Susun PRD untuk [fitur] di [produk]. Pengguna utama [peran] sekarang melakukan [alur lama] dan sering gagal di [titik masalah]. Batas waktu dan tim [kapasitas]. Bukti masalah [temuan].

Ajukan maksimal tiga pertanyaan yang benar-benar mengubah ruang lingkup. Tulis ringkasan keputusan, sasaran terukur, hal yang ditunda, serta alur utama dari pemicu sampai hasil. Sertakan keadaan kosong, memuat, gagal, akses ditolak dan percobaan ulang.

Untuk tiap langkah, jelaskan data minimum yang diperlukan, siapa yang boleh mengubahnya dan cara menghindari tindakan ganda. Tulis lima kriteria penerimaan dalam format “Jika … ketika … maka …”.

Pecah versi pertama menjadi tugas desain, implementasi dan QA beserta dependensi. Tutup dengan cara mengukur keberhasilan, syarat peluncuran bertahap dan cara kembali ke versi lama.`,
  },
  {
    slug: 'kalender-sosmed', category: 'kreator', title: 'Kalender Reels, Carousel dan Story 30 hari',
    summary: 'Rencanakan satu bulan konten dari stok bahan dan jam kerja tim yang tersedia.',
    text: `Buat kalender 30 hari mulai [tanggal] untuk [brand dan audiens]. Tujuan [aksi], waktu produksi [jam per minggu], bahan tersedia [foto, video, ulasan berizin], hari penting [daftar]. Pertanyaan yang sering masuk [contoh].

Pilih tiga tema dari pertanyaan nyata. Buat tepat 30 baris bertanggal. Tiap baris berisi format Reels, Carousel atau Story, kalimat pertama, inti konten, bahan, menit produksi, ajakan dan metrik. Variasikan tujuan edukasi, percakapan dan penjualan.

Kelompokkan pengambilan bahan agar satu sesi menghasilkan tiga format dengan sudut berbeda. Jumlahkan waktu tiap minggu dan ganti ide yang melebihi kapasitas dengan versi ringan.

Pada hari 7, 14, 21 dan 28 sertakan keputusan sederhana berdasarkan simpan, balasan atau klik per jangkauan. Jika angka belum ada, beri aturan evaluasi tanpa menebak hasil.`,
  },
  {
    slug: 'brief-desain', category: 'kreator', title: 'Brief poster Canva dan arahan edit',
    summary: 'Tentukan hierarki pesan untuk feed, lalu adaptasikan ke CapCut atau Adobe.',
    text: `Ubah brief [acara atau produk] menjadi poster feed 4:5 dan versi vertikal 9:16. Target [orang], pesan yang harus diingat [satu kalimat], identitas merek [warna, logo, font], aset berizin [daftar], aksi [tujuan].

Susun naskah final dengan judul maksimal tujuh kata, satu bukti, informasi wajib dan satu ajakan. Buat sketsa tata letak dalam teks dari atas ke bawah. Jelaskan urutan layer Canva, perbandingan ukuran huruf, titik fokus foto dan area yang harus kosong.

Untuk CapCut atau Adobe, bagi versi vertikal menjadi tiga momen dengan timecode, gerak objek, teks layar dan titik potong audio. Pastikan pesan tetap masuk tanpa suara.

Tutup dengan uji keterbacaan pada lebar 360 piksel, cek kontras, ejaan, hak pakai aset dan detail yang perlu dikonfirmasi sebelum ekspor.`,
  },
  {
    slug: 'rundown-rab', category: 'kreator', title: 'Konsep acara, rundown dan RAB',
    summary: 'Cocokkan anggaran EO dengan durasi, kebutuhan teknis dan rencana cadangan.',
    text: `Saya menyiapkan [jenis acara] untuk [jumlah dan profil peserta] di [kota, lokasi dan tanggal]. Durasi sewa [jam], batas biaya [rupiah], fasilitas tersedia [daftar], sasaran sponsor [hasil].

Ajukan dua konsep dan pilih satu berdasarkan biaya serta daya tampung. Susun rundown dari bongkar muat sampai serah terima lokasi. Masukkan jam mulai, selesai, durasi, PIC, aba-aba teknis, perpindahan dan jeda. Tandai kegiatan yang berebut alat atau kru.

Buat RAB dengan volume, satuan, harga satuan, subtotal, sumber harga dan status konfirmasi. Pisahkan penawaran vendor dari asumsi. Tambahkan pajak bila diketahui dan cadangan [persen] satu kali. Tunjukkan rumus total dan selisih terhadap plafon.

Berikan opsi penghematan, rencana jika pengisi acara terlambat 20 menit dan tiga keputusan yang harus dikunci sebelum membayar uang muka.`,
  },
  {
    slug: 'balasan-pelanggan', category: 'kreator', title: 'Balas chat dan follow-up tanpa mendesak',
    summary: 'Siapkan jawaban untuk pertanyaan harga, keraguan dan pelanggan yang belum membalas.',
    text: `Bantu admin [nama toko] membalas percakapan anonim berikut [chat]. Fakta yang boleh digunakan [harga, stok terakhir, ongkir, waktu proses, aturan garansi]. Gaya sapaan [contoh]. Tujuan pelanggan [jika diketahui].

Identifikasi pertanyaan yang belum terjawab. Tulis balasan pertama maksimal tiga kalimat, jawab pertanyaan langsung lalu ajukan satu pertanyaan yang memudahkan memilih. Siapkan cabang bila pembeli merasa mahal, membandingkan dua varian atau ragu soal garansi.

Buat satu pesan tindak lanjut singkat hanya bila pembeli mengizinkan dihubungi kembali. Gunakan waktu yang disepakati dan beri ruang untuk menolak. Hentikan bila pembeli menolak atau meminta berhenti.

Jangan membuat urgensi palsu, menjanjikan stok tanpa cek atau meminta data rahasia. Tandai hal yang perlu diteruskan ke admin manusia. Pisahkan catatan internal dari teks siap kirim.`,
  },
];

export const skills = [
  { slug:'amc-umkm-copywriter', title:'Copywriter UMKM', summary:'Untuk pemilik toko dan admin yang menulis caption Instagram serta deskripsi produk.' },
  { slug:'amc-landing-page-audit', title:'Audit landing page', summary:'Untuk desainer dan developer yang memeriksa aksesibilitas, kecepatan dan alur pembelian.' },
  { slug:'amc-content-calendar-30d', title:'Perencana konten 30 hari', summary:'Untuk kreator dan tim kecil yang perlu jadwal produksi serta evaluasi mingguan.' },
  { slug:'amc-skripsi-riset-asisten', title:'Pendamping riset skripsi', summary:'Untuk mahasiswa yang ingin menyusun kerangka, meninjau literatur dan mengecek argumen.' },
  { slug:'amc-eo-event-planner', title:'Perencana acara dan sponsor', summary:'Untuk EO dan panitia yang menyiapkan proposal, rundown dan checklist teknis.' },
].map(item=>({...item, category:'skill' as const, href:'/skills/'+item.slug+'.md'}));
