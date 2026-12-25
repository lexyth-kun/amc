import {coverage,label,ready,type Plan,type Product} from './catalog';
import type {Guide} from './guides';
import {formatRupiah as rp} from '@/utils/format';
// Waktu proses mengikuti S&K Pasal 01 dan 03.
export function delivery(v:Pick<Plan,'instant'>) {
  return v.instant ? 'Otomatis sesuai stok' : 'Diproses setelah order';
}
export function productFaq(p:Product, guide:Guide):[string,string][] {
  const plans=ready(p);
  if(!plans.length) return guide.faq;
  const first=plans[0], last=plans[plans.length-1];
  const price=plans.length===1
    ? p.name+' tersedia dalam paket '+label(p,first)+' seharga '+rp(first.price)+'.'
    : p.name+' mulai '+rp(first.price)+' untuk '+label(p,first)+'. Paket tertinggi adalah '+label(p,last)+' seharga '+rp(last.price)+'.';
  const kinds=new Set(plans.map(v=>v.instant));
  const time=p.pillar==='game'
    ? 'Setelah pembayaran terverifikasi, pesanan masuk antrean admin, umumnya 5 sampai 30 menit pada jam layanan 08.00 sampai 22.00 WIB. Saat server game dalam pemeliharaan, proses bisa sampai 1x24 jam.'
    : kinds.has(true)&&kinds.has(false)
      ? 'Paket dengan stok instan dikirim otomatis setelah pembayaran terverifikasi. Paket lainnya mengikuti antrean admin, umumnya 5 sampai 30 menit pada jam layanan 08.00 sampai 22.00 WIB.'
      : first.instant
        ? 'Stok instan dikirim otomatis setelah pembayaran QRIS terverifikasi. Cek riwayat pesanan di Web Shop.'
        : 'Pesanan mengikuti antrean admin, umumnya 5 sampai 30 menit pada jam layanan 08.00 sampai 22.00 WIB. Pesanan di luar jam itu diproses pada sesi berikutnya.';
  const cover=[...new Set(plans.map(v=>coverage(p,v)))];
  return [
    ['Berapa harga '+p.name+' di AMC?', price+' Harga dalam rupiah dan stok akhir mengikuti Web Shop.'],
    ...guide.faq,
    ['Berapa lama pesanan '+p.name+' diproses?', time],
    ...(p.pillar==='apps'&&cover.length===1&&!/^Cek ketentuan/.test(cover[0]) ? [['Apa garansi '+p.name+' di AMC?', cover[0]+'. Simpan invoice dan ajukan klaim ke CS WhatsApp selama masa garansi berlaku.'] as [string,string]] : []),
  ];
}
