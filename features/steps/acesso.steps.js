import assert from 'node:assert/strict';
import { Given, Then, When } from '@cucumber/cucumber';
import { HomePage } from '../../src/pages/home-page.js';

Given('que o visitante está com o navegador aberto', function () {
  assert.ok(this.browser.isConnected(), 'O navegador não está aberto');
});

Given('que o visitante está na página inicial', async function () {
  this.homePage = new HomePage(this.page);
  await this.homePage.open();
});

When('acessa {string}', async function (url) {
  this.homePage = new HomePage(this.page);
  await this.homePage.open(url);
});

When('clica no link {string} no rodapé', async function (nome) {
  await this.homePage.clickFooterLink(nome);
});

Then('o título da aba contém {string}', async function (texto) {
  const titulo = await this.page.title();
  assert.ok(titulo.includes(texto), `Título obtido: "${titulo}"`);
});

Then('a URL contém {string}', async function (trecho) {
  await this.page.waitForURL((url) => url.href.includes(trecho), {
    waitUntil: 'domcontentloaded',
  });
  assert.ok(this.page.url().includes(trecho), `URL obtida: ${this.page.url()}`);
});

Then('o título da aba é {string}', async function (esperado) {
  assert.equal(await this.page.title(), esperado);
});
