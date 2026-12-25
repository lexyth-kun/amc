import {describe,it,expect} from 'vitest';
import {guides} from '@/data/guides';
import {productFaq} from '@/data/product-faq';
import {ready} from '@/data/catalog';
import all from '@/data/products.json';
import {formatRupiah} from '@/utils/format';
describe('Panduan produk',()=>{
  it('covers every app and game page with unique text',()=>{
    const slugs=all.filter(p=>!p.inline&&p.pillar!=='buzzer').map(p=>p.slug).sort();
    expect(Object.keys(guides).sort()).toEqual(slugs);
    const about=Object.values(guides).map(g=>g.about);
    expect(new Set(about).size).toBe(about.length);
  });
  it('never quotes a price by hand and keeps generated prices in sync',()=>{
    expect(JSON.stringify(guides)).not.toMatch(/Rp ?\d/);
    for(const p of all.filter(p=>guides[p.slug]&&ready(p).length)){
      expect(productFaq(p,guides[p.slug])[0][1]).toContain(formatRupiah(ready(p)[0].price));
    }
  });
  it('follows the copy rules',()=>{
    expect(JSON.stringify(guides)).not.toMatch(/—|resmi dari OpenAI|terpercaya|termurah|nomor 1/i);
  });
});
