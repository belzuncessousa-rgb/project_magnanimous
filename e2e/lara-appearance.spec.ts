import { expect, test } from '@playwright/test';
import { finishOpening } from './opening';

test('Amanda opens the term and hands the map to Lara for the address', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'New game' }).click();
  await finishOpening(page, true);
  await expect(page.getByRole('button', { name: 'Inauguration Address' })).toBeVisible();
  await page.getByRole('button', { name: 'Open the tablet where you left it' }).click();
  const tablet = page.getByRole('dialog', { name: 'Kunasai tablet' });
  await tablet.getByRole('button', { name: 'Codex' }).click();
  await tablet.getByRole('button', { name: /Lara Vento/ }).click();
  await expect(tablet.getByText(/Vento was a public prosecutor/)).toBeVisible();
  await expect(tablet.locator('.np-codex-portrait img')).toHaveAttribute('src', /lara-standing/);
});
