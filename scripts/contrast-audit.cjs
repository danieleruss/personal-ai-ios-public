'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const output = path.join(root, '.tools', 'qa-ui');
fs.mkdirSync(output, { recursive: true });

async function inspect(page) {
  return page.evaluate(() => {
    const color = value => {
      const numbers = String(value).match(/[\d.]+/g)?.map(Number);
      return numbers?.length >= 3 ? [numbers[0], numbers[1], numbers[2], numbers[3] ?? 1] : [0, 0, 0, 0];
    };
    const mix = (over, under) => [...[0, 1, 2].map(index => over[index] * over[3] + under[index] * (1 - over[3])), 1];
    const luminance = rgba => rgba.slice(0, 3).map(value => value / 255).map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4).reduce((sum, value, index) => sum + value * [.2126, .7152, .0722][index], 0);
    const contrast = (a, b) => { const values = [luminance(a), luminance(b)].sort((x, y) => y - x); return (values[0] + .05) / (values[1] + .05); };
    const background = element => {
      const layers = [];
      for (let current = element; current; current = current.parentElement) {
        const style = getComputedStyle(current);
        // Decorative document previews retain their photographed/illustrated colors.
        if (style.backgroundImage !== 'none') return null;
        const value = color(style.backgroundColor);
        layers.unshift(value);
        if (value[3] === 1) break;
      }
      return layers.reduce((base, layer) => mix(layer, base), [255, 255, 255, 1]);
    };
    const visible = element => {
      const bounds = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      if (!bounds.width || !bounds.height || style.visibility === 'hidden' || style.display === 'none') return false;
      for (let parent = element; parent; parent = parent.parentElement) if (getComputedStyle(parent).opacity === '0') return false;
      return true;
    };
    const describe = element => element.tagName.toLowerCase() + (element.className ? '.' + String(element.className).trim().replace(/\s+/g, '.') : '');
    const lowContrast = [];
    const measured = [];
    const seen = new Set();
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const element = node.parentElement;
      const text = node.textContent.trim();
      if (!text || !element || !visible(element) || element.closest('script,style,.document-art,.brand,[aria-hidden="true"],button:disabled,[hidden]')) continue;
      const style = getComputedStyle(element);
      const bg = background(element);
      if (!bg) continue;
      const fg = color(style.color);
      const ratio = contrast(mix(fg, bg), bg);
      const large = parseFloat(style.fontSize) >= 24 || (parseFloat(style.fontSize) >= 18.66 && parseFloat(style.fontWeight) >= 700);
      const description = { element: describe(element), text: text.slice(0, 95), ratio: Number(ratio.toFixed(3)), foreground: style.color, background: bg.slice(0, 3).map(Math.round), size: style.fontSize };
      measured.push(description);
      const key = description.element + description.foreground + description.background.join(',');
      if (ratio + .00001 < (large ? 3 : 4.5) && !seen.has(key)) { lowContrast.push(description); seen.add(key); }
    }
    for (const element of document.querySelectorAll('input[placeholder],textarea[placeholder]')) {
      if (!visible(element)) continue;
      const bg = background(element);
      if (!bg) continue;
      const style = getComputedStyle(element, '::placeholder');
      const ratio = contrast(mix(color(style.color), bg), bg);
      if (ratio < 4.5) lowContrast.push({ element: describe(element) + '::placeholder', text: element.placeholder, ratio: Number(ratio.toFixed(3)), foreground: style.color });
    }
    const undersizedControls = [...document.querySelectorAll('button')].filter(element => visible(element) && !element.disabled).flatMap(element => {
      const bounds = element.getBoundingClientRect();
      const minimumWidth = element.matches('.calendar-day,.bottom-item') ? 35 : 44;
      return bounds.width + .1 < minimumWidth || bounds.height + .1 < 44 ? [{ element: describe(element), label: element.textContent.trim().slice(0, 60) || element.getAttribute('aria-label'), width: Math.round(bounds.width), height: Math.round(bounds.height) }] : [];
    });
    return {
      lowContrast, undersizedControls, measuredCount: measured.length,
      worst: measured.sort((a, b) => a.ratio - b.ratio).slice(0, 5),
      overflow: document.documentElement.scrollWidth > innerWidth + 1,
      viewport: { width: innerWidth, height: innerHeight, scrollWidth: document.documentElement.scrollWidth }
    };
  });
}

