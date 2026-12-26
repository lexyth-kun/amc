import {describe,it,expect} from 'vitest';
import {existsSync,readFileSync} from 'node:fs';
import {parse} from 'csv-parse/sync';
import {active,ready,coverage,detail,order,type Plan} from '@/data/catalog';
import {wa,botWA,admin,bot,channel,publicGroup,terms,refund,shop} from '@/data/site';
import all from '@/data/products.json';
import sales from '@/data/offers.json';
import {formatRupiah} from '@/utils/format';

const plans=active.flatMap(p=>p.plans as Plan[]);
const source=process.env.AMC_CSV || '';
describe('Katalog AMC',()=>{
  it('keeps unique public SKU IDs and public routes independent of shop IDs',()=>{
    expect(new Set(plans.map(v=>v.sku)).size).toBe(plans.length);
    expect(new Set(all.map(p=>p.slug)).size).toBe(all.length);
    expect(new Set(all.map(detail)).size).toBe(all.length);
    expect(detail({slug:'chatgpt'})).toBe('/chatgpt-plus/');
    expect(detail({slug:'gemini'})).toBe('/gemini-ai-pro/');
    const claude=all.find(p=>p.slug==='claude')!;
    expect(detail(claude)).toBe('/claude-pro/');
    expect(order(claude)).toBe(shop+'/aplikasi/claude-pro');
    const bySlug=(slug:string)=>order(all.find(p=>p.slug===slug)!);
    expect(bySlug('capcut')).toBe(shop+'/aplikasi/capcut-pro');
    expect(bySlug('game-mlbb')).toBe(shop+'/topup/mobile-legends');
    expect(bySlug('gemini')).toBe(shop+'/aplikasi');
    expect(bySlug('buzzer-tiktok')).toBe(shop+'/buzzer');
    for(const p of active){
      expect(new URL(order(p)).hash).toBe('');
      expect(existsSync('public'+p.logo)).toBe(true);
      expect(detail(p)).toMatch(/^\/[a-z0-9-]+\/$/);
      expect(new URL(order(p)).origin).toBe(shop);
      expect(p.plans[0].price).toBe(Math.min(...ready(p).map(v=>v.price)));
      for(const v of p.plans)expect(coverage(p,v)).toBeTruthy();
    }
  });
  it('validates the regular snapshot independently of bot or partner prices',()=>{
    // Independent check also runs in CI without a local CSV. Never write catalog data.
    const gemini=plans.find(v=>v.sku==='AMC-0018');
    expect(gemini?.regular,'AMC-0018 · harga publik harus mengikuti reguler Order dan D1').toBe(35000);
    expect(gemini?.price).toBe(gemini?.regular);
    if(!existsSync(source))return;
    const rows:Record<string,string>[]=parse(readFileSync(source),{bom:true,columns:true,skip_empty_lines:true});
    const expected=rows.filter(r=>r.status==='ACTIVE'&&r.show_web==='TRUE');
    expect(plans).toHaveLength(expected.length);
    for(const r of expected){
      const plan=plans.find(v=>v.sku===r.sku);
      expect(plan, r.sku).toMatchObject({service:r.service,note:r.warranty_note.trim(),instant:r.fulfillment==='INSTANT'});
      expect(plan?.regular, r.sku+' · harga reguler berbeda dari sumber pembanding').toBe(Number(r.amount));
      if(r.sku!=='AMC-0011')expect(plan?.label).toBe(r.package.trim().replace(/\s+/g,' '));
    }
  });
  it('shows regular prices only while NET promos run on the Telegram bot',()=>{
    expect(sales).toHaveLength(0);
    expect(plans.filter(v=>v.price!==v.regular)).toHaveLength(0);
    expect(formatRupiah(1050000)).toBe('Rp1.050.000');
  });
  it('keeps unavailable services out of offers and search',()=>{
    expect(active.some(p=>!ready(p).length)).toBe(false);
    for(const name of ['Grok AI','Leonardo AI','Kiro AI','Linear App','Moclaw AI','Replit Core']){
      expect(plans.some(v=>v.service===name)).toBe(false);
    }
    expect(ready(all.find(p=>p.slug==='supergrok')!)).toHaveLength(0);
  });
  it('publishes the corrected Gemini invite and new plans without overstating coverage',()=>{
    const find=(sku:string)=>plans.find(v=>v.sku==='AMC-'+sku)!;
    expect(find('0018')).toMatchObject({label:'3 Bulan Invite · Full Garansi (Email Kamu)',service:'Gemini AI Pro'});
    expect(find('0019')).toMatchObject({label:'10 Bulan Invite - Email Kamu',regular:75000,price:75000});
    expect(plans.some(v=>v.sku==='AMC-0020')).toBe(false);
    expect(plans.filter(v=>v.service==='Gemini AI Pro').map(v=>v.sku)).toEqual(['AMC-0018','AMC-0019']);
    expect(find('0258')).toMatchObject({price:60000,service:'Gemini AI Ultra'});
    expect(find('0258').label).toContain('1 Bulan Invite · No Garansi');
    expect(find('0257')).toMatchObject({service:'VPN Surfshark',label:'1 Bulan',price:25000});
    expect(find('0259')).toMatchObject({service:'YouTube Premium',price:140000,label:'6 Bulan · Garansi Full'});
  });
  it('distinguishes bot, support and public groups',()=>{
    expect([botWA,wa,bot,admin,channel,publicGroup,terms,refund]).toEqual([
      'https://wa.me/628197642010','https://wa.me/6285117120101','https://t.me/AMC_Bluebot','https://t.me/almuthi_creative',
      'https://t.me/infoamc0','https://chat.whatsapp.com/I9SnGv2ytfgEJFVUPP4hrf','https://snk.almuthi.id','https://refund.almuthi.id'
    ]);
  });
});
