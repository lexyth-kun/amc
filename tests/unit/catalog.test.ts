import {describe,it,expect} from 'vitest';
import {existsSync,readFileSync} from 'node:fs';
import {parse} from 'csv-parse/sync';
import {active,coverage,detail,order} from '@/data/catalog';
import {wa,botWA,admin,bot,channel,publicGroup,terms,refund,shop} from '@/data/site';
import all from '@/data/products.json';
import sales from '@/data/offers.json';
import {formatRupiah} from '@/utils/format';

const plans=active.flatMap(p=>p.plans);
const source=process.env.AMC_CSV || '../payment gateway amcpay/AMC-Master-Database.csv';
describe('Katalog AMC',()=>{
  it('keeps unique public SKU IDs and original product routes',()=>{
    expect(new Set(plans.map(v=>v.sku)).size).toBe(plans.length);
    expect(new Set(all.map(p=>p.slug)).size).toBe(all.length);
    expect(all.filter(p=>!p.inline)).toHaveLength(41);
    for(const p of active){
      expect(existsSync('public'+p.logo)).toBe(true);
      expect(detail(p)).toMatch(/^\/produk\//);
      expect(new URL(order(p)).origin).toBe(shop);
      expect(p.plans[0].price).toBe(Math.min(...p.plans.map(v=>v.price)));
      for(const v of p.plans)expect(coverage(p,v)).toBeTruthy();
    }
  });
  it.runIf(existsSync(source))('matches every active web row in the private master CSV, including regular prices',()=>{
    const rows:Record<string,string>[]=parse(readFileSync(source),{bom:true,columns:true,skip_empty_lines:true});
    const expected=rows.filter(r=>r.status==='ACTIVE'&&r.show_web==='TRUE');
    expect(plans).toHaveLength(expected.length);
    for(const r of expected){
      const plan=plans.find(v=>v.sku===r.sku);
      expect(plan).toMatchObject({service:r.service,regular:Number(r.amount),note:r.warranty_note.trim(),instant:r.fulfillment==='INSTANT'});
      if(!['AMC-0011','AMC-0018'].includes(r.sku))expect(plan?.label).toBe(r.package.trim().replace(/\s+/g,' '));
    }
  });
  it('applies only eight NET prices to the selected variants',()=>{
    expect(sales).toHaveLength(8);
    expect(plans.filter(v=>v.price<v.regular)).toHaveLength(8);
    const prices=[[20000,13000],[35000,23000],[35000,25000],[60000,29000],[40000,33000],[60000,49000],[120000,109000],[350000,303000]];
    sales.forEach((sale,i)=>{
      const plan=plans.find(v=>v.sku===sale.sku)!;
      expect([plan.regular,plan.price]).toEqual(prices[i]);
    });
    expect(formatRupiah(1050000)).toBe('Rp1.050.000');
  });
  it('keeps unavailable services out of offers and search',()=>{
    for(const name of ['Grok AI','Leonardo AI','Kiro AI','Linear App','Moclaw AI','Replit Core']){
      expect(plans.some(v=>v.service===name)).toBe(false);
    }
    expect(all.find(p=>p.slug==='supergrok')?.plans).toHaveLength(0);
  });
  it('publishes the corrected Gemini invite and new plans without overstating coverage',()=>{
    const find=(sku:string)=>plans.find(v=>v.sku==='AMC-'+sku)!;
    expect(find('0018').label).toContain('3 Bulan Invite');
    expect(find('0019').label).toContain('1 Tahun Invite');
    expect(find('0258')).toMatchObject({price:60000,service:'Gemini AI Ultra'});
    expect(find('0258').label).toContain('1 Bulan Invite · No Garansi');
    expect(find('0257')).toMatchObject({service:'VPN Surfshark',label:'1 Bulan',price:25000});
    expect(find('0259')).toMatchObject({service:'YouTube Premium',price:140000,label:'6 Bulan · Garansi Full'});
  });
  it('distinguishes bot, support and public groups',()=>{
    expect([botWA,wa,bot,admin,channel,publicGroup,terms,refund]).toEqual([
      'https://wa.me/27748304118','https://wa.me/6285117120101','https://t.me/AMC_Bluebot','https://t.me/almuthi_creative',
      'https://t.me/infoamc0','https://chat.whatsapp.com/I9SnGv2ytfgEJFVUPP4hrf','https://snk.amc.web.id','https://refund.amc.web.id'
    ]);
  });
});
