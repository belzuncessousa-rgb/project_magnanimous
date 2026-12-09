import atlas from '../public/map/regions.json' with { type: 'json' };
import { expect, test } from '@playwright/test';

test('letters stay anchored through zoom and reading a neighbour', async ({ page }, info) => {
  await page.goto('/');
  const button = (name: string | RegExp) => page.getByRole('button', { name });
  await button('New game').click();
  await page.getByRole('button', { name: 'Begin presidency' }).click();
  const pins = page.locator('.map-toast');
  await expect(pins.first()).toBeVisible();
  await page.waitForTimeout(750);
  const locations = Object.fromEntries([
    ...Object.entries(atlas.points).map(([id, point]) => [id, point.at]),
    ...atlas.regions.map(region => [region.id, region.center]),
  ]);
  const positions = () => pins.evaluateAll((els, anchors) => {
    const svg = document.querySelector<SVGSVGElement>('.map-svg')!;
    const host = svg.parentElement!.getBoundingClientRect();
    return Object.fromEntries(els.map(el => {
      const p = el as HTMLElement;
      const id = p.dataset.location!;
      const [x, y] = anchors[id];
      const anchor = new DOMPoint(x, y).matrixTransform(svg.getScreenCTM()!);
      return [id, [host.left + parseFloat(p.style.left) + p.offsetWidth / 2 - anchor.x,
        host.top + parseFloat(p.style.top) - anchor.y]];
    }));
  }, locations);
  const start = await positions();
  for (const offset of Object.values(start)) expect(offset[1]).toBeCloseTo(4, 1);
  expect(start['st-veldra']![0]).toBeCloseTo(0, 1);
  const stable = async () => {
    const current = await positions();
    for (const id of Object.keys(current)) {
      expect(current[id]![0]).toBeCloseTo(start[id]![0]!, 1);
      expect(current[id]![1]).toBeCloseTo(start[id]![1]!, 1);
    }
  };
  const capture = async (name: string) => page.screenshot({ path: 'artifacts/ui-review/' + info.project.name + '-opening-' + name + '.jpg', quality: 88 });
  await capture('desk');
  await button('Increase map zoom').click();
  await stable();
  await page.waitForTimeout(450);
  await stable();
  await button('Decrease map zoom').click();
  await page.waitForTimeout(400);
  await stable();
  await page.locator('.map-toast[data-location="st-veldra"]').click();
  const cityList = page.locator('.place-messages');
  await expect(cityList.getByRole('img')).toHaveCount(0);
  await button('Lucas Belzens').click({timeout:4000});
  const note = page.locator('.readable-card.kind-note');
  await expect(note).toContainText('Dear Lara');
  await expect(note.locator('h3')).toHaveCount(0);
  await page.mouse.move(1, 1);
  await page.waitForTimeout(300);
  await capture('letter');
  await note.getByRole('button', { name: 'Close' }).click();
  await expect(note).toBeHidden();
  await stable();
  await page.locator('.map-toast[data-location="atiaiaba"]').click();
  await button('Edvar Solano').click({timeout:4000});
  await expect(note).toContainText('Madam President');
  await note.getByRole('button', { name: 'Close' }).click();
  await button('Notes').click();
  await expect(page.getByRole('dialog').getByText('Lucas Belzens')).toBeVisible();
  await page.getByRole('dialog').getByRole('button', { name: 'Close' }).click();
  await button('Increase map zoom').click();
  await page.waitForTimeout(400);
  await capture('terrain');
  await stable();
});

test('a social post opens the matching story even when the paper has two articles', async ({ page }, info) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'New game' }).click();
  await page.getByRole('button', { name: 'Begin presidency' }).click();
  await page.evaluate(() => {
    const key = 'magnanimous.save.v1';
    const saved = JSON.parse(localStorage.getItem(key)!);
    saved.state.printedNews = ['c1t1-dispatch-guests', 'c1t1-dispatch-sovereign', 'c1t1-voice-tamarin', 'c1t1-ledger-oath'];
    localStorage.setItem(key, JSON.stringify(saved));
  });
  await page.reload();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Open the tablet where you left it' }).click();
  const tablet = page.getByRole('dialog', { name: 'Kunasai tablet' });
  await expect(tablet.locator('[data-count="news"]')).toHaveText('4');
  await expect(tablet.locator('[data-count="social"]')).toBeVisible();
  await tablet.getByRole('button', { name: 'Social' }).click();
  await expect(tablet.locator('.np-post')).toHaveCount(4);
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'artifacts/ui-review/' + info.project.name + '-opening-feed.jpg', quality: 88 });
  await tablet.locator('.np-post').filter({ hasText: 'We asked both embassies' }).getByRole('button', { name: 'Read in the paper' }).click();
  await expect(tablet.locator('.np-lead h2')).toContainText('Embassies asked');
  await expect(tablet.locator('.np-rest h3')).toContainText('Zharan brings');
  await tablet.getByRole('button', { name: 'Back to home screen' }).click();
  await expect(tablet.locator('[data-count="social"]')).toHaveCount(0);
  await expect(tablet.locator('[data-count="news"]')).toHaveText('2');
  await page.reload();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Open the tablet where you left it' }).click();
  await expect(tablet.locator('[data-count="social"]')).toHaveCount(0);
  await expect(tablet.locator('[data-count="news"]')).toHaveText('2');
});

test('foreign correspondence shares a city pin and keeps its sender on the letter', async ({ page }) => {
  await page.goto('/');
  const button = (name: string) => page.getByRole('button', { name });
  await button('New game').click();
  await button('Begin presidency').click();
  const pin = page.locator('.place-alert[data-location="capital"]');
  await expect(pin).toHaveCount(1);
  await pin.click();
  const list = page.locator('.place-messages');
  await expect(list.getByRole('button', { name: 'Mission of Zharan' })).toBeVisible();
  await list.getByRole('button', { name: 'Embassy of the Arennian Federation' }).click();
  const card = page.locator('.readable-card');
  await expect(card).toContainText('Embassy of the Arennian Federation');
  await card.getByRole('button', { name: 'Close' }).click();
  await pin.click();
  await expect(list.getByRole('button', { name: 'Mission of Zharan' })).toBeVisible();
  await expect(list.getByRole('button', { name: 'Embassy of the Arennian Federation' })).toHaveCount(0);
});
