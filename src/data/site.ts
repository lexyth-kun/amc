export const site = 'https://almuthi.id';
export const shop = 'https://order.almuthi.id';
export const terms = 'https://snk.almuthi.id';
export const refund = 'https://refund.almuthi.id';
// Merchant listing: tanggal katalog berlaku. Majukan priceValidUntil sebelum lewat.
export const offerValidFrom = '2026-12-25';
// Tanggal katalog terakhir disegarkan dengan `npm run catalog:live`.
export const catalogUpdated = '2026-12-25';
export const founder = 'https://adrianmuthi.my.id';
export const priceValidUntil = '2027-12-31';
export const channel = 'https://t.me/infoamc0';
export const wa = 'https://wa.me/6285117120101';
export const phone = '+62 851-1712-0101';
export const admin = 'https://t.me/almuthi_creative';
export const instagram = 'https://www.instagram.com/almuthi_creative';
export const bot = 'https://t.me/AMC_Bluebot';
export const botWA = 'https://wa.me/628197642010';
export const publicGroup = 'https://chat.whatsapp.com/I9SnGv2ytfgEJFVUPP4hrf';
export const nav = [
  ['Produk','/produk/','LayoutGrid'], ['Promo','/flash-sale/','BadgePercent'],
  ['Cara Order','/cara-order/','ListChecks'], ['Blog','/blogs/','BookOpen'],
  ['Prompt & Skill','/prompts/','Sparkles']
];
export const resources = [
  ['Daftar Harga','/harga/','BadgePercent'],['Paket Tim','/paket-tim/','Users'],
  ['S&K & Cek Garansi',terms,'ShieldCheck'], ['Kalkulator Refund',refund,'RefreshCw'],
  ['Channel Telegram',channel,'Send'], ['Grup WhatsApp',publicGroup,'Users'], ['FAQ','/faq/','CircleHelp'], ['Kontak','/kontak/','Headphones']
];
export const contacts = [
  ['CS WhatsApp',phone,wa,'MessageCircle'],['Admin Telegram','@almuthi_creative',admin,'Send'],
  ['Bot Telegram','@AMC_Bluebot',bot,'Send'],['Bot WhatsApp','+62 819-764-2010',botWA,'MessageCircle'],
  ['Channel Telegram','@infoamc0',channel,'Users'],['Grup WhatsApp','Info & order publik',publicGroup,'Users'],['Instagram','@almuthi_creative',instagram,'Globe']
];
export const routes = [
  ['Web Shop','Pilih paket, bayar dengan QRIS, lalu pantau pesanan langsung dari riwayat belanja.',shop,'ShoppingBag','Buka Web Shop'],
  ['Bot Telegram','Buka @AMC_Bluebot dan tekan Start. Ikuti menu untuk memilih layanan dan mendapatkan invoice.',bot,'Send','Mulai di Telegram'],
  ['Bot WhatsApp','Kirim “menu” ke +62 819-764-2010. Pilih produk di chat, lalu ikuti petunjuk pembayaran.',botWA,'MessageCircle','Mulai di WhatsApp']
];
export const steps = [
  ['Pilih paket','Bandingkan harga, durasi, dan garansi. Buka jalur order yang kamu pilih untuk cek stok terakhir.','LayoutGrid'],
  ['Cek data dan bayar','Pastikan email, ID game, atau tautan sudah benar. Pindai QRIS dan bayar sesuai nominal sebelum invoice kedaluwarsa.','QrCode'],
  ['Terima pesanan','Ikuti petunjuk aktivasi di riwayat pesanan atau chat bot. Simpan invoice untuk bantuan dan klaim.','Receipt']
];
export const faq = [
  ['Apakah amc.web.id dan almuthi.id toko yang sama?', 'Ya. Sejak 25 Desember 2026 alamat utama Al Muthi Creative pindah dari amc.web.id ke almuthi.id. Web Shop ada di order.almuthi.id. Pemilik, nomor CS, dan bot tetap sama.'],
  ['Apa bedanya akun sharing, private, dan invite?', 'Sharing dipakai bersama sesuai batas perangkat. Private khusus satu pembeli. Untuk invite, undangan dikirim ke email kamu. Pastikan akun tujuan memenuhi syarat sebelum membayar.'],
  ['Apakah semua paket punya garansi?', 'Cakupan berbeda tiap varian. Pilih paket di katalog untuk melihat catatannya. Pada paket No Garansi, hilangnya akses setelah aktivasi berhasil tidak mendapat penggantian atau refund.'],
  ['Bisa bayar dengan QRIS kapan saja?', 'Ya. QRIS AMC Pay memeriksa pembayaran otomatis selama 24 jam. Waktu pengiriman mengikuti jenis paket dan ketersediaan stok. Pesanan manual menunggu proses admin.'],
  ['Pembayaran berhasil, pesanan belum masuk. Apa yang perlu saya lakukan?', 'Cek status invoice, riwayat pesanan, chat bot, dan folder spam untuk undangan. Jika belum ada pembaruan, kirim kode invoice dan bukti pembayaran ke CS WhatsApp. Jangan bayar dua kali.'],
  ['Bagaimana cara mengajukan klaim atau refund?', 'Hubungi CS dengan nomor invoice, kronologi, dan tangkapan layar kendala. CS akan memeriksa cakupan garansi. Kalkulator refund memberi estimasi berdasarkan sisa masa aktif untuk klaim yang memenuhi syarat.'],
  ['Data apa yang diperlukan untuk top up game?', 'Siapkan ID pemain dan server atau zona sesuai game. Periksa nama pemain sebelum membayar. Item yang sudah terkirim ke ID yang salah tidak dapat dipindahkan.'],
  ['Apa arti refill pada layanan sosmed?', 'Refill adalah pengisian ulang jika jumlah turun dalam periode yang tertulis. Pertahankan akun dan konten publik, jangan ganti username atau membuat pesanan ganda. Paket No Refill tidak mencakup pengisian ulang.'],
  ['Di mana saya bisa mendapatkan promo AMC?', 'Promo berkala dibagikan langsung melalui Bot Telegram @AMC_Bluebot dan Channel Telegram @infoamc0. Harga promo adalah harga akhir dan tidak dapat digabung dengan diskon reseller. Harga di situs ini adalah harga reguler.']
];
export function faqSchema(items = faq) {
  return { '@type':'FAQPage', mainEntity:items.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}})) };
}
