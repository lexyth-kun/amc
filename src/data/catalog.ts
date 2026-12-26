import paths from './product-paths.json';
import products from './products.json';
import {shop} from './site';
export const pillars = {apps:'Apps Premium & AI', game:'Top Up Game', buzzer:'Buzzer & SMM'};
export type Product = typeof products[number];
export type Plan = Product['plans'][number] & {soldOut?:boolean};
export const ready = (p:Product):Plan[] => (p.plans as Plan[]).filter(v=>!v.soldOut);
export const active = products.filter(p=>ready(p).length);
export const pillarName = (p:Product) => pillars[p.pillar as keyof typeof pillars];
// Public URLs are stable even when names and plans change. Shop IDs stay unchanged.
const routes = new Map(Object.entries(paths));
export function publicSlug(slug:string) {
  const name = routes.get(slug);
  if (!name || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) throw new Error('Periksa URL produk '+slug);
  return name;
}
export function detail(p:Pick<Product,'slug'>) {
  return '/'+publicSlug(p.slug)+'/';
}
export function order(p:Product) {
  // These pages group several shop services. Let shoppers choose the right one.
  if(p.pillar === 'buzzer') return shop+'/buzzer';
  if(p.slug === 'gemini') return shop+'/aplikasi';
  const section = p.pillar === 'game' ? 'topup' : 'aplikasi';
  return shop+'/'+section+'/'+publicSlug(p.slug);
}
export function label(p:Product, plan:Plan) {
  return (p.slug === 'gemini' || p.pillar === 'buzzer' ? plan.service+' · ' : '') + plan.label;
}
export function coverage(p:Product, plan:Plan) {
  const info = plan.label + ' ' + plan.note;
  if (p.pillar === 'game') return 'Cek ID dan server. Item terkirim tidak dapat dipindahkan.';
  if (p.pillar === 'buzzer') {
    if (/no[ -]?refill|no garansi/i.test(info)) return 'No Refill';
    const period = info.match(/\d+ Hari|Lifetime/i)?.[0];
    return period ? (/auto refill/i.test(info)?'Auto Refill · ':'Refill · ')+period : 'Refill tidak tercantum';
  }
  if (plan.note) return plan.note;
  if (/no garansi/i.test(info)) return 'No Garansi';
  if (/Garansi 6 Bln/i.test(info)) return 'Garansi 6 bulan';
  if (/Backfree/i.test(info)) return 'Garansi Backfree';
  if (/full garansi|garansi full/i.test(info)) return 'Full Garansi sesuai durasi';
  if (p.slug==='discord') return 'Simpan rekaman penukaran pertama.';
  return 'Cek ketentuan garansi sebelum bayar';
}
const tips: Record<string,string> = {
  chatgpt:'Pilih Go atau Plus untuk menulis, merangkum, dan menyusun kode. Gunakan Private jika ingin riwayat percakapan terpisah. Pada paket Sharing, hindari mengunggah dokumen pribadi.',
  claude:'Gunakan Claude untuk meninjau kode, menyusun tulisan panjang, dan merangkum dokumen. Pada akun bersama, jangan membuka atau menghapus percakapan pengguna lain.',
  gemini:'Gunakan email Google aktif yang memenuhi syarat undangan. Cek folder spam dan terima undangan dalam 24 jam. Perhatikan perbedaan garansi Pro dan Ultra.',
  netflix:'Pilih profil yang diberikan dan ikuti batas perangkat. Jangan mengganti sandi, PIN, atau pengaturan Household. Hubungi CS jika diminta verifikasi.',
  capcut:'Pilih masa akses sesuai jadwal edit. Batasi login ke 1–2 perangkat sesuai ketentuan tim dan simpan salinan proyek di perangkat sendiri.',
  canva:'Pilih peran Head atau Member sesuai kebutuhan desainmu. Pastikan email tujuan benar dan jangan bagikan akses tim tanpa izin.',
  adobe:'Pilih durasi untuk memakai aplikasi desain, foto, dan video dalam Creative Cloud. Ikuti kuota aktivasi dan simpan cadangan berkas kreatif.',
  vidio:'Cocokkan paket dengan perangkat menonton. Masa aktif dan masa garansi paket TV dapat berbeda.',
  'game-mlbb':'Siapkan User ID dan Zone ID di profil Mobile Legends. Cocokkan nama pemain sebelum membeli Diamonds atau Weekly Diamond Pass.',
  'game-roblox':'Siapkan username Roblox dan cocokkan avatar penerima sebelum membeli Robux.',
  'game-valorant':'Salin Riot ID beserta tag dengan tepat. Periksa akun tujuan sebelum membeli Valorant Points.',
};
export function tip(p:Product) {
  if (!ready(p).length) return 'Saat ini belum ada paket aktif. Ikuti Channel Telegram untuk kabar ketersediaan atau lihat produk lain di katalog.';
  if (tips[p.slug]) return tips[p.slug];
  if (p.pillar==='game') return 'Cocokkan ID pemain dan server '+p.name+' sebelum membayar. Simpan invoice dan riwayat game jika item belum diterima.';
  if (p.pillar==='buzzer') return 'Gunakan tautan publik '+p.service+' sesuai paket. Jangan mengubah username, menghapus konten, atau memesan dua kali selama proses berlangsung.';
  if (p.category.startsWith('VPN')) return 'Pastikan '+p.name+' mendukung perangkatmu. Ikuti batas perangkat dan hindari pindah perangkat berulang selama masa aktif.';
  if (p.category.startsWith('Hiburan')) return 'Periksa perangkat yang didukung '+p.name+' dan masa akses. Gunakan profil sesuai petunjuk aktivasi tanpa mengubah data pembayaran.';
  return 'Cek durasi dan cara aktivasi '+p.name+' sebelum memesan. Ikuti petunjuk login yang kamu terima dan simpan invoice untuk bantuan akses.';
}
