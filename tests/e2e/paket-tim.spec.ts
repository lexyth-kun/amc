import {test, expect, type Page} from '@playwright/test';
import {resolve} from 'node:path';
import {readFileSync} from 'node:fs';
import type {Product} from '../../src/data/catalog';
import {wa} from '../../src/data/site';
import {formatRupiah as rp} from '../../src/utils/format';

const products:Product[]=JSON.parse(readFileSync('src/data/products.json','utf8'));
const plans=products.flatMap(p=>p.plans);
const paths = ['/paket-tim/', '/', '/prompts/', '/blogs/paket-tools-ai-desain-tim-eo-umkm-startup/'];
const sizes = [[1440,900],[360,800],[390,844]];
const capture = process.env.AMC_CAPTURE === '1';

async function checkLayout(page: Page) {
  const result = await page.evaluate(async () => {
    await document.fonts.ready;
    const images = Array.from(document.images).filter(el=>el.hasAttribute('src'));
    await Promise.allSettled(images.map(el=>{el.loading='eager';return el.decode()}));
    return {overflow:document.documentElement.scrollWidth-innerWidth,broken:images.filter(el=>!el.naturalWidth).map(el=>el.src)};
  });
  expect(result).toEqual({overflow:0,broken:[]});
}

async function checkCalculator(page: Page) {
  const link = page.locator('#team-consult');
  const total = page.locator('.team-total strong');
  const field = (sku:string, type:string)=>page.locator(`[data-sku="${sku}"] input[type="${type}"]`);
  const check = async (selection:Record<string,number>) => {
    const lines=Object.entries(selection).map(([sku,slots])=>({item:plans.find(v=>v.sku===sku)!, slots}));
    const amount = rp(lines.reduce((n,{item, slots})=>n+slots*item.regular,0));
    await expect(total).toHaveText(amount);
    const url = new URL((await link.getAttribute('href'))!);
    expect(url.origin+url.pathname).toBe(wa);
    const text = url.searchParams.get('text')!;
    expect(text).toContain('Estimasi awal '+amount);
    expect(text.split('•').length-1).toBe(lines.length);
    for(const {item,slots} of lines){
      await expect(field(item.sku,'checkbox')).toBeChecked();
      await expect(field(item.sku,'number')).toHaveValue(String(slots));
      const row=page.locator('.team-row[data-sku="'+item.sku+'"]');
      const name=await row.locator('strong').textContent();
      const variant=await row.locator('small').textContent();
      expect(text).toContain(name+' ('+variant+') × '+slots+' slot = '+rp(slots*item.regular));
    }
  };
  const presets=page.locator('[data-preset]');
  await expect(presets).toHaveCount(4);
  for(const button of await presets.all()){
    await button.click();
    await expect(button).toHaveAttribute('aria-pressed','true');
    const keys=(await button.getAttribute('data-preset'))!.split(',');
    await check(Object.fromEntries(keys.map(key=>[key,1])));
  }
  await page.locator('#team-clear').click();
  await expect(total).toHaveText('Rp0');
  expect(await link.getAttribute('href')).toBeNull();
  const gemini='AMC-0018',adobe='AMC-0001';
  await field(gemini,'checkbox').check();
  await field(gemini,'number').fill('3');
  await field(adobe,'checkbox').check();
  await field(adobe,'number').fill('2');
  await check({[gemini]:3,[adobe]:2});
  for(const n of ['','0','-2','1.5']){
    await field(gemini,'number').fill(n);
    expect(await link.getAttribute('href')).toBeNull();
  }
  await field(gemini,'number').fill('2');
  await field(adobe,'checkbox').uncheck();
  await expect(field(adobe,'number')).toBeDisabled();
  await check({[gemini]:2});
  if(await page.locator('.team-jump').isVisible())await page.locator('.team-jump').click();
  await checkLayout(page);
}

