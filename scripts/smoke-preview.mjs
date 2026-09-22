// Smoke test overlay stacku a dalsich oprav z auditu 2026-09-22 proti bezicimu preview (`yarn preview`).
//
//   yarn preview            # v jednom terminalu
//   yarn test:preview       # v druhem; PREVIEW_URL a PLAYWRIGHT_CHROMIUM (cesta k binarce) jsou volitelne
//
// Vyzaduje Playwright Chromium: `npx playwright install --with-deps chromium`.
// Bez roota (WSL): chybejici knihovny jdou stahnout a rozbalit lokalne:
//   apt-get download libnspr4 libnss3 libasound2 && for f in *.deb; do dpkg-deb -x "$f" ./chromelibs; done
//   LD_LIBRARY_PATH=$PWD/chromelibs/usr/lib/x86_64-linux-gnu PLAYWRIGHT_CHROMIUM=~/.cache/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell yarn test:preview
import { chromium } from 'playwright';

const BASE = process.env.PREVIEW_URL || 'http://127.0.0.1:3000';
const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ' - ' + detail : ''}`); };

const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM } : {});
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const errors = [];
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`); });

const zOf = async (sel) => page.evaluate((s) => { const el = document.querySelector(s); let n = el; while (n && n !== document.body) { const z = getComputedStyle(n).zIndex; if (z !== 'auto') return parseInt(z, 10); n = n.parentElement; } return null; }, sel);

// ── 1. Placeholder color ─────────────────────────────────────────────────
await page.goto(`${BASE}/input`, { waitUntil: 'networkidle' });
await page.evaluate(() => document.body.setAttribute('data-theme', 'dark'));
await page.waitForTimeout(150);
const phDark = await page.evaluate(() => { const i = document.querySelector('input.sm-ui-input[placeholder]'); return i ? getComputedStyle(i, '::placeholder').color : null; });
check('placeholder color dark = #ACACAC', phDark === 'rgb(172, 172, 172)', String(phDark));
await page.evaluate(() => document.body.setAttribute('data-theme', 'light'));
await page.waitForTimeout(150);
const phLight = await page.evaluate(() => { const i = document.querySelector('input.sm-ui-input[placeholder]'); return i ? getComputedStyle(i, '::placeholder').color : null; });
check('placeholder color light = #888888', phLight === 'rgb(136, 136, 136)', String(phLight));
const pwBtn = await page.$('button[aria-label="Zobrazit heslo"]');
check('password toggle is a <button>', !!pwBtn);

// ── 2. Nested overlays in Modal ──────────────────────────────────────────
await page.goto(`${BASE}/modal`, { waitUntil: 'networkidle' });
await page.click('[data-testid="nested-open"]');
await page.waitForSelector('[role="dialog"][aria-label="Vnořené overlaye"]');
await page.waitForTimeout(250);
const modalZ = await zOf('[role="dialog"][aria-label="Vnořené overlaye"]');
// open select inside modal
await page.click('#nested-select');
await page.waitForSelector('[role="listbox"]');
await page.waitForTimeout(250);
const listZ = await zOf('[role="listbox"]');
check('select dropdown above modal', listZ !== null && modalZ !== null && listZ > modalZ, `modal=${modalZ} list=${listZ}`);
// click an option: modal must stay open, value selected
await page.click('[role="option"]:has-text("Slovensko")');
await page.waitForTimeout(250);
check('modal stays open after clicking option in select portal', !!(await page.$('[role="dialog"][aria-label="Vnořené overlaye"]')));
check('select value applied', (await page.textContent('#nested-select')).includes('Slovensko'));
// open select, press Escape: only dropdown closes
await page.click('#nested-select');
await page.waitForSelector('[role="listbox"]');
await page.keyboard.press('Escape');
await page.waitForTimeout(300);
check('escape closes only the select dropdown', !(await page.$('[role="listbox"]')) && !!(await page.$('[role="dialog"][aria-label="Vnořené overlaye"]')));
// popover inside modal
await page.click('[data-testid="nested-popover-open"]');
await page.waitForSelector('[data-testid="nested-popover-content"]');
await page.waitForTimeout(250);
const popZ = await zOf('[data-testid="nested-popover-content"]');
check('popover above modal', popZ > modalZ, `modal=${modalZ} popover=${popZ}`);
await page.keyboard.press('Escape');
await page.waitForTimeout(300);
check('escape closes only popover', !(await page.$('[data-testid="nested-popover-content"]')) && !!(await page.$('[role="dialog"][aria-label="Vnořené overlaye"]')));
// confirm dialog from modal
await page.click('[data-testid="nested-confirm-open"]');
await page.waitForSelector('[role="dialog"][aria-label="Smazat záznam?"]');
await page.waitForTimeout(250);
const confirmZ = await zOf('[role="dialog"][aria-label="Smazat záznam?"]');
check('confirm dialog above modal', confirmZ > modalZ, `modal=${modalZ} confirm=${confirmZ}`);
await page.keyboard.press('Escape');
await page.waitForTimeout(300);
check('escape closes only confirm dialog', !(await page.$('[role="dialog"][aria-label="Smazat záznam?"]')) && !!(await page.$('[role="dialog"][aria-label="Vnořené overlaye"]')));
// focus trap: Tab cycles inside modal
await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); await page.keyboard.press('Tab');
const inside = await page.evaluate(() => { const d = document.querySelector('[role="dialog"][aria-label="Vnořené overlaye"]'); return d ? d.contains(document.activeElement) : false; });
check('focus stays inside modal after many Tabs', inside);
await page.keyboard.press('Escape');
await page.waitForTimeout(300);
check('escape closes modal when topmost', !(await page.$('[role="dialog"][aria-label="Vnořené overlaye"]')));
const focusBack = await page.evaluate(() => document.activeElement?.getAttribute('data-testid'));
check('focus returned to trigger after close', focusBack === 'nested-open', String(focusBack));

