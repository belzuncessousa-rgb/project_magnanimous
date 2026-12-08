import { expect, test, type Page } from '@playwright/test';

async function openAppearance(page: Page) {
  await page.getByRole('button', { name: /menu/i }).click();
  await page.getByRole('button', { name: 'Lara’s appearance', exact: false }).click();
  return page.getByRole('dialog', { name: 'Lara’s appearance' });
}

test('selected portrait survives a reload and appears in the Codex', async ({ page, isMobile }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'New game' }).click();
  let appearance = await openAppearance(page);
  const preview = appearance.getByRole('img', { name: /Lara Vento/ });
  await expect(preview).toHaveAttribute('src', /official-dark\/shoulder-waves\/neutral/);
  const nextOutfit = appearance.getByRole('button', { name: 'Next outfit' });
  if (isMobile) await nextOutfit.click();
  else {
    await nextOutfit.focus();
    await nextOutfit.press('ArrowRight');
    await expect(nextOutfit).toBeFocused();
  }
  await expect(preview).toHaveAttribute('src', /business-slate.*shoulder-waves.*neutral/);
  await appearance.getByRole('button', { name: 'Next hairstyle' }).click();
  await appearance.getByRole('button', { name: 'Next pose & expression' }).click();
  const portraitPath = /business-slate.*low-bun.*compassionate/;
  await expect(preview).toHaveAttribute('src', portraitPath);
  await page.screenshot({ path: 'artifacts/ui-review/' + (isMobile ? 'phone' : 'desktop') + '-lara.png' });
  await page.reload();
  await page.getByRole('button', { name: 'Continue' }).click();
  appearance = await openAppearance(page);
  await expect(appearance.getByRole('img', { name: /Lara Vento/ })).toHaveAttribute('src', portraitPath);
  await appearance.getByRole('button', { name: 'Close' }).click();
  await page.getByRole('button', { name: 'Open the tablet where you left it' }).click();
  const tablet = page.getByRole('dialog', { name: 'Kunasai tablet' });
  await tablet.getByRole('button', { name: 'Codex' }).click();
  await tablet.getByRole('button', { name: /Lara Vento/ }).click();
  const codexImage = tablet.locator('.np-codex-portrait img');
  await expect(codexImage).toHaveAttribute('src', portraitPath);
  await expect.poll(() => codexImage.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
});
