// Keep private inventory and non-web offers out of the public repository.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { parse } from 'csv-parse/sync';
import assert from 'node:assert/strict';

const source = process.env.AMC_CSV || '../payment gateway amcpay/AMC-Master-Database.csv';
const output = 'src/data/products.json';
const services = JSON.parse(readFileSync('src/data/services.json'));
if (!existsSync(source) && !process.env.AMC_CSV && existsSync(output)) {
  console.log('CSV lokal tidak tersedia. Menggunakan snapshot katalog publik.');
  process.exit(0);
}
const rows = parse(readFileSync(source), { bom: true, columns: true, skip_empty_lines: true });
const sales = JSON.parse(readFileSync('src/data/offers.json'));
// AMC web corrections, pending the next shared CSV refresh.
const revised = {
  'AMC-0018': ['4 Bulan Invite', '3 Bulan Invite'],
  'AMC-0011': ['Pro Head', 'Pro Head 1 Bulan']
};
const seen = new Set();
const products = services.map(({service, ...item}) => {
  assert(existsSync('public' + item.logo), item.logo);
  const pillar = item.slug.startsWith('game-') ? 'game' : item.slug.startsWith('buzzer-') ? 'buzzer' : 'apps';
  return { ...item, service, inline: !!item.inline, pillar, plans: [] };
});
for (const row of rows) {
  if (row.status !== 'ACTIVE' || row.show_web !== 'TRUE') continue;
  const { sku, service } = row;
  const product = products.find(p => p.service === service ||
    (p.pillar === 'buzzer' && service.startsWith(p.service+' ')) ||
    (p.slug === 'gemini' && service === 'Gemini AI Ultra'));
  assert(product, 'Tambahkan pemetaan layanan ' + service);
  assert(sku && !seen.has(sku) && row.package.trim() && /^[1-9]\d*$/.test(row.amount), sku);
  seen.add(sku);
  let label = row.package.trim().replace(/\s+/g, ' ');
  if (revised[sku]) {
    const [from,to] = revised[sku];
    if (sku === 'AMC-0018' || label === from) label = label.replace(from,to);
  }
  const regular = Number(row.amount);
  const promo = sales.find(s=>s.sku===sku);
  if (promo) assert(promo.regular===regular && promo.net>0 && promo.net<regular, 'Periksa harga promo '+sku);
  product.plans.push({
    sku, service, label, regular, price: promo?.net ?? regular,
    note: row.warranty_note.trim(), instant: row.fulfillment === 'INSTANT'
  });
}
assert(seen.size > 0 && products.some(p=>p.plans.length));
for (const p of products) p.plans.sort((a,b)=>a.price-b.price);
writeFileSync(output, JSON.stringify(products,null,2)+'\n');
console.log(seen.size, 'varian aktif,', products.filter(p=>p.plans.length).length, 'grup produk');
