'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    let searchedQuery = '';
    await page.route('https://photon.komoot.io/api/**', async route => {
      const url = new URL(route.request().url());
      searchedQuery = url.searchParams.get('q') || '';
      await route.fulfill({ contentType: 'application/geo+json', body: JSON.stringify({ type: 'FeatureCollection', features: [{ type: 'Feature', properties: { name: 'Conad', street: 'Via Roma', housenumber: '12', city: 'Morciano di Romagna' }, geometry: { type: 'Point', coordinates: [12.34, 44.2] } }] }) });
    });
    await page.goto(pathToFileURL(path.resolve('index.html')).href);
    await page.locator('#setup-name').fill('Daniele');
    await page.locator('#setup-form button[type=submit]').click();
    await page.locator('#ask-form textarea').fill('Avvisami quando passo alla Conad');
    await page.locator('#ask-form button[type=submit]').click();
    await page.waitForFunction(() => state.tasks.some(task => task.locationTrigger && task.placeQuery === 'Conad'));
    await page.locator('form[data-form=place-search]').waitFor();
    await page.locator('[data-action=location-select][data-index="0"]').waitFor();
    await page.locator('#place-search-radius').selectOption('500');
    await page.locator('[data-action=location-select][data-index="0"]').click();
    const reminder = await page.evaluate(() => state.tasks.find(task => task.locationTrigger));
    assert.equal(searchedQuery, 'Conad');
    assert.equal(reminder.latitude, 44.2);
    assert.equal(reminder.longitude, 12.34);
    assert.equal(reminder.radiusMeters, 500);
    assert.equal(reminder.notificationActive, false, 'Location selection must not turn alerts on without a channel choice');

    await page.evaluate(() => { state.screen = 'profile'; render(); });
    await page.locator('[data-action=set-location-radius][data-radius="1000"]').click();
    assert.equal(await page.locator('[data-action=set-location-radius][data-radius="1000"]').getAttribute('aria-pressed'), 'true');
    await page.locator('[data-go=places]').last().click();
    await page.evaluate(() => {
      window.PersonalAINative = {
        requestLocationPermission: async () => ({ authorization: 'whenInUse' }),
        currentLocation: async () => ({ latitude: 44.2, longitude: 12.34 }),
        searchPlaces: async (query, nearby) => {
          window.lastNearbySearch = { query, nearby };
          return { features: [{ geometry: { coordinates: [12.35, 44.2] }, properties: { name: 'Conad', address: 'Via Roma 12' } }] };
        }
      };
    });
    await page.locator('[data-action=location-search]').click();
    await page.locator('#place-search-alias').fill('Casa');
    await page.locator('[data-action=location-search-nearby]').click();
    await page.locator('[data-action=location-select]').filter({ hasText: 'Conad' }).waitFor();
    assert.deepEqual(await page.evaluate(() => window.lastNearbySearch), { query: '', nearby: { latitude: 44.2, longitude: 12.34 } });
    await page.locator('[data-action=location-select]').filter({ hasText: 'La mia posizione' }).click();
    await page.evaluate(() => { state.screen = 'home'; render(); });
    await page.locator('#ask-form textarea').fill('Nota: quando passo a casa, ritira il pacco');
    await page.locator('#ask-form button[type=submit]').click();
    await page.waitForFunction(() => state.tasks.some(task => task.placeQuery === 'casa' && task.latitude === 44.2));
    assert.equal(await page.evaluate(() => state.tasks.find(task => task.placeQuery === 'casa').place), 'Casa');
    assert.equal(await page.evaluate(() => state.tasks.find(task => task.placeQuery === 'casa').radiusMeters || defaultLocationRadius()), 1000);

    await page.evaluate(() => { state.screen = 'places'; render(); });
    await page.locator('.place-card').filter({ has: page.getByRole('heading', { name: 'Casa', exact: true }) }).locator('[data-action=place-menu]').click();
    const resultHeight = await page.locator('#location-search-results').evaluate(el => el.getBoundingClientRect().height);
    await page.locator('#place-search-alias').fill('Casa nuova');
    await page.locator('#place-search-query').fill('Conad');
    await page.locator('[data-action=location-select]').filter({ hasText: 'Conad' }).click();
    assert.equal(await page.locator('#location-search-results').evaluate(el => el.getBoundingClientRect().height), resultHeight);
    assert.equal(await page.evaluate(() => state.places.find(p => p.kind === 'home').name), 'Casa', 'Selection alone must not overwrite the saved place');
    await page.locator('[data-action=location-save]').click();
    assert.equal(await page.evaluate(() => state.places.find(p => p.kind === 'home').name), 'Casa nuova');
    assert.equal(await page.evaluate(() => state.tasks.find(task => task.placeQuery === 'casa').longitude), 12.35);

    await page.evaluate(() => { state.screen = 'profile'; render(); });
    await page.locator('[data-action=settings-detail][data-setting=archive]').click();
    await page.locator('[data-action=archive-auto-clean-toggle]').click();
    await page.locator('[data-action=archive-auto-clean-confirm]').click();
    assert.equal(await page.evaluate(() => state.settings.archiveAutoClean), true);
    await page.locator('#archive-retention').selectOption('7');
    assert.equal(await page.evaluate(() => state.settings.archiveRetentionDays), 7);
    if (!(await page.locator('#modal').evaluate(dialog => dialog.open))) await page.locator('[data-action=settings-detail][data-setting=archive]').click();
    await page.locator('[data-action=archive-clear]').click();
    await page.locator('#modal [data-action=close-modal]').last().click();
    assert.ok(await page.evaluate(() => state.documents.length > 0), 'Cancel must preserve archive items');
    await page.locator('[data-action=settings-detail][data-setting=archive]').click();
    await page.locator('[data-action=archive-clear]').click();
    await page.locator('[data-action=archive-clear-confirm]').click();
    assert.equal(await page.evaluate(() => state.documents.length), 0);
    await page.reload();
    await page.waitForFunction(() => state.setupComplete === true);
    assert.equal(await page.evaluate(() => state.documents.length), 0, 'A cleared archive must stay empty after reload');
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ status: 'passed', checks: ['natural language creates a location reminder', 'place lookup results and 500 m radius are saved', 'location alerts remain opt-in', 'nearby search works with an empty query', 'Casa is reused with the global default radius', 'retention settings persist', 'archive clear cancel and confirm', 'empty archive persists after reload'] }));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
