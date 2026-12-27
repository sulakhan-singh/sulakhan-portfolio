import { defineConfig } from '@playwright/test';
const port=process.env.PLAYWRIGHT_PORT||'3000';
const baseURL='http://localhost:'+port;
export default defineConfig({testDir:'./e2e',timeout:45000,expect:{timeout:10000},use:{baseURL,launchOptions:{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}},webServer:process.env.PLAYWRIGHT_EXTERNAL_SERVER?undefined:{command:'npm run '+(process.env.PLAYWRIGHT_PRODUCTION?'start':'dev')+' -- --port '+port,url:baseURL,reuseExistingServer:!process.env.CI&&!process.env.PLAYWRIGHT_PRODUCTION},reporter:[['list'],['html',{open:'never'}]]});

