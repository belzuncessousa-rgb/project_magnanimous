import { expect, test, type Page } from '@playwright/test';

async function enter(page: Page, id: string) {
  await page.goto('/');
  await page.getByRole('button', { name: 'New game' }).click();
  await page.getByRole('button', { name: 'Begin presidency' }).click();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.evaluate(scene => {
    const app = (window as unknown as { __app: { playScene(id: string, force: boolean): Promise<void> } }).__app;
    void app.playScene(scene, true);
  }, id);
  await expect(page.locator('.vn.open')).toBeVisible();
}

async function advanceUntil(page: Page, match: RegExp) {
  for (let i = 0; i < 120; i++) {
    if (await page.locator('.blk').filter({ hasText: match }).count()) return;
    const shortcut = page.getByRole('button', { name: /And the envelope/ });
    const next = page.locator('.vn .continue:visible, .vn .choice:visible:not(:disabled)').first();
    await (await shortcut.count() ? shortcut : next).click();
  }
  throw new Error('Scene did not reach ' + match);
}

test('cabinet portraits stay outside the transcript and identify ministers', async ({ page }, info) => {
  await enter(page, 'p1-blue-room');
  const chips = page.locator('.vn-cast-chip:visible');
  await expect(chips).toHaveCount(info.project.name === 'phone' ? 10 : 8);
  const layout = await chips.evaluateAll(nodes => {
    const text = document.querySelector('.vn-log')!.getBoundingClientRect();
    return nodes.map(node => {
      const r = node.getBoundingClientRect();
      return r.bottom <= text.top || r.left >= text.right || r.right <= text.left;
    });
  });
  expect(layout.every(Boolean)).toBe(true);
  const fontes = page.locator('.vn-cast-chip[aria-label="Alexander Fontes"]');
  await fontes.focus();
  await expect(page.getByRole('tooltip')).toContainText('Alexander Fontes');
  await expect(page.getByRole('tooltip').locator('img')).toBeVisible();
  await page.screenshot({ path: 'artifacts/blue-room-' + info.project.name + '.png', animations: 'disabled' });
});

test('Rosa can be identified in the anteroom before she enters', async ({ page }) => {
  await enter(page, 'p1-justice-briefing');
  const cast = page.locator('.vn-roster');
  await expect(cast).not.toHaveAttribute('data-cast', /delmar/);
  await advanceUntil(page, /put Pelan Avros's name on paper/);
  await page.getByText('Pelan Avros', { exact: true }).first().hover();
  await expect(page.getByRole('tooltip')).toContainText('Popular Movement');
  await expect(cast).not.toHaveAttribute('data-cast', /avros/);
  await advanceUntil(page, /Rosa Delmar. I said we'd give her a receipt/);
  const mention = page.locator('.blk .vn-person-name', { hasText: 'Rosa Delmar' });
  await mention.hover();
  await expect(page.getByRole('tooltip')).toContainText('Rosa Delmar');
  await expect(cast).not.toHaveAttribute('data-cast', /delmar/);
  await advanceUntil(page, /small woman in her late sixties/);
  await expect(cast).toHaveAttribute('data-cast', /delmar/);
});

test('an unnamed hospital visitor speaks without a portrait', async ({ page }) => {
  await enter(page, 'p1-health-briefing');
  await advanceUntil(page, /Doctor Dara! My mother still goes in on Thursdays/);
  const speaker = page.locator('.blk.current .speaker');
  await expect(speaker).toHaveText('Woman');
  await expect(speaker.locator('img, .vn-speaker-icon')).toHaveCount(0);
});

test('declining the petition keeps Rosa outside', async ({ page }) => {
  await enter(page, 'p1-justice-briefing');
  await advanceUntil(page, /Does Voss know/);
  const delegate = page.getByRole('button', { name: /Receive them yourself/ });
  while (!(await delegate.count())) await page.locator('.vn .continue:visible').click();
  await delegate.click();
  await advanceUntil(page, /where she wants the letter sent/);
  await expect(page.locator('.vn-roster')).not.toHaveAttribute('data-cast', /delmar/);
});
