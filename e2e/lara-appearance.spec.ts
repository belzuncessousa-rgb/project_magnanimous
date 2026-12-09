import { expect, test, type Page } from '@playwright/test';

async function openAppearance(page: Page) {
  await page.getByRole('button', { name: /menu/i }).click();
  await page.getByRole('button', { name: 'Lara’s appearance', exact: false }).click();
  return page.getByRole('dialog', { name: 'Lara’s appearance' });
}

test('selected portrait survives a reload and appears in the Codex', async ({ page, isMobile }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'New game' }).click();
  let appearance = page.getByRole('dialog', { name: 'President Lara Vento' });
  const preview = appearance.getByRole('img', { name: /Lara Vento/ });
  await expect(preview).toHaveAttribute('data-look', /official-dark\/shoulder-waves\/neutral/);
  const nextOutfit = appearance.getByRole('button', { name: 'Next outfit' });
  if (isMobile) await nextOutfit.click();
  else {
    await nextOutfit.focus();
    await nextOutfit.press('ArrowRight');
    await expect(nextOutfit).toBeFocused();
  }
  await expect(preview).toHaveAttribute('data-look', /business-slate.*shoulder-waves.*neutral/);
  await appearance.getByRole('button', { name: 'Next hairstyle' }).click();
  await appearance.getByRole('button', { name: 'Next pose & expression' }).click();
  await appearance.getByRole('button', { name: 'Next accessory' }).click();
  const portraitPath = /business-slate.*low-bun.*compassionate.*tortoiseshell/;
  await expect(preview).toHaveAttribute('data-look', portraitPath);
  await page.screenshot({ path: 'artifacts/ui-review/' + (isMobile ? 'phone' : 'desktop') + '-lara.png' });
  await expect(page.getByRole('button', { name: 'Begin presidency' })).toBeInViewport();
  await expect.poll(() => page.evaluate(() => localStorage.getItem('magnanimous.save.v1'))).toBeNull();
  await appearance.getByRole('button', { name: 'Begin presidency' }).click();
  await expect(page.getByRole('button', { name: 'Menu' })).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: 'Continue' }).click();
  appearance = await openAppearance(page);
  await expect(appearance.getByRole('img', { name: /Lara Vento/ })).toHaveAttribute('data-look', portraitPath);
  await appearance.getByRole('button', { name: 'Close' }).click();
  await page.getByRole('button', { name: 'Open the tablet where you left it' }).click();
  const tablet = page.getByRole('dialog', { name: 'Kunasai tablet' });
  await tablet.getByRole('button', { name: 'Codex' }).click();
  await tablet.getByRole('button', { name: /Lara Vento/ }).click();
  const codexImage = tablet.locator('.np-codex-portrait canvas');
  await expect(codexImage).toHaveAttribute('data-look', portraitPath);
  await expect.poll(() => codexImage.evaluate((image: HTMLCanvasElement) => image.width)).toBeGreaterThan(0);
});

test('back and escape discard the portrait draft and preserve the saved presidency', async ({ page }) => {
  await page.goto('/');
  const button = (name: string) => page.getByRole('button', { name });
  const saved = () => page.evaluate(() => [localStorage.getItem('magnanimous.save.v1'), localStorage.getItem('magnanimous.settings.v1')]);
  await button('New game').click();
  await button('Begin presidency').click();
  await button('Menu').click();
  await page.getByRole('button', { name: /^Save & quit/ }).click();
  const before = await saved();
  expect(before[0]).toBeTruthy();
  for (const action of ['Back', 'Escape']) {
    await button('New game').click();
    await expect(page.locator('.setup-replace')).toBeVisible();
    await button('Next hairstyle').click();
    if (action === 'Back') await button('Back').click();
    else await page.keyboard.press('Escape');
    await expect(button('New game')).toBeVisible();
    expect(await saved()).toEqual(before);
  }
  await button('Continue').click();
  await expect(button('Menu')).toBeVisible();
  await expect(page.locator('.president-setup')).toHaveCount(0);
});

test('clothes and hair leave Lara’s eyes, nose and mouth unchanged', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'New game' }).click();
  const portrait = page.locator('.look-portrait canvas');
  const face = () => portrait.evaluate((canvas: HTMLCanvasElement) => {
    const pixels = canvas.getContext('2d')!.getImageData(390, 252, 100, 116).data;
    return pixels.reduce((hash, byte) => Math.imul(hash ^ byte, 16777619), 2166136261);
  });
  const original = await face();
  for (const [option, count] of [['outfit', 6], ['hairstyle', 8]] as const) {
    for (let i = 0; i < count; i++) {
      const before = await portrait.getAttribute('data-look');
      await page.getByRole('button', { name: 'Next ' + option }).click();
      await expect(portrait).not.toHaveAttribute('data-look', before!);
      expect(await face()).toBe(original);
    }
  }
  // Handheld items replace the whole arm pose. Check both the eyes and the
  // area occupied by the forearms while stepping backwards from None.
  const arms = () => portrait.evaluate((canvas: HTMLCanvasElement) => {
    const pixels = canvas.getContext('2d')!.getImageData(160, 760, 560, 200).data;
    return pixels.reduce((hash, byte) => Math.imul(hash ^ byte, 16777619), 2166136261);
  });
  const poses = new Set([await arms()]);
  for (const item of ['cigarette', 'book']) {
    await page.getByRole('button', { name: 'Previous accessory' }).click();
    await expect(portrait).toHaveAttribute('data-look', new RegExp('/' + item + '$'));
    expect(await face()).toBe(original);
    poses.add(await arms());
  }
  expect(poses.size).toBe(3);
  await page.getByRole('button', { name: 'Previous pose & expression' }).click();
  await expect(portrait).toHaveAttribute('data-look', /smiling/);
  expect(await face()).not.toBe(original);
});
