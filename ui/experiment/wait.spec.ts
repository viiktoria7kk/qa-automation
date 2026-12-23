import { test, expect, type Page } from '@playwright/test';
import { appendFileSync } from 'node:fs';
import { USERS } from '../tests/data/users';

const OUT = process.env.EXP_OUT ?? 'experiment/results.csv';

async function loginSlow(page: Page) {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(USERS.slow.username);
  await page.getByPlaceholder('Password').fill(USERS.slow.password);
  await page.getByRole('button', { name: 'Login' }).click();
}
async function startLoading(page: Page) {
  await page.goto('https://the-internet.herokuapp.com/dynamic_loading/2');
  await page.getByRole('button', { name: 'Start' }).click();
}
const stands = [
  { name: 'swag', act: loginSlow, target: '.title', text: 'Products' },
  { name: 'dynamic', act: startLoading, target: '#finish', text: 'Hello World!' },
];
for (const { name, act, target, text } of stands) {
  for (const mode of ['1000', 'expect', '5000']) {
    test(`${name} ${mode}`, async ({ page }) => {
      const loc = page.locator(target);
      const t0 = Date.now();
      await act(page);
      const acted = Date.now() - t0;
      let ok = false;
      try {
        if (mode === 'expect') await expect(loc).toHaveText(text, { timeout: 15_000 });
        else {
          await page.waitForTimeout(Number(mode));
          expect(await loc.allTextContents()).toEqual([text]);
        }
        ok = true;
      } finally {
        appendFileSync(OUT, `${name},${mode},${ok},${acted},${Date.now() - t0}\n`);
      }
    });
  }
}
