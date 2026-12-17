import {defineConfig} from '@playwright/test';
import {existsSync} from 'node:fs';
const local='http://127.0.0.1:4321';
const live=process.env.AMC_LIVE==='1';
export default defineConfig({
  testDir:'./tests/e2e',
  timeout:90000,
  workers:2,
  fullyParallel:true,
  reporter:'list',
  use:{
    launchOptions:{args:['--disable-gpu','--disable-background-networking']},
    baseURL:live?'https://amc.web.id':local,
    channel:existsSync('/Applications/Google Chrome.app')?'chrome':undefined,
    screenshot:'only-on-failure'
  },
  webServer:live?undefined:{command:'node tests/preview.mjs',url:local,reuseExistingServer:true},
});
