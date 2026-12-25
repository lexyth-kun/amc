import {test,expect,type Page} from '@playwright/test';
import catalog from '../../src/data/products.json' with {type:'json'};

const active=catalog.filter(p=>p.plans.some((v:{soldOut?:boolean})=>!v.soldOut));

const stage='#cinematic-pin-stage';
const gate='#next-page-gate';

async function seek(page:Page,selector:string,p:number){
  await page.locator(selector).evaluate((track,fraction)=>{
    const travel=(track as HTMLElement).offsetHeight-(track.firstElementChild as HTMLElement).offsetHeight;
    scrollTo({top:scrollY+track.getBoundingClientRect().top+travel*fraction,behavior:'instant'});
  },p);
}

function monitor(page:Page){
  const issues:string[]=[];
  page.on('pageerror',e=>issues.push(e.message));
  page.on('response',r=>{if(r.status()>=400) issues.push(r.url())});
  page.on('console',msg=>{if(msg.type()==='error'||msg.text().includes('Content Security Policy')) issues.push(msg.text())});
  return issues;
}

for(const [width,height] of [[1440,900],[390,844]])for(const theme of ['light','dark']){
  test.describe('Sky Ascent '+width+' '+theme,()=>{
    test.use({viewport:{width,height},isMobile:width<700,hasTouch:width<700});
    test('scroll, six stops, preview, gate, about and reduced motion',async({page})=>{
      const errors=monitor(page);
      await page.addInitScript(t=>localStorage.setItem('amc-theme',t),theme);
      await page.goto('/');
      await expect(page.locator('#dunia-baru')).toHaveClass(/pinned/);
      await page.evaluate(()=>scrollTo({top:180,behavior:'instant'}));
      await expect.poll(()=>page.locator('.hero-copy').evaluate(el=>parseFloat(getComputedStyle(el).translate.split(' ')[1]))).toBeLessThan(-1);
      const products=page.locator('#dunia-baru [data-product]');
      expect((await products.evaluateAll(nodes=>nodes.map(n=>n.getAttribute('data-product')))).sort()).toEqual(active.map(p=>p.slug).sort());
      for(const p of [0,.125,.25,.375,.5,.625,.75,.88,1]){
        await seek(page,'#dunia-baru',p);
        await expect.poll(async()=>Math.abs(Number(await page.locator(stage).getAttribute('data-progress'))-p),{timeout:15000}).toBeLessThan(.001);
        const problems=await page.evaluate(()=>{
          const bar=document.querySelector('.navbar')!.getBoundingClientRect();
          const nav=document.querySelector('.flight-nav')!.getBoundingClientRect();
          const issues:string[]=[];
          if(document.documentElement.scrollWidth>innerWidth) issues.push('overflow');
          if(!document.elementFromPoint(innerWidth/2,bar.y+20)?.closest('.navbar')) issues.push('header');
          for(const node of document.querySelectorAll<HTMLElement>('[data-stop]:not([hidden]) :is(button,h2,p,a)')){
            const b=node.getBoundingClientRect();
            if(b.bottom>nav.top || b.top<bar.bottom || b.left<0 || b.right>innerWidth) issues.push(node.innerText);
          }
          return issues;
        });
        expect(problems,'progress '+p).toEqual([]);
        if(p>0&&p<=.75) await expect(page.locator('.flight-nav button').nth(p*8-1)).toHaveAttribute('aria-pressed','true');
      }
      await page.locator('.flight-nav button').nth(3).click();
      await expect(page.locator('.world:visible h2')).toHaveText('VPN & Keamanan');
      await page.locator('.world [data-product="vpnsurfshark"]').click();
      await expect(page.locator('#preview-title')).toHaveText('VPN Surfshark');
      await page.keyboard.press('Escape');
      await page.evaluate(()=>scrollTo({top:document.body.scrollHeight,behavior:'instant'}));
      await expect(page.locator(gate)).toBeInViewport();
      if(width===390){
        const client=await page.context().newCDPSession(page);
        await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:190,y:700}]});
        for(const y of [670,610,540,400]) await client.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:190,y}]});
        await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      }else await page.mouse.wheel(0,520);
      await expect(page).toHaveURL(/\/about\/$/);
      await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
      await expect(page.locator('#founder-slideshow img[aria-hidden=false]')).toHaveAttribute('src','/about/founder-1.webp');
      await expect(page.locator('#about-particles-canvas')).toHaveAttribute('data-sphere-count',/\d+/);
      await expect(page.locator('#ulasan-layanan')).toHaveClass(/pinned/);
      for(const [i,p] of [.04,.55,.96].entries()){
        await seek(page,'#ulasan-layanan',p);
        await expect(page.locator('#review-deck-stage button').nth(i)).toHaveAttribute('aria-pressed','true');
        await expect(page.locator('.review-flip figure:visible')).toHaveCount(3);
      }
      await page.emulateMedia({reducedMotion:'reduce'});
      await expect(page.locator('#ulasan-layanan')).not.toHaveClass(/pinned/);
      await page.locator('#review-deck-stage button').first().click();
      await expect(page.locator('.review-flip figure:visible').first()).toContainText('Aufa');
      await page.goto('/');
      await expect(page.locator('#cinematic-canvas')).toBeHidden();
      await page.locator('.flight-nav button').last().click();
      await expect(page.locator('.world:visible h2')).toHaveText('Top Up Game');
      await expect(page.locator('#dunia-baru')).not.toHaveClass(/pinned/);
      expect(errors).toEqual([]);
    });
  });
}

test('About founder photos loop, pause by keyboard and respect reduced motion',async({page})=>{
  await page.clock.install();
  await page.goto('/about/');
  const card=page.locator('#founder-slideshow');
  const current=card.locator('img[aria-hidden=false]');
  const control=card.getByRole('button');
  await card.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
  await expect(card).toBeInViewport();
  await card.evaluate(el=>Promise.all(Array.from(el.querySelectorAll('img'),photo=>photo.decode())));
  await expect(current).toHaveCSS('transition-duration','0.6s');
  await control.press('Space');
  await expect(control).toHaveAccessibleName('Lanjutkan pergantian foto pendiri');
  await page.clock.fastForward(11_000);
  await expect(current).toHaveAttribute('src','/about/founder-1.webp');
  await control.press('Enter');
  await expect(control).toHaveAccessibleName('Jeda pergantian foto pendiri');
  for(const n of [2,3,4,1]){
    await page.clock.fastForward(10_000);
    await expect(current).toHaveAttribute('src',`/about/founder-${n}.webp`);
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(control).toHaveAccessibleName('Lanjutkan pergantian foto pendiri');
  await page.clock.fastForward(11_000);
  await expect(current).toHaveAttribute('src','/about/founder-1.webp');
  await expect(current).toHaveCSS('transition-duration','0s');
});

test('CSS clouds keep moving when WebGL cannot start',async({page})=>{
  const errors=monitor(page);
  await page.addInitScript(()=>{
    const get=HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype,'getContext',{value:function(type:string,...args:unknown[]){
      return type.startsWith('webgl')?null:Reflect.apply(get,this,[type,...args]);
    }});
  });
  await page.goto('/');
  await seek(page,'#dunia-baru',.25);
  await expect(page.locator(stage)).toHaveAttribute('data-renderer','css');
  const cloud=page.locator('.cloud-bank').first();
  const start=await cloud.evaluate(el=>el.style.transform);
  await seek(page,'#dunia-baru',.75);
  await expect(page.locator('.world:visible h2')).toHaveText('Top Up Game');
  expect(await cloud.evaluate(el=>el.style.transform)).not.toBe(start);
  expect(errors).toEqual([]);
});
