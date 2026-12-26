import {test,expect} from '@playwright/test';

test('Claude has one indexable URL and preserves the original checkout route',async({browser,baseURL,request})=>{
  for(const suffix of ['','/','/index.html']){
    const res=await request.get('/produk/claude'+suffix,{maxRedirects:0});
    expect(res.status()).toBe(301);
    expect(new URL(res.headers().location,baseURL).pathname).toBe('/claude-pro/');
  }
  const page=await browser.newPage({baseURL,javaScriptEnabled:false,viewport:{width:360,height:800}});
  await page.goto('/produk/claude/');
  await expect(page).toHaveURL(/\/claude-pro\/$/);
  await expect(page.locator('h1')).toHaveText('Claude Pro');
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href','https://almuthi.id/claude-pro/');
  await expect(page.locator('main a[href="https://order.almuthi.id/aplikasi/claude-pro"]')).toBeVisible();
  await expect(page.locator('[data-sku="AMC-0060"]')).toContainText('Rp120.000');
  await expect(page.locator('[data-sku="AMC-0260"] button')).toHaveCount(0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(360);
  await page.close();
});

test('existing catalog fragment still opens and links to its standalone page',async({page})=>{
  await page.goto('/produk/#pandavpn');
  await expect(page.locator('details#pandavpn')).toHaveJSProperty('open',true);
  await page.locator('#pandavpn a[href="/panda-vpn/"]').click();
  await expect(page.locator('h1')).toHaveText('Panda VPN');
});
