import assert from 'node:assert/strict';

export class HomePage {
  constructor(page) {
    this.page = page;
  }

  async open(url = 'https://saucelabs.com') {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
    await this.dismissCookieBanner();
  }

  // Fecha o aviso de cookies, se ele aparecer
  async dismissCookieBanner() {
    const botao = this.page
      .getByRole('button', { name: /^(reject all|accept all( cookies)?|accept( cookies)?|allow all)$/i })
      .first();
    try {
      await botao.waitFor({ state: 'visible', timeout: 5000 });
      await botao.click();
    } catch (error) {
      if (error.name !== 'TimeoutError') throw error;
    }
  }

  async clickFooterLink(nome) {
    // O mesmo link existe no menu do topo; o do rodapé é o último visível da página
    const link = this.page
      .getByRole('link', { name: nome, exact: true })
      .filter({ visible: true })
      .last();
    await link.scrollIntoViewIfNeeded();

    const estaNoRodape = await link.evaluate(
      (el) => el.getBoundingClientRect().top + window.scrollY > document.documentElement.scrollHeight / 2,
    );
    assert.ok(estaNoRodape, `O link "${nome}" não foi encontrado no rodapé`);

    await link.click();
  }
}
