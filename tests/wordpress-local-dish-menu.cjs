const assert = require('node:assert/strict');
const { JSDOM } = require('jsdom');
const { chromium } = require('playwright');

const base = 'http://127.0.0.1:9400';
const homes = ['/', '/ca/a-casa/', '/en/at-home/'];

(async () => {
  const browser = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome' });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    page.setDefaultNavigationTimeout(90000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));

    async function checkMenu(home) {
      const response = await page.request.get(base + home, { timeout: 90000 });
      assert.equal(response.status(), 200);
      const menu = new JSDOM(await response.text(), { url: response.url() });
      const links = [...menu.window.document.querySelectorAll('#ss-menu-ingredients a')].map(link => new URL(link.href));
      menu.window.close();
      assert.equal(links.length, 9, home);
      for (const link of links) {
        assert.equal(link.hash, '#ss-flavour-details');
        const dishResponse = await page.request.get(link.href, { timeout: 90000, maxRedirects: 0 });
        assert.equal(dishResponse.status(), 200, link.pathname);
        const dish = new JSDOM(await dishResponse.text());
        const details = dish.window.document.querySelector('#ss-flavour-details');
        assert.equal(details?.querySelectorAll('article p[lang=es]').length, 4, link.pathname);
        assert.match(dish.window.document.querySelector('meta[name=robots]').content, /noindex/);
        dish.window.close();
      }
    }

    await checkMenu(homes[0]);
    await Promise.all(homes.slice(1).map(checkMenu));

    await page.goto(base + '/en/at-home/menu/pork-cheek/', { waitUntil: 'domcontentloaded' });
    await page.getByRole('link', { name: 'Ingredients & allergens', exact: true }).click();
    assert.equal(new URL(page.url()).hash, '#ss-flavour-details');
    assert.match(await page.locator('#ss-flavour-details').innerText(), /Contiene sulfitos/);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    assert.deepEqual(errors, []);

    const oldLinks = [
      ['/?smokers_allergen_preview=1', /#ss-menu-ingredients$/],
      ['/?smokers_dish_preview=carrillera', /carrillera-de-cerdo-ahumada\/#ss-flavour-details$/],
    ];
    for (const [path, destination] of oldLinks) {
      const response = await page.request.get(base + path, { maxRedirects: 0, timeout: 90000 });
      assert.equal(response.status(), 302);
      assert.match(response.headers().location, destination);
    }
    console.log('PASS: 27 regular WordPress flavour URLs, server-rendered draft details, mobile anchor and preview redirects.');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
