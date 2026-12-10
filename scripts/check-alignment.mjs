// Mereni vysek ovladacich prvku na strance /alignment proti bezicimu preview (`yarn preview`).
// Kazdy prvek v radku musi mit presne vysku ze skaly controlHeight a spodni hrany v jedne linii,
// ve svetlem i tmavem motivu.
//
//   yarn preview
//   yarn test:alignment      # PREVIEW_URL a PLAYWRIGHT_CHROMIUM jsou volitelne (viz smoke-preview.mjs)
import { chromium } from 'playwright';

const BASE = process.env.PREVIEW_URL || 'http://127.0.0.1:3000';
const EXPECTED = { xs: 28, sm: 32, md: 36, lg: 40 };

const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM } : {});
const page = await browser.newPage({ viewport: { width: 1800, height: 1000 } });
const errors = [];
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));

let failed = 0;

await page.goto(`${BASE}/alignment`, { waitUntil: 'networkidle' });

for (const theme of ['light', 'dark']) {
  await page.evaluate((t) => document.body.setAttribute('data-theme', t), theme);
  await page.waitForTimeout(200);

  const rows = await page.evaluate(() => {
    // Ovladaci prvek v bunce = nejvyssi potomek s viditelnym 1px rameckem (i pruhlednym) a nenulovou vyskou,
    // ktery neni popisek. Bunka muze obsahovat label nad polem.
    const controlOf = (cell) => {
      const all = [cell, ...cell.querySelectorAll('*')];
      for (const el of all) {
        if (el === cell) continue;
        const cs = getComputedStyle(el);
        if (cs.borderTopStyle !== 'none' && parseFloat(cs.borderTopWidth) >= 1 && el.getBoundingClientRect().height > 0) {
          return el;
        }
      }
      return null;
    };
    return [...document.querySelectorAll('[data-align-row]')].map((row) => ({
      row: row.getAttribute('data-align-row'),
      cells: [...row.querySelectorAll('[data-align-cell]')].map((cell) => {
        const el = controlOf(cell);
        const r = el?.getBoundingClientRect();
        return {
          name: cell.getAttribute('data-align-cell'),
          height: r ? Math.round(r.height * 100) / 100 : null,
          width: r ? Math.round(r.width * 100) / 100 : null,
          bottom: r ? Math.round(r.bottom * 100) / 100 : null,
          top: r ? Math.round(r.top * 100) / 100 : null,
        };
      }),
    }));
  });

  for (const { row, cells } of rows) {
    const size = row.split('-')[0];
    const expected = EXPECTED[size];
    const bad = cells.filter((c) => c.height !== expected);
    const bottoms = new Set(cells.map((c) => c.bottom));
    const iconBtn = cells.find((c) => c.name === 'button-icon');
    const square = iconBtn && iconBtn.width === iconBtn.height;
    const ok = bad.length === 0 && bottoms.size === 1 && square;
    if (!ok) failed++;
    console.log(`${ok ? 'PASS' : 'FAIL'} [${theme}] ${row}: expected ${expected}px`);
    for (const c of bad) console.log(`   ${c.name}: ${c.height}px`);
    if (bottoms.size > 1) console.log(`   bottoms differ: ${cells.map((c) => `${c.name}=${c.bottom}`).join(', ')}`);
    if (!square) console.log(`   icon button not square: ${iconBtn?.width}x${iconBtn?.height}`);
  }
}

if (errors.length) {
  failed++;
  console.log(errors.join('\n'));
}
await browser.close();
console.log(failed ? `\n${failed} check(s) failed` : '\nAll alignment checks passed');
process.exit(failed ? 1 : 0);
