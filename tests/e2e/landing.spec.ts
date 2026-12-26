import {test,expect,type Page} from '@playwright/test';
import {resolve} from 'node:path';
import {readFileSync} from 'node:fs';
import {botWA,bot,wa,admin,publicGroup,channel,shop,terms,refund} from '../../src/data/site';

async function checkPage(page:Page){
  const issues=await page.evaluate(async()=>{
    await document.fonts.ready;
    const images=[...document.images].filter(i=>i.hasAttribute('src'));
    await Promise.allSettled(images.map(i=>{i.loading='eager';return i.decode()}));
    return {overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth),broken:images.filter(i=>!i.naturalWidth).map(i=>i.src)};
  });
  expect(issues).toEqual({overflow:0,broken:[]});
}
async function accessibility(page:Page){
  await page.evaluate(async()=>{await Promise.all(document.getAnimations().filter(a=>a.effect?.getTiming().iterations===1).map(a=>a.finished.catch(()=>{})));});
  const issues=await page.evaluate(async()=>{
    const axe=(window as any).axe;
    const result=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
    return result.violations.map((v:any)=>[v.id,v.nodes.length,v.nodes.slice(0,3).map((n:any)=>[n.target,n.failureSummary])]);
  });
  expect(issues).toEqual([]);
}
const paths=['/','/chatgpt-plus/','/harga/','/blogs/','/cara-order/','/faq/'];
const sizes=[[1440,900],[768,1024],[390,844],[360,800]];
for(const [width,height] of sizes)for(const theme of ['light','dark']){
  const touch=width<=768;
  test.describe(width+'x'+height+' '+theme,()=>{
    test.use({viewport:{width,height},hasTouch:touch,isMobile:width<768});
    for(const path of paths)test(path,async({page,request})=>{
      const errors:string[]=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('console',msg=>{if(msg.type()==='error'||/Content Security Policy|\bCSP\b/i.test(msg.text())) errors.push(msg.text());});
      page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
      page.on('requestfailed',r=>errors.push(r.url()+' '+r.failure()?.errorText));
      await page.addInitScript({path:resolve('node_modules/axe-core/axe.min.js')});
      if(theme==='dark')await page.addInitScript(()=>localStorage.setItem('amc-theme','dark'));
      const click=async(selector:string)=>{
        const node=page.locator(selector).first();
        if(touch)await node.tap({timeout:18000});else await node.click({timeout:18000});
      };
      const response=await page.goto(path);
      expect(response?.status()).toBe(200);
      const csp=response!.headers()['content-security-policy'];
      expect(csp).toContain("script-src 'self' https://static.cloudflareinsights.com");
      expect(csp).toContain("connect-src 'self' https://cloudflareinsights.com");
      await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
      await expect(page.locator('link[rel=icon][type="image/x-icon"]')).toHaveAttribute('href','/favicon.ico');
      await expect(page.locator('link[rel=icon][type="image/webp"]')).toHaveAttribute('href','/logo-amc.webp');
      await expect(page.locator('link[rel=apple-touch-icon]')).toHaveAttribute('href','/logo-amc.png');
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content','https://almuthi.id'+(path==='/chatgpt-plus/'?'/showcase/chatgpt.webp':'/logo-amc.png'));
      await expect(page.locator('.navbar .brand img')).toHaveAttribute('src','/logo-amc.webp');
      await checkPage(page);
      await accessibility(page);
      if(path==='/'){
        for(const file of ['logo-amc.png','logo-amc.webp']){
          const response=await request.get('/'+file);
          expect(response.ok()).toBeTruthy();
          expect((await response.body()).equals(readFileSync('public/'+file))).toBe(true);
        }
        for(const url of [wa,botWA,bot,admin,publicGroup,channel,shop,terms,refund]){
          await expect(page.locator('a[href="'+url+'"]').first()).toBeAttached();
        }
        await expect(page.locator('.hero a[href="'+bot+'"]')).toBeVisible();
        await expect(page.locator('.pricelist, .discounts, main del')).toHaveCount(0);
        await expect(page.locator('.latest button')).toHaveCount(4);
        await click('#theme');
        const opposite=theme==='dark'?'light':'dark';
        expect(await page.evaluate(()=>localStorage.getItem('amc-theme'))).toBe(opposite);
        await click('#theme');
        await expect(page.locator('#theme svg')).toHaveCount(1);
        await click(touch?'#hamburger':'.menu summary');
        await expect(page.locator(touch?'#drawer':'.sheet')).toBeVisible();
        await page.keyboard.press('Escape');
        await click('.tile[data-product=chatgpt]');
        await expect(page.locator('#preview')).toBeVisible();
        await page.selectOption('#variant','2');
        await expect(page.locator('#amount')).toHaveText('Rp190.000');
        await expect(page.locator('#detail')).toHaveAttribute('href','/chatgpt-plus/');
        await checkPage(page);
        await accessibility(page);
        await click('#preview .close');
        await page.keyboard.press('/');
        await page.fill('#query','gemini ultra');
        await page.keyboard.press('Enter');
        await expect(page.locator('#warranty')).toContainText('Full Garansi');
        await page.keyboard.press('Escape');
        await page.keyboard.press('Meta+k');
        await page.fill('#query','zzzzxq');
        await expect(page.locator('#count')).toContainText('Tidak ada hasil');
        await page.fill('#query','vibe coding');
        await expect(page.locator('#results a').first()).toBeVisible();
        await page.keyboard.press('ArrowDown');
        await accessibility(page);
        await click('#spotlight .close');
        await click('#pause');
        await expect(page.locator('.track').first()).toHaveCSS('animation-play-state','paused');
        for(const rail of await page.locator('.rail').all()){
          const index=await rail.evaluate(r=>[...r.querySelectorAll('button')].findIndex(n=>{
            // The marquee stops at a random offset; the click lands on the centre, so that must be on screen.
            const b=n.getBoundingClientRect(),c=b.left+b.width/2;return c>5&&c<innerWidth-5;
          }));
          expect(index).toBeGreaterThanOrEqual(0);
          const node=rail.locator('button').nth(index);
          if(touch)await node.tap();else await node.click();
          await expect(page.locator('#preview')).toBeVisible();
          await page.keyboard.press('Escape');
        }
        for(const [sku,value] of [['0261','Rp200.000'],['0257','Rp25.000'],['0259','Rp140.000'],['0008','Rp40.000']]){
          await click('.latest [data-sku="AMC-'+sku+'"]');
          await expect(page.locator('#amount')).toHaveText(value);
          await page.keyboard.press('Escape');
        }
        for(const group of ['game','buzzer','apps','all']){
          await click('[data-filter="'+group+'"]');
          await expect(page.locator('.catalog .product:visible').first()).toBeVisible();
          if(group!=='all')await expect(page.locator('.product:visible:not([data-pillar="'+group+'"])')).toHaveCount(0);
        }
        await click('.product:visible button');
        await expect(page.locator('#preview')).toBeVisible();
        await click('#preview .close');
        await page.emulateMedia({reducedMotion:'reduce'});
        await expect(page.locator('#dot')).toBeHidden();
        await expect(page.locator('.track').first()).toHaveCSS('animation-name','none');
      }
      if(path==='/blogs/'){
        await click('[data-topic="topup-game"]');
        await expect(page.locator('.story:visible:not([data-category=topup-game])')).toHaveCount(0);
        await click('[data-topic=all]');
        await expect(page.locator('.story:visible')).toHaveCount(72);
      }
      if(path.includes('chatgpt')){
        await click('.offer[data-sku="AMC-0015"] button');
        await expect(page.locator('#amount')).toHaveText('Rp60.000');
        await expect(page.locator('#saving')).toHaveText('');
        await expect(page.locator('#package')).toContainText('Sharing');
        await page.keyboard.press('Escape');
      }
      if(path==='/faq/'||path==='/cara-order/'||path==='/'){
        await click('.faq summary');
        await expect(page.locator('.faq details[open]')).toHaveCount(1);
        await click('.faq summary');
        await expect(page.locator('.faq details[open]')).toHaveCount(0);
      }
      await checkPage(page);
      expect(errors).toEqual([]);
    });
  });
}
