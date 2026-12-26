import { detail } from '../catalog';
import type { BlogPost } from '@/types/blog';
import { packages, services } from '../b2b';
import { formatRupiah as rp } from '@/utils/format';

const gemini = 'gemini-ai-pro-3-bulan-kuliah-kerja';
const compare = 'chatgpt-plus-vs-gemini-ai-pro-bisnis-konten';
const skill = 'cara-pakai-agent-skill-md-gratis';
const team = 'paket-tools-ai-desain-tim-eo-umkm-startup';
const ai = { category: 'ai-produktivitas', categoryLabel: 'AI & Produktivitas' } as const;
const publishedAt = '2026-12-19T07:00:00+07:00';
const publication = { publishedAt, updatedAt: publishedAt, featured: true };
const geminiPrice = rp(services.gemini.regular);
const chatPrice = rp(services.chatgpt.regular);
const googlePlans = { label: 'Bandingkan paket Google AI di Google One Indonesia', href: 'https://one.google.com/intl/id_id/about/google-ai-plans/' };
const prompts = { label: 'Buka koleksi prompt dan skill gratis AMC', href: '/prompts/' };
const calculator = { label: 'Hitung biaya di kalkulator Paket Tim', href: '/paket-tim/' };

export const TEAM_POSTS: BlogPost[] = [
  {
    ...ai, ...publication, slug: gemini,
    title: 'Cara Memaksimalkan Gemini AI Pro 3 Bulan untuk Kuliah dan Kerja',
    metaTitle: 'Gemini AI Pro 3 Bulan untuk Kuliah dan Kerja | AMC',
    metaDescription: 'Coba Deep Research untuk tugas, rapikan laporan di Google Workspace dan cek kuota Drive 2TB pada akun undangan Gemini AI Pro 3 bulan.',
    primaryKeyword: 'Gemini AI Pro 3 bulan',
    secondaryKeywords: ['cara pakai Deep Research', 'Gemini Google Workspace', 'Google Drive 2TB', 'riset kuliah'],
    aiSearchQueries: ['Bagaimana cara memakai Deep Research untuk tugas kuliah?', 'Apakah Gemini AI Pro dapat Drive 2TB sendiri?', 'Bagaimana cara merangkum laporan kerja di Google Docs?'],
    excerpt: 'Dosen meminta sumber asli untuk tiga angka di slide presentasi. Kamu ingat pernah membaca angkanya, tetapi lupa dari laporan mana. Saat membuka riwayat pencarian, yang tersisa justru belasan artikel yang mengutip satu sama lain. Di titik ini, cara menyimpan hasil riset sama pentingnya dengan cara mencarinya.',
    quickAnswer: `Gunakan Gemini AI Pro 3 bulan untuk menelusuri sumber lewat Deep Research, memeriksa angka di Sheets dan merangkai laporan di Docs. Harga reguler varian Invite AMC adalah ${geminiPrice}. Cek kapasitas penyimpanan di akun penerima sebelum memindahkan arsip.`,
    quickFacts: [
      { label: 'Paket AMC', value: 'Gemini AI Pro · ' + services.gemini.variant },
      { label: 'Harga reguler per undangan', value: geminiPrice },
      { label: 'Bahan yang disiapkan', value: 'Pertanyaan riset, rentang tahun dan batas wilayah' },
      { label: 'Hasil yang perlu disimpan', value: 'Tabel sumber, tautan asli dan laporan yang sudah dicek' },
    ],
    readTimeMinutes: 5, coverImage: '/showcase/gemini.webp', coverImageAlt: 'Ilustrasi Gemini untuk riset dan kerja di Google Workspace',
    serviceLogo: services.gemini.logo, relatedProductSlug: 'gemini', botKeyword: 'gemini', botCommandHint: 'gemini',
    sections: [
      {
        id: 'awal', heading: 'Sebelum menerima undangan, pilih satu pekerjaan rutin',
        paragraphs: [
          'Kalau kamu kuliah sambil bekerja, coba mulai dari tugas yang muncul setiap minggu. Misalnya, menilai apakah lokasi bazar kampus bisa dijangkau pengunjung dengan angkutan umum. Kamu perlu peta rute terkini, jam layanan dan bukti untuk setiap kesimpulan. Hasil akhirnya cukup satu halaman rekomendasi untuk panitia.',
          'Untuk varian Invite, pastikan alamat Google tujuan benar dan memenuhi syarat. Akun yang dikelola kampus atau kantor bisa memiliki pembatasan sendiri. Setelah menerima undangan, cek akun yang sedang aktif di Gemini dan di Drive. Dua foto profil yang mirip sering membuat orang menyimpan laporan ke tempat yang salah.',
        ],
      },
      {
        id: 'deep-research', heading: 'Beri Deep Research batas yang bisa diuji',
        paragraphs: [
          'Di Gemini, pilih Deep Research jika tersedia. Tulis pertanyaan yang memaksa laporan membedakan data sesuai wilayah. Nama Kota Tangerang dan Kabupaten Tangerang sering muncul bersamaan dalam pencarian, padahal rute serta instansi penerbit informasinya bisa berbeda.',
          'Coba perintah ini. “Cari pilihan angkutan umum menuju [alamat acara] di Kota Tangerang pada Sabtu sore. Utamakan pengumuman operator dan dinas terkait. Pisahkan jadwal hari kerja dari akhir pekan. Untuk setiap rute, sertakan tanggal berlaku, URL sumber dan titik turun. Tandai informasi yang perlu dikonfirmasi ke operator.”',
          'Baca rencana riset yang muncul. Kalau cakupannya melebar ke seluruh Jabodetabek, edit rencana itu sebelum mulai. Setelah laporan jadi, buka sumber yang menyebut jam terakhir. Pastikan tanggal yang ditemukan adalah tanggal berlakunya jadwal, bukan sekadar tanggal artikel diperbarui.',
        ],
        links: [{ label: 'Lihat petunjuk Deep Research dari Google', href: 'https://support.google.com/gemini/answer/15719111?hl=id' }],
      },
      {
        id: 'workspace', heading: 'Bawa hasilnya ke Google Workspace',
        paragraphs: [
          'Pindahkan klaim yang bisa mengubah keputusan ke Sheets. Pakai satu baris untuk satu klaim agar rekanmu bisa meninjau bukti tanpa membaca seluruh percakapan. Contoh di bawah menunjukkan cara membedakan informasi yang sudah bisa dipakai dari hal yang masih harus ditanyakan.',
        ],
        table: {
          caption: 'Contoh catatan verifikasi untuk proposal bazar',
          headers: ['Klaim', 'Bukti yang dicari', 'Keputusan sementara'],
          rows: [
            ['Bus beroperasi Sabtu', 'Jadwal akhir pekan dari operator', 'Tahan jam pulang sampai jadwal terkonfirmasi'],
            ['Halte dekat pintu masuk', 'Peta dan hasil survei jalan kaki', 'Tandai pintu yang perlu dicek panitia'],
            ['Tarif berlaku untuk mahasiswa', 'Ketentuan dan kartu yang disyaratkan', 'Cantumkan tarif umum jika syarat belum jelas'],
          ],
        },
        callout: { title: 'Saat menyusun laporan kerja', body: 'Jika Gemini tersedia di Docs, minta draf satu halaman dari baris yang sudah diperiksa. Untuk email ke koordinator, ambil tiga hal saja dari draf itu. Apa yang sudah pasti, siapa yang masih harus dihubungi dan kapan jawabannya dibutuhkan?' },
        links: [{label: 'Coba prompt rekap Sheets dan draf email', href: '/prompts/#rekap-workspace'}],
      },
      {
        id: 'drive-2tb', heading: 'Apakah Google Drive 2TB itu kuota pribadi?',
        paragraphs: [
          'Pencarian “Gemini AI Pro Drive 2TB” belum menjelaskan berapa sisa ruang yang bisa kamu pakai. Halaman Google One Indonesia saat panduan ini ditulis mencantumkan 5 TB untuk Google AI Pro. Paket yang ditawarkan langsung oleh Google dan akses yang muncul lewat undangan bisa berbeda. Pada paket keluarga, ruang tambahan dapat dipakai bersama.',
          'Buka menu Penyimpanan di Google One dengan akun penerima. Lihat kapasitas total, pemakaian sendiri, pemakaian bersama bila ada, serta ruang tersisa. Gmail dan Google Foto juga menggunakan penyimpanan Google. Jika kamu perlu ruang tertentu untuk berkas besar, konfirmasi kapasitas dan jenis akses ke CS sebelum membeli.',
          'Untuk arsip kuliah, simpan salinan terpisah dari bahan wawancara dan berkas akhir. Hindari mengunggah rekaman narasumber tanpa izin. Atur akses per folder supaya panitia yang hanya perlu membaca proposal menerima tautan dokumen final saja.',
        ],
        links: [googlePlans, {label: 'Pelajari cara kerja ruang bersama Google One', href: 'https://support.google.com/googleone/answer/9004015?hl=id'}],
      },
      {
        id: 'tiga-bulan', heading: 'Bagi tiga bulan menjadi tiga hasil kerja',
        paragraphs: ['Bulan pertama paling berguna untuk membangun tabel sumber. Di bulan kedua, gunakan kembali formatnya untuk laporan mingguan. Pada bulan ketiga, minta seorang teman menguji apakah ia bisa menemukan sumber sebuah angka tanpa bertanya kepadamu.'],
        bullets: ['Simpan nama penerbit, judul dokumen, URL, nomor halaman dan tanggal akses.', 'Pisahkan catatan pribadi, draf AI dan dokumen yang sudah ditinjau.', 'Sebelum masa akses berakhir, unduh salinan berkas penting dan cek sisa kuota akun.'],
      },
    ],
    faqs: [
      {q:'Bisakah hasil Deep Research langsung dijadikan daftar pustaka?', a:'Buka dan baca sumber aslinya dulu. Periksa penulis, tahun, halaman dan kecocokan isi dengan klaim. Ikuti pedoman penggunaan AI di kampus.'},
      {q:'Mengapa Gemini belum muncul di Docs?', a:'Periksa akun yang sedang masuk, jenis paket dan pengaturan organisasi. Sambil menunggu, kamu bisa memindahkan catatan yang boleh dibagikan ke Docs secara manual.'},
      {q:'Apa yang harus dicek sebelum menyimpan arsip 2 TB?', a:'Periksa ruang tersisa pada akun penerima, pemakaian bersama dan masa aksesnya. Pertahankan salinan cadangan di lokasi lain.'},
    ],
    closingSummary: `Mulai dengan satu pertanyaan riset yang perlu kamu jawab minggu ini. Jika perlu akses tiga bulan, cek varian Invite ${geminiPrice} di almuthi.id/order atau tanyakan ketersediaan lewat Bot WA +62 819-764-2010.`,
    relatedSlugs: [compare, skill, team],
  },
  {
    ...ai, ...publication, slug: compare,
    title: 'ChatGPT Plus vs Gemini AI Pro untuk Bisnis, Konten dan Kerja Harian',
    metaTitle: 'ChatGPT Plus vs Gemini AI Pro untuk Bisnis dan Konten',
    metaDescription: 'Bandingkan ChatGPT Plus dan Gemini AI Pro lewat contoh caption IG, rekap penjualan dan riset produk. Cek durasi, jenis akses dan harga AMC.',
    primaryKeyword: 'ChatGPT Plus vs Gemini AI Pro',
    secondaryKeywords: ['AI untuk bisnis kecil', 'AI untuk konten Instagram', 'harga ChatGPT Plus Private', 'Gemini untuk produktivitas'],
    aiSearchQueries: ['ChatGPT Plus atau Gemini AI Pro untuk UMKM?', 'AI mana yang cocok untuk menulis caption IG?', 'Apa beda biaya ChatGPT Plus dan Gemini selama tiga bulan?'],
    excerpt: 'Bayangkan kamu punya waktu setengah jam sebelum toko buka. Ada foto produk yang belum punya caption, rekap pesanan kemarin dan email pemasok yang perlu dibalas. Mana yang biasanya paling lama selesai? Jawabannya lebih berguna untuk memilih langganan AI daripada daftar fitur yang panjang.',
    quickAnswer: 'Coba ChatGPT Plus jika sebagian besar waktumu habis untuk menguji beberapa versi tulisan atau membedah file penjualan. Coba Gemini AI Pro jika bahan kerja sudah tersebar di Gmail, Docs dan Sheets. Ukur waktu sampai hasil siap dipakai, termasuk waktu mengoreksi jawaban.',
    quickFacts: [
      {label:'ChatGPT Plus Private', value: chatPrice + ' untuk satu bulan'},
      {label:'Gemini AI Pro Invite', value: geminiPrice + ' untuk tiga bulan'},
      {label:'Bahan uji',value:'Satu brief produk dan satu tabel transaksi anonim'},
      {label:'Ukuran keberhasilan',value:'Waktu revisi, ketepatan angka dan kemudahan berbagi hasil'},
    ],
    readTimeMinutes: 4, coverImage: '/showcase/ai-productivity-gallery.webp', coverImageAlt: 'Kumpulan aplikasi AI untuk menulis dan menganalisis data',
    serviceLogo: services.chatgpt.logo, botKeyword: 'chatgpt', botCommandHint: 'chatgpt',
    sections: [
      {
        id: 'uji-caption', heading: 'Uji pertama, dua caption dari satu foto',
        paragraphs: [
          'Ambil contoh toko tas yang akan mengunggah foto model selempang. Bahannya kanvas, tali bisa diatur dan ukuran bagian dalamnya 22 × 15 cm. Seorang pembeli bertanya apakah buku catatan ukuran A5 bisa masuk. Foto sendiri belum cukup untuk menjawabnya karena lebar bukaan tas belum diketahui.',
          'Berikan brief yang sama ke kedua asisten. “Tulis dua caption IG, masing-masing maksimal 60 kata. Versi pertama buka dengan pertanyaan pembeli. Versi kedua mulai dari situasi berangkat kuliah. Gunakan hanya spesifikasi yang tersedia. Sebutkan hal yang harus saya ukur dulu sebelum menjawab pembeli.”',
          'Perhatikan apakah ada yang langsung menjanjikan buku pasti muat. Kalau iya, coret klaim itu. Uji satu putaran revisi dengan meminta kalimat tadi diganti ajakan untuk melihat foto bagian dalam. ChatGPT Plus bisa kamu coba untuk percakapan revisi seperti ini. Kalau brief merek sudah rapi di Docs, bandingkan juga berapa langkah yang bisa dihemat saat menyunting di sana dengan Gemini.',
        ],
        links: [{label:'Baca fitur dan batas penggunaan ChatGPT Plus',href:'https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus'}],
      },
      {
        id: 'uji-data', heading: 'Uji kedua, cari angka yang berpotensi menyesatkan',
        paragraphs: [
          'Siapkan salinan tabel dengan tiga baris contoh dan hilangkan semua identitas pelanggan. Di ChatGPT, coba unggah salinan CSV jika fitur analisis tersedia. Di Gemini, coba kerjakan dari Sheets jika akunmu mendukung. Minta keduanya menghitung unit yang benar-benar terjual dan menuliskan aturan perhitungannya.',
        ],
        table: {
          caption:'Contoh pesanan satu hari', headers:['Pesanan','Unit','Status'],
          rows:[['A','3','Lunas'],['B','2','Dibatalkan'],['C','4','Lunas, 1 unit diretur']],
        },
        callout: {title:'Kunci jawaban untuk mengecek hasil',body:'Enam unit bersih. Tiga dari A dan tiga dari C. Jika jawaban menunjukkan sembilan, semua pesanan ikut dijumlahkan. Jika tujuh, retur belum dikurangi. Minta rumus atau langkah hitung supaya kesalahan mudah ditemukan.'},
      },
      {
        id: 'uji-rutinitas', heading: 'Uji ketiga, berapa lama sampai bisa dikirim?',
        paragraphs: [
          'Salin catatan singkat pemasok yang sudah disamarkan. Misalnya, warna hitam siap Jumat dan warna biru masih menunggu kepastian. Minta ringkasan untuk tim gudang serta jawaban untuk pembeli. Dua penerima ini butuh informasi yang berbeda. Tim gudang perlu tahu barang yang perlu disiapkan. Pembeli cukup tahu kapan ada kabar lanjutan.',
          'Nyalakan pencatat waktu sejak kamu membuka bahan pertama sampai pesan siap ditinjau. Catat berapa kali kamu harus berpindah aplikasi, menghapus janji yang mengada-ada atau memulihkan format tabel. Ulangi di hari berbeda. Untuk toko yang banyak mengurus email, selisih dua menit per balasan bisa lebih berarti daripada variasi gaya tulisan.',
        ],
        links:[googlePlans],
      },
      {
        id:'biaya',heading:'Samakan periode saat membandingkan harga',
        paragraphs:[
          `Di katalog AMC, harga reguler ChatGPT Plus Private adalah ${chatPrice} untuk satu bulan. Gemini AI Pro Invite tercantum ${geminiPrice} untuk tiga bulan. Perbedaan jenis akses ikut menentukan pilihan, terutama bila akun perlu dipakai untuk pekerjaan kantor.`,
          `Untuk simulasi tiga bulan, tiga pembelian ChatGPT Plus Private menjadi ${rp(services.chatgpt.regular * 3)} jika harga tidak berubah. Satu pembelian Gemini AI Pro Invite mencakup periode yang sama. Ini hitungan anggaran berdasarkan katalog AMC. Periksa ketersediaan dan ketentuan perpanjangan sebelum mengandalkannya untuk jadwal kerja.`,
          'Kalau mayoritas koreksi terjadi saat menyiapkan data, rapikan format tabel dulu. Ulangi tes dengan alat yang sudah kamu punya. Bayar langganan tambahan setelah kamu tahu bagian kerja mana yang terbantu dan siapa yang akan memakainya.',
        ],
        links:[{label:'Lihat varian ChatGPT di AMC',href:detail({slug:'chatgpt'})},{label:'Lihat varian Gemini di AMC',href:detail({slug:'gemini'})},calculator],
      },
    ],
    faqs:[
      {q:'Mana yang cocok untuk admin Instagram?',a:'Coba brief yang sama untuk caption, respons komentar dan balasan pertanyaan stok. Pilih yang hasilnya paling sedikit memerlukan koreksi fakta dan gaya bahasa.'},
      {q:'Haruskah usaha kecil membeli keduanya?',a:'Mulai dengan satu alat untuk tugas yang paling sering muncul. Tambahkan alat kedua jika ada pekerjaan penting yang masih sulit diselesaikan dan anggarannya masuk.'},
      {q:'Bolehkah memakai data pembeli asli untuk tes?',a:'Gunakan tabel contoh. Hapus nama, alamat, nomor telepon, nomor pesanan asli dan catatan pembayaran. Ikuti kebijakan pemrosesan data di tempat kerja.'},
    ],
    closingSummary:'Simpan hasil uji dan hitung waktu revisi selama seminggu. Untuk memeriksa varian yang tersedia, buka almuthi.id/order atau hubungi Bot WA +62 819-764-2010.',
    relatedSlugs:[gemini,skill,team],
  },
  {
    ...ai, ...publication, slug: skill,
    title:'Cara Pakai Agent Skill .md Gratis untuk Copywriting UMKM, Riset dan Kerja Harian',
    metaTitle:'Cara Pakai Agent Skill .md Gratis untuk UMKM dan Riset',
    metaDescription:'Salin atau unduh Agent Skill .md gratis dari AMC. Ikuti contoh menulis caption IG, mengecek sumber riset dan menata pekerjaan mingguan.',
    primaryKeyword:'cara pakai Agent Skill .md gratis',
    secondaryKeywords:['skill copywriting UMKM','template prompt Instagram','Markdown untuk AI','asisten riset skripsi'],
    aiSearchQueries:['Apa itu file Agent Skill .md?', 'Bagaimana cara memakai skill copywriter di ChatGPT?', 'Di mana unduh skill Markdown gratis untuk riset?'],
    excerpt:'Setiap kali ada varian baru, admin toko mengetik ulang pesan panjang. “Tolong jangan sebut stok terbatas. Pakai sapaan Kak. Cek ukuran dulu. Tanyakan kalau harga belum ada.” Besok, saat produk berganti, instruksi yang sama diketik dari awal lagi. Bagian yang berulang itulah yang bisa disimpan dalam satu file .md.',
    quickAnswer:'Buka koleksi AMC, pilih Agent Skill, lalu baca pratinjaunya. Salin isi Markdown ke chat baru atau lampirkan file ke agen yang mendukungnya. Tambahkan fakta untuk pekerjaan hari ini dan periksa draf sebelum dipakai. Lima file AMC bisa diunduh gratis.',
    quickFacts:[
      {label:'Format',value:'Markdown (.md), bisa dibuka dengan editor teks'},
      {label:'Cara tercepat',value:'Salin Isi .md lalu tempel ke percakapan baru'},
      {label:'Untuk toko online',value:'Copywriter UMKM dan Perencana konten 30 hari'},
      {label:'Untuk kuliah',value:'Pendamping riset skripsi'},
    ],
    readTimeMinutes:4,coverImage:'/showcase/amc-ecosystem-gallery.webp',coverImageAlt:'Koleksi alat dan panduan digital Al Muthi Creative',
    serviceLogo:'/logo-amc.webp',botKeyword:'menu',botCommandHint:'menu',
    sections:[
      {
        id:'mulai',heading:'Pilih cara pakai yang sesuai aplikasi',
        paragraphs:[
          'File Markdown berisi teks dengan judul, daftar dan langkah kerja. Sebuah skill bisa memuat pertanyaan yang harus diajukan, informasi yang boleh dipakai dan format hasil akhir. Simpan aturan yang jarang berubah di file itu. Harga, jadwal kirim dan stok terbaru cukup kamu berikan saat memulai pekerjaan.',
          'Di halaman Prompt & Skill AMC, pilih kategori skill dan buka “Pratinjau .md”. Periksa seluruh instruksi, termasuk tautan yang tercantum. Untuk ChatGPT atau Gemini, pilih “Salin Isi .md”, tempel ke chat baru, lalu tulis tugas di bawahnya. Instruksi yang ditempel berlaku sebagai konteks percakapan tersebut.',
          'Jika menggunakan agen yang bisa membaca folder kerja, pilih “Unduh .md” dan simpan di folder yang mudah ditemukan. Minta agen membaca nama file itu sebelum mulai. Untuk aplikasi yang mendukung format Agent Skills, ikuti petunjuk lokasi dari aplikasi, buat folder dengan nama yang sesuai dan simpan instruksi sebagai SKILL.md. Pertahankan bagian name dan description di awal file.',
        ],
        links:[prompts,{label:'Baca spesifikasi format Agent Skills',href:'https://agentskills.io/specification'}],
      },
      {
        id:'caption',heading:'Latihan copywriting untuk toko kue',
        paragraphs:[
          'Pakai file Copywriter UMKM. Misalnya, ada pembeli yang bertanya apakah satu stoples kue cukup untuk dibagikan kepada delapan rekan kantor. Pemilik toko tahu berat bersih dan ukuran stoples, tetapi belum menghitung jumlah keping. Berikan batasan ini supaya asisten tidak menebak porsinya.',
          'Tempel tugas berikut setelah isi skill. “Buat dua caption untuk kukis cokelat 250 gram dalam stoples. Pesanan masuk lewat DM Instagram. Pembeli sering bertanya jumlah keping untuk dibagi di kantor. Aku belum punya angka pastinya. Tanyakan informasi yang kurang dulu. Jangan menjanjikan jumlah porsi.”',
          'Jika muncul pembuka “Pasti cukup untuk satu tim”, kembalikan ke fakta yang ada. Coba “Mau bagi kukis saat rapat? Kirim jumlah teman yang ikut lewat DM, nanti kami bantu cek isi stoples sebelum kamu pesan.” Pastikan admin memang bisa mengecek isinya sebelum menggunakan kalimat itu.',
        ],
        callout:{title:'Cara membandingkan dua pembuka',body:'Gunakan foto, isi utama dan ajakan yang sama. Catat berapa chat yang menanyakan ukuran atau cara pesan per 100 kunjungan profil. Simpan jam unggah dan sumber kunjungan supaya kamu bisa menjelaskan perbedaan hasil.'},
        links:[{label:'Buka skill Copywriter UMKM',href:'/prompts/#amc-umkm-copywriter'}],
      },
      {
        id:'riset',heading:'Ubah pertanyaan riset menjadi tabel bukti',
        paragraphs:[
          'Misalnya kamu ingin tahu apakah foto kemasan membantu pembeli memahami ukuran produk. Buka Pendamping riset skripsi, lalu berikan pertanyaan, metode yang direncanakan dan kutipan yang sudah kamu baca. Samarkan identitas responden sebelum membagikan catatan.',
          'Minta tabel dengan kolom klaim, kutipan, halaman, metode dan keterbatasan. Untuk klaim tanpa dukungan, minta sel bukti dibiarkan kosong. Jika artikel hanya mengukur kesukaan terhadap warna kemasan, jangan memakainya sebagai bukti bahwa pembeli memahami ukuran.',
          'Buka kembali artikel asli dan cocokkan halaman. Jika belum punya bahan bacaan, minta daftar kata kunci beserta kriteria pemilihan sumber. Langkah itu bisa kamu ulang saat topik penelitian berubah.',
        ],
        links:[{label:'Gunakan Pendamping riset skripsi',href:'/prompts/#amc-skripsi-riset-asisten'}],
      },
      {
        id:'ritme',heading:'Jadikan revisi hari ini bekal minggu depan',
        paragraphs:[
          'Setiap Jumat, ambil satu draf yang paling banyak direvisi. Tandai penyebab revisinya. Jika tanggal kirim keliru, tambahkan pertanyaan tentang jadwal di bagian awal. Jika tulisan terlalu formal, beri satu contoh sapaan yang disukai pelanggan. Simpan salinan versi sebelumnya agar perubahan mudah dibandingkan.',
          `Uji lagi instruksi itu dengan produk berbeda. Mulai dari aplikasi yang sudah kamu pakai. File skill tetap gratis. Bila kamu memerlukan fitur akun tambahan, salah satu pilihan di katalog adalah Gemini AI Pro Invite ${geminiPrice} untuk tiga bulan.`,
        ],
        links:[{label:'Coba Perencana konten 30 hari',href:'/prompts/#amc-content-calendar-30d'}],
      },
    ],
    faqs:[
      {q:'Apakah saya harus bisa coding?',a:'Tidak. Buka file dengan editor teks, baca instruksinya dan salin bagian yang dibutuhkan ke percakapan.'},
      {q:'Kenapa hasilnya berbeda saat chat baru dibuka?',a:'Riwayat, lampiran dan instruksi yang tersedia bisa berbeda. Tempel kembali skill dan berikan contoh keluaran yang sudah disetujui.'},
      {q:'Bisa dipakai bersama admin lain?',a:'Simpan satu salinan yang boleh dibaca tim. Beri tanggal perubahan dan keluarkan nomor pribadi, data pelanggan serta catatan internal yang sensitif.'},
    ],
    closingSummary:'Coba satu file untuk tugas yang berulang besok pagi. Koleksinya gratis tanpa pembelian. Jika perlu melihat pilihan akun AI, katalog tersedia di almuthi.id/order dan Bot WA +62 819-764-2010.',
    relatedSlugs:[team,compare,gemini],
  },
  {
    ...publication, slug:team,category:'panduan-amc',categoryLabel:'Panduan & Promo AMC',
    title:'Paket Tools AI dan Desain Hemat untuk Tim EO, UMKM dan Startup',
    metaTitle:'Paket Tools AI dan Desain untuk EO, UMKM dan Startup',
    metaDescription:'Susun anggaran AI, Canva, CapCut dan Zoom per peran. Coba kalkulator Paket Tim AMC untuk EO, UMKM, startup, studio dan panitia kampus.',
    primaryKeyword:'paket tools AI dan desain untuk tim',
    secondaryKeywords:['paket AI untuk EO','Canva Pro untuk UMKM','biaya tools startup','kalkulator paket tim'],
    aiSearchQueries:['Bagaimana menghitung biaya aplikasi tim kecil?', 'Berapa anggaran Canva dan Zoom untuk panitia?', 'Bagaimana cara mengajukan satu invoice untuk beberapa layanan?'],
    excerpt:'Di grup panitia ada dua belas orang. Yang membuat poster hanya dua, pembawa acara tidak mengedit desain, dan rapat daring dipandu satu koordinator. Kalau semua nama langsung dikalikan harga semua aplikasi, anggaran membengkak sebelum acara berjalan.',
    quickAnswer:`Hitung slot per layanan berdasarkan peran aktif. Di AMC, contoh paket EO dengan satu Gemini AI Pro, satu Canva Pro dan satu Zoom Pro berjumlah ${rp(packages.eo.total)} pada pembelian awal. Ganti jumlah slot di kalkulator lalu ajukan satu invoice ke CS.`,
    quickFacts:[
      {label:'EO dan panitia',value:rp(packages.eo.total)+' untuk proposal, desain dan rapat'},
      {label:'Konten UMKM',value:rp(packages.umkm.total)+' untuk naskah, desain dan penyuntingan'},
      {label:'Startup dan developer',value:rp(packages.dev.total)+' untuk dua layanan AI'},
      {label:'Organisasi kampus',value:rp(packages.kampus.total)+' untuk desain dan rapat'},
    ],
    readTimeMinutes:5,coverImage:'/showcase/creative-studio-gallery.webp',coverImageAlt:'Perangkat kerja kreatif untuk desain dan penyuntingan konten tim',
    serviceLogo:'/logo-amc.webp',botKeyword:'menu',botCommandHint:'menu',
    sections:[
      {
        id:'kebutuhan',heading:'Mulai dari orang yang membuka aplikasinya',
        paragraphs:[
          'Minta setiap koordinator menyebut satu hasil kerja yang harus selesai dalam empat minggu. Untuk setiap hasil, catat nama penanggung jawab, tanggal mulai, tanggal serah terima dan alat yang sudah tersedia. Pisahkan orang yang perlu mengedit dari orang yang hanya meninjau hasil ekspor.',
          'Contohnya, penanggung jawab sponsor memerlukan draf proposal pada pekan pertama. Divisi publikasi mulai bekerja pada pekan kedua dan host baru perlu membuka rapat menjelang acara. Tanggal aktivasi yang sama bisa membuat akses host berakhir sebelum hari pelaksanaan. Beri tahu CS jika jadwal tiap peran berbeda.',
        ],
        links:[calculator],
      },
      {
        id:'rincian',heading:'Bandingkan empat susunan awal',
        paragraphs:[
          'Semua contoh memakai harga reguler AMC dan satu slot untuk setiap layanan yang tercantum. Durasi dihitung sejak masing-masing akses aktif. Kolom terakhir menunjukkan jumlah pembelian awal. Untuk menyusun biaya bulanan, tulis dulu tanggal perpanjangan setiap baris.',
        ],
        table:{
          caption:'Rincian paket yang dapat diubah di kalkulator',
          headers:['Tim','Varian dan durasi','Total awal'],
          rows:Object.values(packages).map(p=>[p.name,p.items.map(i=>i.name+' ('+i.variant+') '+rp(i.regular)).join(', '),rp(p.total)]),
        },
        links:[{label:'Atur layanan dan jumlah slot',href:'/paket-tim/#layanan'}],
      },
      {
        id:'contoh-eo',heading:'Contoh RAB untuk EO dengan dua desainer',
        paragraphs:[
          `Ambil paket EO, lalu ubah Canva Pro dari satu menjadi dua slot. Hitungannya menjadi ${geminiPrice} untuk Gemini, ${rp(services.canva.regular * 2)} untuk dua Canva dan ${rp(services.zoom.regular)} untuk Zoom. Totalnya ${rp(packages.eo.total + services.canva.regular)}. Jika tempat acara sudah menyediakan host, hilangkan Zoom sehingga tersisa ${rp(packages.eo.total + services.canva.regular - services.zoom.regular)}.`,
          'Untuk BEM, HIMA atau UKM, cek fasilitas kampus sebelum mengajukan RAB. Tanyakan apakah akun rapat bisa dipinjam saat gladi dan hari acara. Pastikan kapasitas peserta cukup. Simpan bukti persetujuan peminjaman bersama catatan anggaran supaya pengurus berikutnya bisa menelusuri keputusan itu.',
        ],
        links:[{label:'Salin contoh prompt rundown dan RAB',href:'/prompts/#rundown-rab'}],
      },
      {
        id:'umkm-studio',heading:'Sesuaikan paket UMKM dengan cara produksi konten',
        paragraphs:[
          'Bila admin hanya mengganti foto dan harga di katalog, minta desainer menyiapkan satu berkas induk. Uji apakah admin bisa menuntaskan satu minggu unggahan dengan templat yang ada. Tambahkan alat edit video jika jadwal konten memang mengharuskannya.',
          `Studio atau agency kecil bisa memulai dari susunan yang sama. Jika desainer perlu mengolah berkas sumber Adobe, biaya satu slot Adobe Creative Cloud satu bulan adalah ${rp(services.adobe.regular)}. Mengganti CapCut dengan Adobe pada contoh UMKM menghasilkan total awal ${rp(packages.umkm.total - services.capcut.regular + services.adobe.regular)}. Pastikan format berkas yang diminta sudah jelas sebelum memutuskan.`,
        ],
        links:[prompts],
      },
      {
        id:'startup',heading:'Tentukan batas akses untuk tim startup',
        paragraphs:[
          'Preset Startup/Dev memasangkan ChatGPT Plus Private dan Claude Pro Sharing. Kedua label itu menjelaskan varian di katalog. Untuk pekerjaan yang memerlukan pengaturan anggota organisasi, kontrol admin atau persyaratan kerahasiaan tertentu, cek kecocokan lisensi dengan penyedia dan penanggung jawab internal terlebih dahulu.',
          'Coba satu tugas dengan data fiktif, misalnya menulis kriteria penerimaan fitur keranjang. Minta contoh perilaku ketika jumlah barang nol, stok berubah atau koneksi terputus. Kalau satu alat sudah cukup untuk menyusun spesifikasi dan daftar pengujian, keluarkan alat kedua. Hindari memasukkan kode internal dan data pengguna ke akun bersama.',
        ],
      },
      {
        id:'invoice',heading:'Kirim rincian yang mudah diperiksa bendahara',
        paragraphs:[
          'Di kalkulator, tekan “Konsultasi Paket via CS WhatsApp”. Periksa jumlah, varian dan subtotal di draf chat. Tambahkan nama organisasi, tanggal mulai dan kebutuhan dokumen. Jangan kirim sandi atau kode verifikasi. Setelah ada konfirmasi, cocokkan invoice dengan daftar yang disetujui tim.',
        ],
        bullets:['Catat satu penanggung jawab untuk tiap akses.', 'Simpan invoice dan tautan ketentuan garansi bersama RAB.', 'Beri pengingat sebelum jatuh tempo. Tinjau kembali siapa yang masih membutuhkan akses.'],
        links:[calculator,{label:'Cek syarat akses dan garansi AMC',href:'https://snk.almuthi.id'}],
      },
    ],
    faqs:[
      {q:'Apakah tiap anggota perlu semua aplikasi?',a:'Hitung sesuai tugas, izin penggunaan dan jumlah orang yang perlu akses. Orang yang hanya membaca PDF hasil ekspor biasanya cukup menerima dokumennya.'},
      {q:'Apakah harga di kalkulator sudah dipotong diskon reseller?',a:'Kalkulator menjumlahkan harga reguler tiap varian. Tanyakan persyaratan reseller secara terpisah jika tujuanmu menjual kembali.'},
      {q:'Bagaimana jika masa aktif tiap aplikasi berbeda?',a:'Buat kalender perpanjangan per layanan. Sebelum membayar, cocokkan tanggal mulai dan tanggal selesai dengan jadwal kerja masing-masing pengguna.'},
    ],
    closingSummary:'Untuk satu invoice tim, gunakan ringkasan kalkulator dan lanjutkan ke CS. Untuk pesanan satuan, cek almuthi.id/order atau Bot WA +62 819-764-2010.',
    relatedSlugs:[skill,compare,gemini],
  },
];
