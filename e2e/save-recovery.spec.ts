import { expect, test } from '@playwright/test';

test('a failed save keeps the game open and a retry survives reload', async ({ page }) => {
  await page.goto('/');
  const button = (name: string | RegExp) => page.getByRole('button', { name });
  await button('New game').click();
  await page.getByRole('button', { name: 'Begin presidency' }).click();
  await page.evaluate(() => {
    localStorage.removeItem('magnanimous.save.v1');
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key === 'magnanimous.save.v1') throw new DOMException('Storage full', 'QuotaExceededError');
      original.call(this, key, value);
    };
    window.addEventListener('restore-storage', () => { Storage.prototype.setItem = original; }, { once: true });
  });
  for (const action of [/^Save Keep/, /^Save & quit/]) {
    await button('Menu').click();
    await button(action).click();
    const warning = page.getByRole('dialog', { name: 'Game could not be saved' });
    await expect(warning).toBeVisible();
    await warning.getByRole('button', { name: 'Close' }).click();
    await expect(button('Inauguration Address')).toBeVisible();
  }
  await page.evaluate(() => window.dispatchEvent(new Event('restore-storage')));
  await button('Menu').click();
  await button(/^Save & quit/).click();
  await expect(button('Continue')).toBeEnabled();
  await page.reload();
  await button('Continue').click();
  await expect(button('Inauguration Address')).toBeVisible();
});
