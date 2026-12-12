import { expect, type Page } from '@playwright/test';

export async function finishOpening(page: Page, guide = false) {
  const reduced = await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const scene = page.locator('.vn-tutorial.open');
  const advance = () => scene.getByRole('button', { name: /^Continue/ }).click();
  await expect(scene.locator('.portrait-left img')).toBeVisible();
  await advance();
  await advance();
  await advance();
  await scene.getByRole('button', { name: guide ? /Show me, Amanda/ : /I think I'm ready/ }).click();
  if (guide) {
    for (const id of ['markers', 'hud']) {
      const target = page.locator(`[data-ui="${id}"].tut-highlight`).first();
      await expect(target).toBeVisible();
      await expect(scene.locator('.blk.current')).toBeInViewport();
      if (id === 'hud') {
        const ledger = await target.boundingBox();
        const caption = await scene.locator('.vn-column').boundingBox();
        expect(ledger!.y + ledger!.height).toBeLessThanOrEqual(caption!.y);
      }
      await page.screenshot({ path: `artifacts/ui-review/opening-${id}-${page.viewportSize()?.width}.png` });
      await advance();
    }
  }
  await advance();
  await scene.getByRole('button', { name: /Put the speech/ }).click();
  await scene.getByRole('button', { name: /Return to the map/ }).click();
  await expect(page.getByRole('button', { name: 'Inauguration Address' })).toBeVisible();
  await page.emulateMedia({ reducedMotion: reduced ? 'reduce' : 'no-preference' });
}
