import {test,expect} from '@playwright/test';
import {botWA,bot,wa,admin,channel,publicGroup} from '../../src/data/site';

test('Info promo Telegram, detail SKU, pencarian artikel dan kanal publik',async({page})=>{
  const errors:string[]=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())});
  await page.goto('/flash-sale/');
  await page.locator('#theme').click();
  await expect(page.locator('.pricelist, .discounts, main del')).toHaveCount(0);
  await expect(page.locator('.intro')).toContainText('@AMC_Bluebot');
  await expect(page.locator('.intro')).toContainText('@infoamc0');
  await expect(page.locator('.intro a[href="'+bot+'"]')).toBeVisible();
  await expect(page.locator('.intro a[href="'+channel+'"]')).toBeVisible();
  expect(botWA).toBe('https://wa.me/628197642010');
  await page.goto('/kontak/');
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  for(const href of [botWA,bot,wa,admin,channel,publicGroup]){
    await expect(page.locator('main a[href="'+href+'"]').first()).toBeVisible();
  }
  await expect(page.locator('main a[href*="chat.whatsapp.com"]:not([href="'+publicGroup+'"])')).toHaveCount(0);
  await page.goto('/produk/');
  await page.locator('.latest [data-sku=AMC-0261]').click();
  await expect(page.locator('#package')).toContainText('1 Bulan Invite');
  await page.locator('#detail').click();
  await expect(page).toHaveURL(/\/produk\/gemini\/$/);
  await expect(page.locator('.offer[data-sku=AMC-0019]')).toContainText('10 Bulan Invite');
  await expect(page.locator('.offer[data-sku=AMC-0020]')).toHaveCount(0);
  await expect(page.locator('main')).not.toContainText('2 Tahun');
  await expect(page.locator('main del, main .saving')).toHaveCount(0);
  await expect(page.locator('.offer[data-sku=AMC-0258]')).toContainText('No Garansi');
  await expect(page.locator('.offer[data-sku=AMC-0018]')).toContainText('Stok habis sementara');
  await page.keyboard.press('Control+k');
  await page.fill('#query','vibe coding');
  await page.locator('#results a').first().click();
  await expect(page).toHaveURL(/\/blogs\/.+\/$/);
  await expect(page.locator('article .cover')).toBeVisible();
  expect(errors).toEqual([]);
});
