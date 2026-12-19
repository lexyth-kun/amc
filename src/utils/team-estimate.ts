import { formatRupiah as rp } from './format';

export type Line = { name: string; variant: string; slots: number; regular: number };

export function estimate(lines: Line[], contact: string) {
  const valid = lines.every(l => Number.isSafeInteger(l.slots) && l.slots > 0);
  const total = lines.reduce((sum, l) => sum + l.slots * l.regular, 0);
  if (!valid || !Number.isSafeInteger(total)) return { amount: 'Belum lengkap', href: undefined };
  if (!lines.length) return { amount: rp(0), href: undefined };
  const amount = rp(total);
  const message = [
    'Halo CS AMC, saya ingin konsultasi Paket Tim untuk satu invoice.',
    ...lines.map(l => '• ' + l.name + ' (' + l.variant + ') × ' + l.slots + ' slot = ' + rp(l.regular * l.slots)),
    'Estimasi awal ' + amount + ' (harga reguler).',
    'Bisa bantu cek stok, jadwal aktivasi dan garansinya?',
  ].join('\n');
  return { amount, href: contact + '?text=' + encodeURIComponent(message) };
}