// ── 3. Drawer > ConfirmDialog / Modal > Select ───────────────────────────
await page.goto(`${BASE}/drawer`, { waitUntil: 'networkidle' });
await page.click('[data-testid="drawer-nested-open"]');
await page.waitForSelector('[role="dialog"][aria-label="Detail leadu"]');
await page.waitForTimeout(300);
const drawerZ = await zOf('[role="dialog"][aria-label="Detail leadu"]');
await page.click('[data-testid="drawer-confirm-open"]');
await page.waitForSelector('[role="dialog"][aria-label="Smazat lead?"]');
await page.waitForTimeout(250);
const dConfirmZ = await zOf('[role="dialog"][aria-label="Smazat lead?"]');
check('confirm above drawer', dConfirmZ > drawerZ, `drawer=${drawerZ} confirm=${dConfirmZ}`);
await page.keyboard.press('Escape');
await page.waitForTimeout(300);
check('escape closes confirm, drawer stays', !(await page.$('[role="dialog"][aria-label="Smazat lead?"]')) && !!(await page.$('[role="dialog"][aria-label="Detail leadu"]')));
await page.click('[data-testid="drawer-modal-open"]');
await page.waitForSelector('[role="dialog"][aria-label="Úprava leadu"]');
await page.waitForTimeout(250);
const dModalZ = await zOf('[role="dialog"][aria-label="Úprava leadu"]');
await page.click('#drawer-modal-select');
await page.waitForSelector('[role="listbox"]');
await page.waitForTimeout(250);
const dListZ = await zOf('[role="listbox"]');
check('modal above drawer and select above modal', dModalZ > drawerZ && dListZ > dModalZ, `drawer=${drawerZ} modal=${dModalZ} list=${dListZ}`);
await page.keyboard.press('Escape'); await page.waitForTimeout(250);
await page.keyboard.press('Escape'); await page.waitForTimeout(300);
check('two escapes close select + modal, drawer stays', !(await page.$('[role="dialog"][aria-label="Úprava leadu"]')) && !!(await page.$('[role="dialog"][aria-label="Detail leadu"]')));
await page.keyboard.press('Escape'); await page.waitForTimeout(400);
check('third escape closes drawer', !(await page.$('[role="dialog"][aria-label="Detail leadu"]')));

