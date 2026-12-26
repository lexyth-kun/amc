// Isi unik halaman produk. Aturan pemakaian dan garansi mengikuti S&K resmi (site.ts `terms`); perbarui bersama.
export interface Guide { about:string; fit:string[]; faq:[string,string][] }
export const guides: Record<string,Guide> = {
  vpnhma:{
    about:'Hide My Ass (HMA) adalah aplikasi VPN. Sebelum memilih paket, cek apakah aplikasi tersedia untuk sistem operasi perangkatmu.',
    fit:['Pengguna HMA yang ingin membandingkan masa aktif dan harga paket','Pengguna yang sudah mengecek dukungan aplikasi di perangkatnya'],
    faq:[['Apakah satu akun bisa dipakai di beberapa perangkat?','Jumlah akun dan batas perangkat adalah dua hal berbeda. Konfirmasi batas perangkat ke CS sebelum memesan.']]},
  pandavpn:{
    about:'Panda VPN menyediakan koneksi melalui server VPN. Pilih masa akses sesuai kebutuhan dan pastikan aplikasi yang terpasang adalah Panda VPN.',
    fit:['Pengguna Panda VPN yang ingin membeli akses bulanan','Pengguna yang sudah mencocokkan aplikasi dan metode aktivasi dengan CS'],
    faq:[['Bagaimana cara memilih paket Panda VPN di Web Shop?','Buka kategori aplikasi, cari Panda VPN, lalu cocokkan nama paket dan durasinya sebelum membayar.']]},
  chatgpt:{
    about:'ChatGPT adalah asisten AI dari OpenAI untuk menulis, merangkum, menerjemahkan, menganalisis berkas, dan membantu coding. Paket Go cocok untuk pemakaian harian yang ringan, sedangkan Plus memberi batas pemakaian lebih longgar dan pilihan model yang lebih lengkap.',
    fit:['Go Sharing untuk tugas ringan dengan biaya terkecil','Plus Sharing untuk fitur Plus tanpa perlu akun sendiri','Plus Private untuk pekerjaan rutin dan riwayat obrolan yang terpisah'],
    faq:[['Apa beda ChatGPT Plus Sharing dan Private?','Sharing dipakai bersama pembeli lain, jadi batas pesannya ikut terbagi dan riwayat obrolan bisa terlihat. Private hanya untuk satu pembeli. Jangan unggah dokumen rahasia di akun Sharing.'],
      ['Berapa perangkat yang boleh dipakai?','Gunakan satu perangkat aktif dalam satu waktu dan jangan mengganti email, sandi, atau pengaturan langganan akun.'],
      ['Bagaimana garansi ChatGPT Plus Private?','Garansinya mengikuti metode penagihan akun. Tanyakan metodenya ke CS sebelum membayar, lalu cocokkan dengan aturan ChatGPT di halaman S&K.']]},
  claude:{
    about:'Claude adalah asisten AI dari Anthropic yang banyak dipakai untuk membaca dokumen panjang, menyusun tulisan, dan meninjau kode. Paket Pro memberi jatah pemakaian lebih besar daripada akun gratis.',
    fit:['Penulis dan peneliti yang mengolah dokumen panjang','Developer yang perlu bantuan meninjau dan merapikan kode','Mahasiswa yang menyusun kerangka dan ringkasan bacaan'],
    faq:[['Apakah Claude Pro Sharing cocok untuk kerja harian?','Cocok untuk pemakaian sedang. Jatah pesannya dibagi dengan pengguna lain, jadi pada jam sibuk kamu mungkin perlu menunggu jatah pulih.'],
      ['Apakah obrolan di akun Sharing bersifat pribadi?','Tidak sepenuhnya, karena akunnya dipakai bersama. Jangan membuka atau menghapus obrolan orang lain, dan hindari memasukkan data pribadi atau rahasia pekerjaan.']]},
  gemini:{
    about:'Gemini adalah AI dari Google yang terhubung dengan layanan Google seperti Docs, Gmail, dan Drive. Di AMC, akses Gemini diberikan lewat undangan ke email Google milikmu, jadi kamu tetap memakai akun sendiri.',
    fit:['Pengguna Google Workspace yang ingin AI di akun sendiri','Kreator yang membuat gambar dan video dengan alat AI Google','Pelajar dan pekerja yang perlu riset serta rangkuman'],
    faq:[['Apa syarat email untuk undangan Gemini?','Gunakan email Google aktif yang memenuhi syarat undangan. Cek keanggotaan dan batas pindah grup keluarga lebih dulu, periksa folder spam, lalu terima undangan dalam 24 jam.'],
      ['Apa beda Gemini AI Pro dan Ultra?','Ultra adalah tingkat di atas Pro dengan batas pemakaian lebih besar. Bandingkan juga garansinya, karena paket Ultra tersedia dalam pilihan Full Garansi dan No Garansi.'],
      ['Apakah saya perlu memberikan sandi Google?','Tidak. Undangan dikirim ke alamat emailmu. Jangan pernah mengirim sandi atau kode OTP Google ke siapa pun.']]},
  supergrok:{
    about:'Grok adalah asisten AI dari xAI untuk tanya jawab, riset topik yang sedang ramai, dan pembuatan gambar. Paket berbayarnya memberi batas pemakaian yang lebih besar daripada versi gratis.',
    fit:['Pengguna yang mengikuti topik hangat di media sosial','Kreator yang mencari ide konten dengan cepat'],
    faq:[['Kapan Grok AI tersedia lagi di AMC?','Tanggalnya belum bisa dipastikan. Info stok dibagikan di Channel Telegram @infoamc0. Selama stok habis, bandingkan dulu ChatGPT, Claude, atau Gemini di katalog.']]},
  discord:{
    about:'Discord Nitro adalah langganan Discord untuk emoji lintas server, unggahan berkas lebih besar, kualitas streaming lebih tinggi, dan bonus untuk boost server.',
    fit:['Anggota komunitas dan gamer yang aktif di banyak server','Admin yang ingin mendukung server dengan boost'],
    faq:[['Bagaimana jika kode Nitro gagal ditukar?','Kode hanya bisa dipakai sekali. Rekam layar secara utuh saat menukar kode pertama kali, lalu kirim rekamannya ke CS jika gagal.']]},
  zoom:{
    about:'Zoom Pro menghilangkan batas 40 menit pada rapat grup di akun gratis. Paket ini berguna untuk kelas daring, seminar, wawancara, dan rapat klien yang berlangsung lama.',
    fit:['Guru dan panitia yang mengadakan kelas atau webinar','Tim kecil yang rutin rapat dengan klien','Kebutuhan satu acara dengan paket 14 hari'],
    faq:[['Apakah masa aktif Zoom 30 hari berjalan penuh?','Ya, tetapi paket bulanan diperpanjang setiap dua minggu. Simpan invoice dan hubungi CS bila status Pro berubah di tengah masa aktif.'],
      ['Kapan sebaiknya memesan untuk sebuah acara?','Pesan beberapa jam sebelumnya, lalu uji ruang rapat, audio, dan berbagi layar. Pesanan diproses admin pada jam layanan 08.00 sampai 22.00 WIB.']]},
  gdrive:{
    about:'Paket Google Drive menambah ruang penyimpanan 1 TB untuk foto, video, dan arsip kerja. Akses bisa dipakai di maksimal dua perangkat.',
    fit:['Kreator yang menyimpan berkas mentah foto dan video','Pengguna yang ruang gratisnya sudah penuh'],
    faq:[['Apa arti Lifetime pada paket Google Drive?','Lifetime berarti paket tidak punya tanggal akhir yang ditentukan. Garansinya tetap terbatas, yaitu Backfree selama 1 bulan. Karena itu, selalu simpan salinan berkas penting di tempat lain.']]},
  gmail:{
    about:'Gmail Fresh adalah akun Gmail baru yang siap dipakai, misalnya untuk memisahkan email toko, mendaftar aplikasi kerja, atau menguji alur pendaftaran.',
    fit:['Pemilik usaha yang memisahkan email pribadi dan toko','Tim yang membutuhkan email khusus untuk satu proyek'],
    faq:[['Sampai kapan garansi Gmail Fresh berlaku?','Garansi hanya mencakup login pertama pada hari pembelian. Segera login, ganti sandi, lalu pasang nomor dan email pemulihan milikmu.']]},
  getcontact:{
    about:'GetContact menampilkan nama yang dipakai orang lain untuk menyimpan sebuah nomor telepon. Versi premium membuka fitur yang dibatasi di versi gratis dan membantu mengenali panggilan dari nomor asing.',
    fit:['Penjual yang memeriksa nomor calon pembeli','Pengguna yang sering menerima panggilan tidak dikenal'],
    faq:[['Nomor mana yang dipakai untuk aktivasi GetContact?','Nomor harus aktif dan sama dengan WhatsApp. Setelah aktivasi manual, nomor tidak bisa diganti. Garansi Backfree berlaku 25 hari.']]},
  scribd:{
    about:'Scribd adalah perpustakaan digital berisi dokumen, buku, dan buku audio. Langganan premium membuka akses baca penuh dan unduhan sesuai ketentuan Scribd.',
    fit:['Mahasiswa yang mencari referensi tugas','Pembaca buku dan buku audio'],
    faq:[['Berapa perangkat untuk paket Scribd?','Maksimal dua perangkat selama masa aktif. Unduh dan simpan catatan yang kamu perlukan sebelum paket berakhir.']]},
  adobe:{
    about:'Adobe Creative Cloud All Apps mencakup lebih dari 20 aplikasi, termasuk Photoshop, Illustrator, Premiere Pro, dan After Effects. Pilih durasi sesuai lama proyek.',
    fit:['Desainer grafis dan ilustrator','Editor video dan motion designer','Siswa DKV yang mengerjakan proyek lintas aplikasi'],
    faq:[['Apa beda Adobe Creative Cloud dan Adobe Express?','Creative Cloud berisi aplikasi desktop lengkap untuk produksi profesional. Adobe Express adalah alat desain cepat berbasis template dan dijual sebagai paket terpisah.'],
      ['Durasi mana yang paling hemat?','Hitung harga per bulan dari tabel paket. Ambil durasi panjang hanya jika kamu yakin memakainya terus, dan simpan berkas proyek di penyimpanan sendiri.']]},
  'adobe-express':{
    about:'Adobe Express adalah alat desain berbasis template untuk poster, konten media sosial, dan video pendek. Kamu bisa bekerja dari browser atau ponsel tanpa memasang aplikasi berat.',
    fit:['UMKM yang membuat konten promosi sendiri','Guru dan siswa yang menyiapkan poster atau presentasi'],
    faq:[['Apakah Adobe Express sudah termasuk Photoshop?','Tidak. Paket ini hanya untuk Adobe Express. Untuk Photoshop, Illustrator, atau Premiere Pro, pilih Adobe Creative Cloud.']]},
  canva:{
    about:'Canva Pro membuka template, foto, dan font premium, penghapus latar, serta pengubah ukuran desain. Di AMC, pilihannya dibedakan menurut peran: Head mengelola tim, sedangkan Member bergabung ke tim.',
    fit:['Pro Head untuk pemilik usaha atau kreator yang ingin mengelola tim','Edu Member untuk pengguna yang cukup bergabung','Edu Head untuk pengelola kelas atau komunitas'],
    faq:[['Apa beda Canva Head dan Member?','Head mengelola tim dan mengundang anggota. Member memakai fitur premium di dalam tim tanpa hak mengatur anggota lain.'],
      ['Apakah desain lama tetap ada setelah paket habis?','Simpan desain di folder pribadi dan unduh berkas penting sebelum masa aktif berakhir. Elemen premium dapat meminta lisensi lagi saat diunduh dari akun gratis.']]},
  capcut:{
    about:'CapCut Pro membuka efek, template, dan alat AI premium untuk mengedit video pendek di ponsel maupun komputer. Paket Team memberi akses lewat tim dengan batas 1 sampai 2 perangkat.',
    fit:['Kreator TikTok, Reels, dan Shorts','Admin UMKM yang mengedit video produk','Paket 7 hari untuk satu proyek singkat'],
    faq:[['Lebih baik CapCut Pro 7 hari atau 30 hari?','Pilih 7 hari untuk satu proyek atau mencoba dulu. Pilih 30 hari jika kamu mengunggah video setiap minggu, karena biaya per harinya lebih rendah.'],
      ['Apa yang terjadi jika login di banyak perangkat?','Batasnya 1 sampai 2 perangkat. Melebihi batas dapat menggugurkan garansi, jadi keluar dulu dari perangkat lama sebelum pindah.']]},
  alight:{
    about:'Alight Motion adalah aplikasi motion graphic di ponsel dengan keyframe, efek, dan layer vektor. Versi premium menghilangkan watermark dan membuka efek berbayar.',
    fit:['Pembuat konten jedag-jedug dan motion typography','Siswa yang belajar animasi dari ponsel'],
    faq:[['Bisakah Alight Motion dipindah ke ponsel lain?','Gunakan perangkat yang didaftarkan saat aktivasi. Hubungi CS sebelum mengganti ponsel agar garansi tidak gugur.']]},
  picsart:{
    about:'Picsart adalah editor foto dan kolase dengan stiker, filter, serta alat AI. Versi premium menghilangkan iklan dan membuka aset berbayar.',
    fit:['Pembuat thumbnail dan konten media sosial','Kebutuhan singkat selama satu minggu'],
    faq:[['Berapa perangkat untuk Picsart?','Maksimal dua perangkat. Ekspor hasil edit dalam ukuran penuh sebelum masa 7 hari berakhir.']]},
  meitu:{
    about:'Meitu adalah editor foto untuk retouch wajah, riasan, dan perbaikan gambar. Versi premium membuka filter serta alat retouch yang terkunci.',
    fit:['Pengguna yang sering mengedit foto potret','Penjual kosmetik dan fashion yang merapikan foto'],
    faq:[['Meitu lebih baik dipakai di Android atau iPhone?','Untuk paket AMC, utamakan perangkat Android. Tanyakan ke CS lebih dulu jika kamu memakai iPhone.']]},
  netflix:{
    about:'Netflix Premium adalah tingkat tertinggi Netflix dengan kualitas hingga 4K pada judul dan perangkat yang mendukung. AMC menyediakan profil bersama dan profil pribadi untuk masa aktif satu bulan.',
    fit:['Sharing untuk menonton santai dengan biaya terkecil','Private untuk satu pengguna yang ingin aksesnya terpisah'],
    faq:[['Berapa perangkat untuk satu pembelian Netflix?','Satu perangkat dengan profil dan PIN yang diberikan. Jangan mengubah sandi, PIN, atau pengaturan Netflix Household.'],
      ['Apa yang harus dilakukan saat Netflix meminta verifikasi?','Jangan mencoba berkali-kali. Ambil tangkapan layar, lalu hubungi CS WhatsApp agar dibantu.']]},
  youtube:{
    about:'YouTube Premium menghilangkan iklan, memutar video di latar belakang, menyimpan video untuk offline, dan sudah mencakup YouTube Music.',
    fit:['Penonton harian yang terganggu iklan','Pendengar musik yang ingin satu langganan dengan YouTube Music','Paket 6 bulan untuk pemakaian jangka panjang'],
    faq:[['Bagaimana cara aktivasi YouTube Premium?','Ikuti langkah aktivasi akun Google yang dikirim AMC. Jika memakai undangan Family, cek kelayakan akunmu dan tetap berada di grup selama masa aktif.'],
      ['Paket 30 hari atau 6 bulan?','Paket 6 bulan sedikit lebih hemat per bulan dan tidak perlu diperpanjang berulang. Ambil 30 hari jika kamu baru mencoba. Keduanya bergaransi penuh sesuai durasi.']]},
  spotify:{
    about:'Spotify Premium memutar musik tanpa iklan, mengizinkan lagu dipilih bebas, dan menyimpan playlist untuk didengar offline.',
    fit:['Pendengar musik harian di perjalanan','Pengguna yang ingin mengunduh playlist'],
    faq:[['Berapa perangkat untuk Spotify Premium dari AMC?','Satu perangkat. Jangan mengubah data langganan selama paket aktif.'],
      ['Apakah paket 2 bulan lebih hemat?','Ya, harga per bulannya lebih rendah daripada membeli paket 1 bulan dua kali. Cek harga terbaru di daftar paket.']]},
  applemusic:{
    about:'Apple Music menyediakan katalog lagu tanpa iklan dengan pilihan audio lossless dan Spatial Audio pada perangkat yang mendukung.',
    fit:['Pengguna iPhone, iPad, dan Mac','Pendengar yang mengutamakan kualitas audio'],
    faq:[['Apa arti Head pada paket Apple Music?','Head adalah pemegang utama grup, bukan anggota undangan. Pemakaian dibatasi satu perangkat.']]},
  hbomax:{
    about:'HBO Max memuat serial HBO, film Warner Bros., dan tayangan DC. AMC menyediakan paket Standar dan Premium untuk masa aktif 30 hari.',
    fit:['Standar untuk menonton di ponsel atau laptop','Premium untuk layar besar dan kualitas gambar lebih tinggi'],
    faq:[['Berapa perangkat untuk HBO Max?','Maksimal dua perangkat. Tanyakan ke CS apakah TV-mu didukung sebelum memilih paket Premium.']]},
  primevideo:{
    about:'Prime Video adalah layanan streaming Amazon dengan film, serial, dan tayangan Amazon Original. Paket AMC berlaku satu bulan.',
    fit:['Penonton serial Amazon Original','Pengguna yang ingin layanan streaming berbiaya rendah'],
    faq:[['Bisakah Prime Video dipakai di dua perangkat?','Bisa, maksimal dua perangkat. Gunakan profil yang diberikan dan jangan mengubah data akun.']]},
  viu:{
    about:'Viu berisi drama Korea, variety show, dan tayangan Asia dengan subtitle Indonesia. Versi premium menghilangkan iklan dan membuka episode lebih cepat.',
    fit:['Penggemar drama Korea yang mengikuti episode terbaru','Paket 12 bulan untuk pemakaian rutin'],
    faq:[['Berapa lama garansi Viu Lifetime?','Garansinya Backfree selama 3 bulan, walau paketnya berlabel Lifetime. Bandingkan dengan paket 12 bulan sebelum memilih.'],
      ['Berapa perangkat untuk Viu?','Maksimal dua perangkat dalam masa aktif.']]},
  wetv:{
    about:'WeTV VIP menyediakan drama Tiongkok, anime, dan variety show Asia. Status VIP mengurangi iklan dan membuka episode awal.',
    fit:['Penggemar drama Tiongkok','Penonton yang ingin mengejar satu judul dalam sebulan'],
    faq:[['Berapa perangkat untuk WeTV VIP?','Maksimal dua perangkat. Sebagian episode dengan akses khusus bisa tetap berbayar mengikuti aturan WeTV.']]},
  vidio:{
    about:'Vidio Platinum menayangkan olahraga, siaran TV nasional, dan serial original Indonesia. Paketnya dibedakan menurut perangkat: TV atau ponsel.',
    fit:['Paket TV untuk menonton di layar besar selama setahun','Paket Android dan iOS untuk menonton di ponsel'],
    faq:[['Mengapa garansi paket TV hanya 6 bulan?','Masa aktif dan masa garansi berbeda. Paket TV aktif 1 tahun, tetapi klaim garansi hanya berlaku 6 bulan pertama.'],
      ['Bisakah paket mobile dipakai di TV?','Tidak. Paket 1 bulan khusus Android dan iOS. Pilih paket TV jika ingin menonton di televisi.']]},
  wink:{
    about:'Wink adalah aplikasi penjernih dan retouch video dari pembuat Meitu. Status VIP membuka peningkatan kualitas video dan retouch wajah tanpa batas versi gratis.',
    fit:['Kreator yang memperjelas rekaman ponsel','Kebutuhan retouch video dalam satu minggu'],
    faq:[['Perangkat apa yang disarankan untuk Wink?','Utamakan Android. Siapkan semua video sebelum aktivasi supaya masa 7 hari terpakai maksimal.']]},
  vpnexpress:{
    about:'ExpressVPN mengenkripsi koneksi internet dan menyediakan server di banyak negara. Layanan ini berguna saat memakai Wi-Fi publik di kafe, bandara, atau hotel.',
    fit:['Pekerja jarak jauh yang sering memakai Wi-Fi publik','Pengguna dengan beberapa perangkat'],
    faq:[['Berapa perangkat untuk ExpressVPN?','Hingga lima perangkat. Hindari berganti perangkat berulang dan gunakan VPN sesuai hukum yang berlaku.']]},
  vpnsurfshark:{
    about:'Surfshark adalah VPN untuk mengenkripsi koneksi dan memblokir pelacak. Paket AMC tersedia untuk satu dan dua bulan.',
    fit:['Pengguna satu perangkat yang ingin biaya rendah','Perjalanan singkat dengan banyak jaringan publik'],
    faq:[['Berapa perangkat untuk Surfshark dari AMC?','Satu perangkat, berbeda dari ExpressVPN yang mengizinkan hingga lima.']]},
  'game-mlbb':{
    about:'Diamonds dipakai di Mobile Legends untuk membeli skin, hero, dan emblem. Weekly Diamond Pass memberi Diamonds bertahap selama tujuh hari, sedangkan Twilight Pass membuka hadiah tambahan.',
    fit:['Diamonds satuan untuk kebutuhan sekali beli','Weekly Diamond Pass untuk pemain yang login setiap hari'],
    faq:[['Di mana melihat User ID dan Zone ID Mobile Legends?','Buka profil di dalam game. User ID adalah angka di depan, dan Zone ID adalah angka dalam tanda kurung.'],
      ['Bagaimana jika ID Mobile Legends salah?','Diamonds yang sudah terkirim ke ID yang salah tidak bisa dipindahkan atau dikembalikan. Cocokkan nama pemain sebelum membayar.']]},
  'game-freefire':{
    about:'Diamonds Free Fire dipakai untuk membeli karakter, bundle, dan mengikuti event. Membership Mingguan dan Bulanan memberi Diamonds bertahap kepada pemain yang rutin login.',
    fit:['Diamonds satuan untuk event singkat','Membership untuk pemain harian'],
    faq:[['Data apa yang diperlukan untuk top up Free Fire?','Cukup Player ID yang ada di profil. AMC tidak memerlukan sandi akun gamemu.']]},
  'game-roblox':{
    about:'Robux adalah mata uang Roblox untuk membeli item avatar, game pass, dan akses di dalam game. Paket di AMC tersedia dari 80 sampai 10.000 Robux.',
    fit:['Pemain yang membeli game pass tertentu','Orang tua yang ingin membeli nominal terbatas untuk anak'],
    faq:[['Apa yang harus dicek sebelum membeli Robux?','Cocokkan username dan avatar penerima. Username mirip bisa dimiliki orang lain, dan Robux yang sudah terkirim tidak bisa dipindahkan.']]},
  'game-valorant':{
    about:'Valorant Points atau VP dipakai untuk membeli skin senjata, Battle Pass, dan item di toko Valorant.',
    fit:['Pemain yang mengincar skin di toko harian','Pemain yang membeli Battle Pass setiap act'],
    faq:[['Bagaimana menulis Riot ID yang benar?','Tulis nama lengkap beserta tag, misalnya Nama#TAG. Tag yang salah akan mengarah ke akun orang lain.']]},
  'game-pubg':{
    about:'Unknown Cash atau UC dipakai di PUBG Mobile untuk membeli Royale Pass, outfit, dan skin senjata.',
    fit:['Pemain yang membeli Royale Pass','Pemain yang mengikuti event crate'],
    faq:[['Di mana melihat Player ID PUBG Mobile?','Buka profil pemain. Player ID tertulis di dekat nama karakter. Salin angkanya, jangan diketik ulang.']]},
  'game-genshin':{
    about:'Genesis Crystals dapat ditukar menjadi Primogems di Genshin Impact. Blessing of the Welkin Moon memberi Primogems harian selama 30 hari.',
    fit:['Welkin Moon untuk pemain yang login setiap hari','Genesis Crystals untuk kebutuhan banner terdekat'],
    faq:[['Mengapa server Genshin Impact harus disebut?','UID terikat pada server, misalnya Asia atau America. Server yang salah membuat pesanan gagal atau tertunda.'],
      ['Lebih hemat Welkin Moon atau Genesis Crystals?','Welkin Moon memberi lebih banyak Primogems per rupiah jika kamu login 30 hari penuh. Genesis Crystals lebih cocok bila perlu saat itu juga.']]},
  'game-hok':{
    about:'Tokens dipakai di Honor of Kings untuk membeli skin dan hero. Weekly Card Plus memberi hadiah bertahap selama satu minggu.',
    fit:['Weekly Card Plus untuk pemain harian','Tokens satuan untuk skin tertentu'],
    faq:[['Data apa yang diperlukan untuk Honor of Kings?','Salin UID dari profil pemain dan cocokkan nama akun sebelum membayar.']]},
};