async function main() {
  const browser = await (process.env.PERSONAL_AI_TEST_BROWSER === 'webkit' ? require('playwright').webkit : chromium).launch({headless:true,...(process.env.PERSONAL_AI_TEST_BROWSER === 'webkit' ? {} : {channel:'chrome'})});
  const report = [];
  try {
    for (const [width, height] of [[320, 720], [390, 844], [768, 1024], [1440, 900]]) {
      const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
      const page = await context.newPage();
      await page.goto(pathToFileURL(path.join(root, 'index.html')).href);
      await page.waitForSelector('#setup-form');await page.locator('#setup-name').fill('Daniel');await page.locator('#setup-form button[type=submit]').click();
      for (const dark of [false, true]) {
        await page.evaluate(value => { state.dark = value; document.body.classList.toggle('dark', value); state.setupComplete = true; }, dark);
        for (const screen of ['home', 'archive', 'tasks', 'calendar', 'profile', 'places', 'search', 'external-search', 'setup']) {
          await page.evaluate(value => {
            state.screen = value;
            if (value === 'home') state.messages = [
              { role: 'user', time: 'Adesso', html: '<p>Domani devo ritirare le medicine alle 18.</p>' },
              { role: 'ai', time: 'Adesso', html: '<p>Ho aggiunto <strong>Ritirare le medicine</strong> ad Attività.</p><p>Come vuoi ricevere il promemoria?</p><div class="chat-actions"><button>Notifica</button><button>Avviso sonoro</button><button>Solo attività</button></div><div class="chat-setting-actions"><button class="chat-setting-button">Imposta ora</button><button class="chat-setting-button">Imposta luogo</button></div>', sources: [state.documents[0].id], sourceExpanded: true }
            ];
            render('bottom');
          }, screen);
          await page.waitForTimeout(80);
          const result = await inspect(page);
          report.push({ width, dark, screen, ...result });
          if (dark && screen === 'home' && width <= 390) await page.screenshot({ path: path.join(output, `chat-dark-${width}.png`) });
          if (screen === 'tasks' && width === 390) await page.screenshot({ path: path.join(output, `reminders-${dark ? 'dark' : 'light'}-${width}.png`) });
        }
        await page.evaluate(() => { state.screen = 'archive'; render(); openNoteModal({ notify: true }); });
        await page.waitForTimeout(80);
        report.push({ width, dark, screen: 'note-modal', ...await inspect(page) });
        if (dark && width === 390) await page.screenshot({ path: path.join(output, 'note-dark-390.png') });
        await page.evaluate(() => closeModal());
        for (const modal of ['task', 'reminder-date', 'reminder-place', 'photo-info', 'event', 'place', 'gallery-consent']) {
          await page.evaluate(value => {
            if (value === 'task') openTaskModal();
            if (value === 'reminder-date') openReminderDetails(state.tasks[0].id, 'date');
            if (value === 'reminder-place') openReminderDetails(state.tasks[0].id, 'place');
            if (value === 'photo-info') openPhotoInfoModal(state.documents[0].id);
            if (value === 'event') openEventModal();
            if (value === 'place') openPlaceModal();
            if (value === 'gallery-consent') showConsentModal('gallery');
          }, modal);
          await page.waitForTimeout(50);
          report.push({width, dark, screen:modal + '-modal', ...await inspect(page)});
          await page.evaluate(() => closeModal());
        }
      }
      await context.close();
    }
  } finally { await browser.close(); }
  fs.writeFileSync(path.join(output, 'contrast-audit'+(process.env.PERSONAL_AI_TEST_BROWSER === 'webkit' ? '-webkit' : '')+'.json'), JSON.stringify(report, null, 2));
  const failures = report.filter(result => result.lowContrast.length || result.overflow || result.undersizedControls.length);
  for (const result of failures) console.log(JSON.stringify({ width: result.width, dark: result.dark, screen: result.screen, lowContrast: result.lowContrast, undersizedControls: result.undersizedControls, overflow: result.overflow }));
  console.log(JSON.stringify({ views: report.length, failures: failures.length, report: path.join(output, 'contrast-audit'+(process.env.PERSONAL_AI_TEST_BROWSER === 'webkit' ? '-webkit' : '')+'.json') }));
  process.exitCode = failures.length ? 1 : 0;
}
main().catch(error => { console.error(error); process.exitCode = 1; });