// ── 4. Popover collision: trigger near bottom-right corner ───────────────
await page.goto(`${BASE}/popover`, { waitUntil: 'networkidle' });
const popoverInViewport = await page.evaluate(async () => {
  const btn = Array.from(document.querySelectorAll('button')).find((b) => b.textContent.includes('Otevřít popover'));
  if (!btn) return 'no-trigger';
  // move trigger to bottom-right corner
  btn.style.position = 'fixed'; btn.style.right = '4px'; btn.style.bottom = '4px'; btn.style.zIndex = '5';
  btn.click();
  await new Promise((r) => setTimeout(r, 400));
  const panels = Array.from(document.body.children).filter((el) => el.getAttribute('data-position'));
  const p = panels[panels.length - 1];
  if (!p) return 'no-panel';
  const r = p.getBoundingClientRect();
  return { top: r.top, left: r.left, right: r.right, bottom: r.bottom, vw: innerWidth, vh: innerHeight, pos: p.getAttribute('data-position') };
});
check('popover stays inside viewport near corner', typeof popoverInViewport === 'object' && popoverInViewport.left >= 0 && popoverInViewport.right <= popoverInViewport.vw && popoverInViewport.top >= 0 && popoverInViewport.bottom <= popoverInViewport.vh, JSON.stringify(popoverInViewport));

// ── 4b. DragList size + Combobox fullWidth ───────────────────────────────
await page.goto(`${BASE}/draglist`, { waitUntil: 'networkidle' });
const rowHeights = await page.evaluate(() => {
  const h = (id) => { const r = document.querySelector(`[data-testid="${id}"] [draggable="true"]`); return r ? Math.round(r.getBoundingClientRect().height) : null; };
  return { md: h('draglist-md'), sm: h('draglist-sm') };
});
check('draglist size sm renders 36px rows, md stays 44px', rowHeights.sm !== null && rowHeights.sm <= 36 && rowHeights.md === 44, JSON.stringify(rowHeights));
const chevron = await page.$('[data-testid="draglist-expand-demo"] [draggable="true"] button');
if (chevron) { await chevron.click(); await page.waitForTimeout(100); }
const expandCounts = await page.evaluate(() => ({ reorder: document.querySelector('[data-testid="draglist-reorder-count"]')?.textContent, expand: document.querySelector('[data-testid="draglist-expand-count"]')?.textContent }));
check('draglist onExpandedChange fires instead of onReorder', expandCounts.reorder === '0' && expandCounts.expand === '1', JSON.stringify(expandCounts));
await page.goto(`${BASE}/combobox`, { waitUntil: 'networkidle' });
const cbWidth = await page.evaluate(() => { const el = document.querySelector('.combobox-fullwidth-demo'); return el ? { field: Math.round(el.getBoundingClientRect().width), parent: Math.round(el.parentElement.getBoundingClientRect().width) } : null; });
check('combobox fullWidth fills its parent', !!cbWidth && cbWidth.field === cbWidth.parent, JSON.stringify(cbWidth));

// ── 5. Pages load without console errors ─────────────────────────────────
for (const id of ['button','input','select','combobox','draglist','numberinput','checkbox','radio','switch','tag','card','table','datagrid','accordion','timeline','calendar','tooltip','popover','dropdownmenu','sidebaritem','appsidebar','breadcrumb','spotlight','toast','emptystate','linechart','datepicker','colorpicker','phoneinput','sheet','confirmdialog','slider','fileupload','iconbutton','link','textarea']) {
  errors.length = 0;
  await page.goto(`${BASE}/${id}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(150);
  const fatal = errors.filter((e) => !e.includes('favicon') && !e.includes('404'));
  check(`page /${id} without console errors`, fatal.length === 0, fatal.slice(0, 2).join(' | '));
}

// ── 6. Spotlight: Enter selects first result ─────────────────────────────
await page.goto(`${BASE}/button`, { waitUntil: 'networkidle' });
await page.keyboard.press('Meta+k');
await page.waitForTimeout(200);
let spot = await page.$('[role="dialog"][aria-modal="true"] input[role="combobox"]');
if (!spot) { await page.keyboard.press('Control+k'); await page.waitForTimeout(200); spot = await page.$('[role="dialog"][aria-modal="true"] input[role="combobox"]'); }
if (spot) {
  await spot.type('Modal');
  await page.waitForTimeout(200);
  const firstSelected = await page.evaluate(() => { const o = document.querySelector('[role="option"]'); return o ? o.getAttribute('aria-selected') : null; });
  check('spotlight highlights first result', firstSelected === 'true', String(firstSelected));
  await page.keyboard.press('Enter');
  await page.waitForTimeout(400);
  check('spotlight enter navigates to first result', page.url().includes('/modal'), page.url());
} else {
  check('spotlight opened via shortcut', false, 'could not open spotlight');
}

await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
process.exit(failed.length ? 1 : 0);
