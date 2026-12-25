import { active, type Plan } from './catalog';
import { site, wa } from './site';
import { formatRupiah as rp } from '@/utils/format';

// Resolve specific variants at build time. A missing SKU must never silently become a cheaper plan.
function service(sku: string, name: string) {
  const product = active.find(p => p.plans.some(plan => plan.sku === sku));
  const plan = product?.plans.find(v => v.sku === sku);
  const duration = plan?.label.match(/\d+ (Hari|Bulan|Tahun)/i)?.[0];
  if (!product || !plan || !duration) throw new Error('Periksa varian Paket Tim ' + sku);
  const variant = plan.label.match(/Sharing|Private|Invite|Team|Head/i)?.[0];
  return { sku, name, logo: product.logo, variant: [duration, variant, (plan as Plan).soldOut && 'Stok habis sementara'].filter(Boolean).join(' · '), regular: plan.regular };
}

export const services = {
  gemini: service('AMC-0018', 'Gemini AI Pro'),
  chatgpt: service('AMC-0016', 'ChatGPT Plus'),
  claude: service('AMC-0060', 'Claude Pro'),
  canva: service('AMC-0011', 'Canva Pro'),
  capcut: service('AMC-0008', 'CapCut Pro'),
  adobe: service('AMC-0001', 'Adobe Creative Cloud'),
  zoom: service('AMC-0050', 'Zoom Pro'),
};
type Tool = keyof typeof services;
function preset(name: string, purpose: string, tools: Tool[]) {
  const items = tools.map(key => services[key]);
  return { name, purpose, items, total: items.reduce((n, item) => n + item.regular, 0) };
}

export const packages = {
  eo: preset('EO & Panitia Event', 'Proposal, poster dan rapat', ['gemini', 'canva', 'zoom']),
  umkm: preset('Tim Konten UMKM', 'Caption, katalog dan edit video', ['gemini', 'canva', 'capcut']),
  dev: preset('Tim Startup/Dev', 'Spesifikasi produk dan uji kode', ['chatgpt', 'claude']),
  kampus: preset('Organisasi Kampus', 'Publikasi dan seminar daring', ['canva', 'zoom']),
};

export const teamFaq = [
  ['Bagaimana cara meminta satu invoice untuk tim?', 'Atur jumlah slot lalu kirim ringkasan ke CS WhatsApp. Sertakan nama usaha atau organisasi dan tanggal mulai. CS akan mengecek stok, nominal akhir dan detail invoice sebelum kamu membayar.'],
  ['Apakah satu slot sama dengan satu akun privat?', 'Satu slot menghitung satu unit varian di katalog. Private untuk satu pengguna, Invite lewat undangan, dan Sharing berarti akses bersama. Periksa aturan penggunaan masing-masing layanan. Hindari memasukkan data pelanggan, kode internal atau dokumen rahasia ke akun bersama.'],
  ['Bisa pilih paket untuk studio atau agency kecil?', 'Bisa. Mulai dari Tim Konten UMKM. Pilih Adobe Creative Cloud untuk desainer yang mengolah berkas produksi dan hapus layanan yang sudah dimiliki studio.'],
  ['Bisakah BEM, HIMA atau UKM kampus mengganti layanan?', 'Bisa. Pilih Organisasi Kampus lalu sesuaikan slot untuk panitia. Hitung kebutuhan host Zoom dan desainer secara terpisah. Sampaikan jadwal kegiatan dan kebutuhan bukti pembayaran ke CS.'],
  ['Kapan perlu memperpanjang dan bagaimana garansinya?', 'Setiap layanan punya masa aktif sendiri. Catat tanggal aktivasi dan jatuh temponya. Cakupan garansi mengikuti varian di snk.almuthi.id. Simpan invoice dan kirim kode pesanan serta rincian kendala ke CS saat mengajukan klaim.'],
  ['Apakah tim perlu bergabung sebagai reseller?', 'Tidak. Harga di kalkulator adalah harga reguler. Jika ingin menjual kembali, buka Bot WA AMC, kirim “menu” lalu pilih Join Reseller. Baca ketentuan pendaftaran dan deposit sebelum memilih jalur bergabung.'],
];

export function teamDiscovery(full: boolean) {
  return [
    '## Paket Tim AI dan Desain', site + '/paket-tim/',
    'Kalkulator harga reguler per slot. Konsultasi satu invoice melalui CS WhatsApp ' + wa,
    ...(full ? Object.values(packages).map(p => '- ' + p.name + ' · ' + rp(p.total) + ' untuk ' +
      p.items.map(i => i.name + ' (' + i.variant + ')').join(', ') + ', masing-masing satu slot.') : []),
  ];
}