for(const [width,height] of sizes)for(const theme of ['light','dark'])for(const fx of ['on','off']){
  test.describe('Paket Tim '+width+' '+theme+' fx '+fx,()=>{
    const mobile=width<700;
    test.use({viewport:{width,height},isMobile:mobile,hasTouch:mobile});
    test('kalkulator, konsultasi, navigasi dan halaman terkait',async({page})=>{
      const errors:string[]=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('console',m=>{if(m.type()==='error'||/Content Security Policy|\bCSP\b/i.test(m.text()))errors.push(m.text())});
      page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
      await page.addInitScript(t=>localStorage.setItem('amc-theme',t),theme);
      if(fx==='on')await page.addInitScript({path:resolve('node_modules/axe-core/axe.min.js')});
      for(const path of paths){
        const response=await page.goto(path+'?fx='+fx,{waitUntil:'networkidle'});
        expect(response?.status()).toBe(200);
        expect(response?.headers()['content-security-policy']).toContain("style-src 'self'");
        await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
        await expect(page.locator('html')).toHaveAttribute('data-amc-seasonal-fx',fx);
        const toggle=page.locator('.navbar [data-amc-fx]');
        await expect(toggle).toHaveAttribute('aria-checked',String(fx==='on'));
        await checkLayout(page);
        // Keep Chrome's native caret. Hiding it leaves empty style attributes on every input.
        if(capture&&fx==='on')await page.screenshot({caret:'initial',path:'.qa/b2b/'+(path.split('/')[1]||'home')+'-'+width+'-'+theme+'.png'});
        if(path==='/paket-tim/'){
          if(fx==='on'){
            const violations=await page.evaluate(async()=>{
              const axe=(window as any).axe;
              const result=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
              return result.violations.map((v:any)=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary]);
            });
            expect.soft(violations).toEqual([]);
          }
          if(capture&&fx==='on'){
            await page.locator('#layanan').evaluate(el=>el.scrollIntoView({behavior:'instant'}));
            await page.screenshot({caret:'initial',path:'.qa/b2b/rows-'+width+'-'+theme+'.png'});
            await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
          }
          await checkCalculator(page);
          await expect(page.locator('script:not([src]):not([type="application/ld+json"]), style, [style], [onclick]')).toHaveCount(0);
          await toggle.click();
          await expect(toggle).toHaveAttribute('aria-checked',String(fx==='off'));
          await toggle.click();
          await page.locator(mobile?'#hamburger':'.menu summary').click();
          await expect(page.locator((mobile?'#drawer':'.sheet')+' a[href="/paket-tim/"]')).toBeVisible();
          await page.keyboard.press('Escape');
          await page.locator('.navbar [data-search]').click();
          await page.locator('#query').fill('paket tim');
          await expect(page.locator('#results a[href="/paket-tim/"]')).toBeVisible();
          await page.keyboard.press('Escape');
        }
        if(path.startsWith('/blogs/'))await expect(page.locator('article .prompt-retention')).toHaveCount(1);
        expect(errors,path).toEqual([]);
      }
    });
  });
}

test('navbar dalam satu baris pada layar desktop',async({page})=>{
  await page.goto('/paket-tim/',{waitUntil:'networkidle'});
  for(const width of [1024,1050,1091,1152,1200,1240,1241,1280,1366,1440]) {
    await page.setViewportSize({width,height:850});
    await expect(page.locator('.navbar nav')).toBeVisible();
    const fits=await page.locator('.navbar').evaluate(nav=>{
      const bounds=nav.getBoundingClientRect();
      return Array.from(nav.children).every(x=>x.getBoundingClientRect().right<=bounds.right-3)
        && Array.from(nav.querySelectorAll('nav>a,nav summary')).every(x=>x.getBoundingClientRect().height<=45);
    });
    if(capture&&[1024,1241].includes(width))await page.screenshot({caret:'initial',path:'.qa/b2b/'+width+'.png'});
    expect.soft(fits,String(width)).toBe(true);
  }
});

test('permintaan khusus dan pembelian langsung', async ({page}) => {
  await page.setViewportSize({width:360,height:800});
  await page.goto('/paket-tim/');
  for (const link of ['.team-actions .more', '.team-shop']) {
    await expect(page.locator(link)).toHaveAttribute('href', 'https://order.almuthi.id');
  }
  await page.locator('.team-actions .btn').click();
  const form = page.locator('#team-request');
  await expect(form).toBeInViewport();
  if (capture) await form.screenshot({caret:'initial',path:'.qa/b2b/form-360.png'});
  await form.locator('[name=apps]').fill('   ');
  await form.locator('[name=months]').fill('0');
  await form.locator('[name=users]').fill('1.5');
  await expect(form.locator('input:invalid')).toHaveCount(3);
  await form.locator('[name=apps]').fill(' Canva & Zoom + AI ');
  await form.locator('[name=months]').fill('6');
  await form.locator('[name=users]').fill('12');
  await page.route(wa+'**', route => route.fulfill({body:'OK'}));
  await form.locator('button').press('Enter');
  await page.waitForURL(wa+'**');
  const message = new URL(page.url()).searchParams.get('text');
  expect(message).toContain('Canva & Zoom + AI');
  expect(message).toContain('6 bulan');
  expect(message).toContain('12 orang');
});
