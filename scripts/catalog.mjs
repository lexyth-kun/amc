// Keep private inventory and non-web offers out of the public repository.
// Tanpa sumber, build memakai snapshot src/data/products.json. Segarkan dengan `npm run catalog:live`
// (katalog D1 yang dipakai toko dan bot) atau AMC_CSV=berkas.csv npm run catalog.
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { parse } from 'csv-parse/sync';
import assert from 'node:assert/strict';

const output = 'src/data/products.json';
const services = JSON.parse(readFileSync('src/data/services.json'));
let rows;
if (process.argv.includes('--live')) {
  const cwd = process.env.AMC_BOT_DIR || '../payment gateway amcpay/amc-telegram-bot';
  const sql = 'SELECT sku,service,package,amount,fulfillment,status,show_web,warranty_note FROM catalog WHERE sku IS NOT NULL';
  const raw = execFileSync('npx', ['wrangler','d1','execute','amc-telegram-db','--remote','--json','--command',sql], { cwd, encoding: 'utf8' });
  rows = JSON.parse(raw)[0].results.map(r => ({ ...r, amount: String(r.amount), show_web: r.show_web ? 'TRUE' : 'FALSE' }));
} else if (process.env.AMC_CSV) {
  rows = parse(readFileSync(process.env.AMC_CSV), { bom: true, columns: true, skip_empty_lines: true });
} else {
  console.log('Menggunakan snapshot katalog publik.');
  process.exit(0);
}
const sales = JSON.parse(readFileSync('src/data/offers.json'));
// AMC web corrections, pending the next shared catalog refresh.
const revised = {
  'AMC-0011': ['Pro Head', 'Pro Head 1 Bulan']
};
const seen = new Set();
const products = services.map(({service, ...item}) => {
  const pillar = item.slug.startsWith('game-') ? 'game' : item.slug.startsWith('buzzer-') ? 'buzzer' : 'apps';
  return { ...item, service, inline: !!item.inline, pillar, plans: [] };
});
for (const row of rows) {
  if (!['ACTIVE','SOLD_OUT'].includes(row.status) || row.show_web !== 'TRUE') continue;
  const { sku, service } = row;
  const soldOut = row.status === 'SOLD_OUT';
  const product = products.find(p => p.service === service ||
    (p.pillar === 'buzzer' && service.startsWith(p.service+' ')) ||
    (p.slug === 'gemini' && service === 'Gemini AI Ultra'));
  if (!product && soldOut) continue;
  assert(product, 'Tambahkan pemetaan layanan ' + service);
  assert(sku && !seen.has(sku) && row.package.trim() && /^[1-9]\d*$/.test(row.amount), sku);
  seen.add(sku);
  let label = row.package.trim().replace(/\s+/g, ' ');
  if (revised[sku]) {
    const [from,to] = revised[sku];
    if (label === from) label = label.replace(from,to);
  }
  const regular = Number(row.amount);
  const promo = sales.find(s=>s.sku===sku);
  if (promo) assert(promo.regular===regular && promo.net>0 && promo.net<regular, 'Periksa harga promo '+sku);
  product.plans.push({
    sku, service, label, regular, price: promo?.net ?? regular,
    // Catatan harian seperti "Promo khusus hari ini" cepat basi di halaman statis.
    note: row.warranty_note.trim().replace(/^Promo khusus hari ini · /, ''), instant: row.fulfillment === 'INSTANT',
    ...(soldOut ? { soldOut } : {})
  });
}
assert(seen.size > 0 && products.some(p=>p.plans.length));
// Paket yang bisa dibeli selalu di depan, jadi plans[0] adalah harga mulai yang berlaku.
for (const p of products) p.plans.sort((a,b)=>Number(!!a.soldOut)-Number(!!b.soldOut)||a.price-b.price);
writeFileSync(output, JSON.stringify(products,null,2)+'\n');
console.log(seen.size, 'varian,', products.filter(p=>p.plans.some(v=>!v.soldOut)).length, 'grup produk siap dipesan');
