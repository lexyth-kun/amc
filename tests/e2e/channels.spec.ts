import {test,expect} from '@playwright/test';
import sales from '../../src/data/offers.json' with {type:'json'};
import {formatRupiah} from '../../src/utils/format';
import {botWA,bot,wa,admin,channel,publicGroup} from '../../src/data/site';

test('Promo NET, detail SKU, pencarian artikel dan kanal publik',async({page})=>{
  const errors:string[]=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())});
  await page.goto('/flash-sale/');
  await page.locator('#theme').click();
  await expect(page.locator('.pricelist button')).toHaveCount(8);
  for(const sale of sales){
    const button=page.locator('.pricelist [data-sku="'+sale.sku+'"]');
    await expect(button.locator('del')).toHaveText(formatRupiah(sale.regular));
    await expect(button.locator('b')).toContainText(formatRupiah(sale.net));
    await button.click();
    await expect(page.locator('#amount')).toHaveText(formatRupiah(sale.net));
    await expect(page.locator('#saving')).toContainText(formatRupiah(sale.regular));
    await expect(page.locator('#buy')).toHaveAttribute('href',/^https:\/\/order\.amc\.web\.id\//);
    await page.locator('#preview .close').click();
  }
  await page.goto('/kontak/');
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  for(const href of [botWA,bot,wa,admin,channel,publicGroup]){
    await expect(page.locator('main a[href="'+href+'"]').first()).toBeVisible();
  }
  await expect(page.locator('main a[href*="chat.whatsapp.com"]:not([href="'+publicGroup+'"])')).toHaveCount(0);
  await page.goto('/produk/');
  await page.locator('.latest [data-sku=AMC-0018]').click();
  await expect(page.locator('#package')).toContainText('3 Bulan Invite');
  await page.locator('#detail').click();
  await expect(page).toHaveURL(/\/produk\/gemini\/$/);
  await expect(page.locator('.offer[data-sku=AMC-0019]')).toContainText('1 Tahun Invite');
  await expect(page.locator('.offer[data-sku=AMC-0258]')).toContainText('No Garansi');
  await page.keyboard.press('Control+k');
  await page.fill('#query','vibe coding');
  await page.locator('#results a').first().click();
  await expect(page).toHaveURL(/\/blogs\/.+\/$/);
  await expect(page.locator('article .cover')).toBeVisible();
  expect(errors).toEqual([]);
});
