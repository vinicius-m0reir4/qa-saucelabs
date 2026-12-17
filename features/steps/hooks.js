import { mkdir } from 'node:fs/promises';
import { After, Before, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium } from 'playwright';

setDefaultTimeout(60_000);

Before(async function () {
  // Navegador visível e um pouco mais lento, para aparecer bem no vídeo
  this.browser = await chromium.launch({
    headless: process.env.HEADLESS === 'true',
    slowMo: 800,
  });
  this.context = await this.browser.newContext({ viewport: { width: 1280, height: 720 } });
  this.page = await this.context.newPage();
});

After(async function ({ result, pickle }) {
  if (result?.status === Status.FAILED) {
    // Guarda um print da tela no momento da falha
    await mkdir('reports', { recursive: true });
    const nome = pickle.name.split(' ')[0];
    const print = await this.page.screenshot({ path: `reports/falha-${nome}.png` });
    this.attach(print, 'image/png');
  } else {
    // Pausa para o resultado ficar visível no vídeo
    await this.page.waitForTimeout(2000);
  }
  await this.browser.close();
});
