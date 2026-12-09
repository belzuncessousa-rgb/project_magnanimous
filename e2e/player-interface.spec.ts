import { mkdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const screenshots = 'artifacts/ui-review';
mkdirSync(screenshots, { recursive: true });

test('desk, regional atlas, meeting invitation and tablet', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  const capture = async (name: string) => {
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: screenshots + '/' + info.project.name + '-' + name + '.png', animations: 'disabled' });
  };
  await page.goto('/');
  await page.getByRole('button', { name: 'New game' }).click();
  await page.getByRole('button', { name: 'Begin presidency' }).click();
  const button = (name: string) => page.getByRole('button', { name });
  await expect(button('End turn')).toBeDisabled();
  const tablet = button('Open the tablet where you left it');
  await expect(tablet).toBeInViewport({ ratio: .95 });
  const piece = button('Inauguration Address');
  await expect(piece).toBeVisible();
  await expect(piece.locator('image')).toHaveAttribute('href', /markers\/palace\.png/);
  await page.mouse.move(1, 1);
  for (const selector of ['.offmap-token[data-id="zharan"]', '.offmap-token[data-id="federation"]']) {
    await expect(page.locator(selector)).toBeInViewport({ ratio: .95 });
  }
  await expect(page.locator('.label-canal')).toBeInViewport({ ratio: .95 });
  await expect(page.locator('.terrain-borders')).toBeHidden();
  await expect(page.locator('.canal')).toBeInViewport({ ratio: .98 });
  await expect(page.locator('.hot-country[data-id=torreval]')).toBeInViewport({ ratio: .98 });
  await page.locator('.offmap-token[data-id="federation"]').click();
  const sheet = page.locator('.info-panel');
  await expect(sheet).toContainText('GDP');
  await expect(sheet).toContainText('$28T');
  await expect(sheet).not.toContainText('Cultural power');
  await sheet.getByRole('button', { name: 'Close' }).click();
  await capture('continent');
  await expect(page.locator('.atlas-controls button')).toHaveCount(2);
  await button('Menu').click();
  const menu = page.getByRole('dialog', { name: 'Menu' });
  await expect(menu).toBeVisible();
  await menu.getByRole('button', { name: 'Close' }).click();
  await button('Actions').click();
  await expect(page.locator('.sidebar')).toHaveClass(/open/);
  await button('Actions').click();
  await button('Increase map zoom').click();
  await button('Increase map zoom').click();
  await expect(page.locator('.map')).toHaveClass(/view-terrain/);
  await page.waitForTimeout(260); // Map notes settle after the zoom transition.
  await page.locator('.hot-region[data-id="mognagna"]').press('Enter');
  await expect(sheet.locator('dt').filter({ hasText: 'Stability' }).locator('+ dd')).toHaveText(/^\d+$/);
  await sheet.getByRole('button', { name: 'Close' }).click();
  await capture('kunasai');
  await expect(page.locator('.terrain-borders')).toBeVisible();
  await expect(page.locator('.towns .settlement')).toHaveCount(6);
  await button('Increase map zoom').click();
  await button('Increase map zoom').click();
  await expect(page.locator('.map')).toHaveClass(/deep-atlas/);
  await expect(page.locator('.settlement-detail').first()).toBeVisible();
  while (await button('Decrease map zoom').isEnabled()) await button('Decrease map zoom').click();
  await expect(page.locator('.map')).toHaveClass(/view-political/);
  await piece.click();
  await expect(button('Go to the meeting')).toBeVisible();
  await capture('invitation');
  await button('Not now').click();
  await tablet.click();
  const dialog = page.getByRole('dialog', { name: 'Kunasai tablet' });
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'News' }).click();
  await expect(dialog.locator('.np-app-news')).toBeInViewport();
  await dialog.getByRole('button', { name: 'Back to home screen' }).click();
  await dialog.getByRole('button', { name: 'Social' }).click();
  await expect(dialog.locator('.np-social')).toBeInViewport();
  await capture('social');
  expect(errors).toEqual([]);
});
