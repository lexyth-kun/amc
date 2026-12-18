import {test,expect,type Page} from '@playwright/test';
import {resolve} from 'node:path';
import {readFileSync} from 'node:fs';
import {botWA,wa,publicGroup,channel} from '../../src/data/site';
import {prompts,skills} from '../../src/data/prompts';

const article='/blogs/cara-beli-aplikasi-premium-lewat-bot-whatsapp-24-jam-amc/';
const viewports=[[1440,900],[360,800],[390,844]];
const paths=['/','/prompts/',article,'/kontak/'];

async function checkRender(page:Page) {
  const result=await page.evaluate(async()=>{
    await document.fonts.ready;
    const images=Array.from(document.images).filter(img=>img.getAttribute('src'));
    await Promise.allSettled(images.map(img=>{img.loading='eager';return img.decode()}));
    return {
      overflow:document.documentElement.scrollWidth-innerWidth,
      broken:images.filter(img=>!img.naturalWidth).map(img=>img.src),
      contacts:[...new Set(Array.from(document.links).map(a=>a.href).filter(href=>href.startsWith('https://wa.me/')))].sort(),
    };
  });
  expect(result).toEqual({overflow:0,broken:[],contacts:[botWA,wa].sort()});
}

async function checkCollection(page:Page) {
  const rows=page.locator('.prompt-item:visible');
  for(const [id,n] of Object.entries({gemini:4,chatgpt:4,claude:3,kreator:4,skill:5,all:20})){
    const button=page.locator('button[data-kind="'+id+'"]');
    await button.click();
    await expect(button).toHaveAttribute('aria-pressed','true');
    await expect(page.locator('#prompt-count')).toHaveText(n+' hasil');
    await expect(rows).toHaveCount(n);
  }
  const query=page.locator('#prompt-query');
  await query.fill('COMPETITOR-tidak-ada');
  await expect(rows).toHaveCount(0);
  await page.locator('#prompt-empty button').click();
  await expect(query).toBeFocused();
  await page.locator('button[data-kind=gemini]').click();
  await query.fill('PASAR kompetitor');
  await expect(rows).toHaveCount(1);
  await rows.locator('summary').click();
  await expect(rows.locator('pre')).toHaveText(prompts[0].text);
  await rows.locator('[data-copy]').click();
  await expect(rows.getByRole('status')).toHaveText('Tersalin!');
  await checkRender(page);
  await query.clear();
  await page.locator('button[data-kind=skill]').click();
  const first=rows.first();
  await first.locator('summary').click();
  await expect(first.locator('pre')).toBeVisible();
  await first.locator('[data-copy]').click();
  await expect(first.getByRole('status')).toHaveText('Tersalin!');
  await checkRender(page);
  for(const {href} of skills) {
    await expect(page.locator('a[download][href="'+href+'"]')).toHaveCount(1);
    const response=await page.request.get(href);
    expect(response.status()).toBe(200);
    const body=await response.text();
    expect(body.length).toBeGreaterThan(0);
    expect(body===readFileSync('public'+href,'utf8')).toBe(true);
  }
}

for(const [width,height] of viewports)for(const theme of ['light','dark'])for(const fx of ['on','off']){
  test.describe('Hub '+width+' '+theme+' fx '+fx,()=>{
    test.use({viewport:{width,height},isMobile:width<700,hasTouch:width<700,permissions:['clipboard-read','clipboard-write']});
    test('navigasi, tautan, salin, unduh dan filter',async({page})=>{
      const errors:string[]=[];
      page.on('pageerror',err=>errors.push(err.message));
      page.on('console',msg=>{if(msg.type()==='error'||/Content Security Policy|\bCSP\b/i.test(msg.text()))errors.push(msg.text())});
      page.on('response',res=>{if(res.status()>=400)errors.push(res.url())});
      await page.addInitScript(({theme,fx})=>{
        localStorage.setItem('amc-theme',theme);
        localStorage.setItem('amc_seasonal_fx_v1',fx);
      },{theme,fx});
      for(const path of paths) {
        const response=await page.goto(path);
        expect(response?.status()).toBe(200);
        await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
        await expect(page.locator('html')).toHaveAttribute('data-amc-seasonal-fx',fx);
        await checkRender(page);
        if(path==='/')await expect(page.locator('main a[href="/prompts/"]')).toHaveCount(1);
        if(path===article){
          for(const href of ['/prompts/',publicGroup,channel]){
            await expect(page.locator('.prompt-retention a[href="'+href+'"]')).toHaveCount(1);
          }
        }
        if(path==='/prompts/'){
          expect(await page.locator('main [style],main [onclick],script:not([src]):not([type="application/ld+json"])').count()).toBe(0);
          if(fx==='off') expect(await page.locator('.prompt-hub').evaluate(el=>el.getAnimations({subtree:true}).length)).toBe(0);
          await checkCollection(page);
        }
      }
      await page.keyboard.press('/');
      await page.fill('#query','prompt skill');
      await page.locator('#results a[href="/prompts/"]').click();
      await expect(page).toHaveURL(/\/prompts\/$/);
      expect(errors).toEqual([]);
    });
  });
}

test('clipboard alternatif, unduhan dan aksesibilitas',async({page,context})=>{
  await context.grantPermissions(['clipboard-read','clipboard-write']);
  await page.addInitScript({path:resolve('node_modules/axe-core/axe.min.js')});
  await page.goto('/prompts/');
  for(const theme of ['light','dark']){
    await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
    const issues=await page.evaluate(async()=>{
      await document.fonts.ready;
      // Audit the chosen theme once all finite CSS transitions have completed.
      await Promise.allSettled(document.getAnimations()
        .filter(animation=>animation.effect?.getTiming().iterations===1)
        .map(animation=>animation.finished));
      const result=await (window as any).axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
      return result.violations.map((v:any)=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary]);
    });
    expect(issues).toEqual([]);
    await page.locator('#theme').click();
  }
  await page.locator('[data-copy]').first().click();
  await expect.poll(()=>page.evaluate(()=>navigator.clipboard.readText())).toBe(prompts[0].text);
  const item=page.locator('#'+skills[0].slug);
  await page.evaluate(()=>Object.defineProperty(navigator.clipboard,'writeText',{value:()=>Promise.reject(new Error('Tidak tersedia'))}));
  await item.locator('[data-copy]').click();
  await expect(item.getByRole('status')).toHaveText('Tersalin!');
  expect(await page.evaluate(()=>navigator.clipboard.readText())).toBe(readFileSync('public'+skills[0].href,'utf8'));
  const download=page.waitForEvent('download');
  await item.locator('[download]').click();
  expect((await download).suggestedFilename()).toBe(skills[0].slug+'.md');
  await page.evaluate(()=>Object.defineProperty(document,'execCommand',{value:()=>false}));
  await item.locator('[data-copy]').click();
  await expect(item.getByRole('status')).toContainText('Salin manual');
  await expect(item.locator('pre')).toBeVisible();
});
