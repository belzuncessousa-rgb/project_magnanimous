import { expect, test } from '@playwright/test';

test('social opens before the speech with a reply, an illustration and readable handles', async ({ page }, info) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'New game' }).click();
  await page.getByRole('button', { name: 'Begin presidency' }).click();
  await page.getByRole('button', { name: 'Open the tablet where you left it' }).click();
  const dialog = page.getByRole('dialog', { name: 'Kunasai tablet' });
  await dialog.getByRole('button', { name: 'Social' }).click();
  const feed = dialog.locator('.np-social');
  await expect(feed.locator('.np-reply')).toContainText('wedding');
  await expect(feed.locator('.np-handle')).toHaveCount(9);
  await expect(feed.locator('.by-lino')).toContainText('@LinoOnRoute');
  await expect(feed.locator('.np-source-mark img')).toHaveCount(10);
  await expect(feed.locator('.np-reply img')).toHaveAttribute('src', /teo.webp/);
  await expect.poll(() => feed.locator('.np-photo').first().evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  expect(await feed.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  await page.waitForTimeout(450);
  await dialog.locator('.np-screen').screenshot({ path: 'artifacts/ui-review/' + info.project.name + '-social-first.png' });
});

test('social restores just the campaign issue and Nara’s radio post for a hired singer', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'New game' }).click();
  await page.getByRole('button', { name: 'Begin presidency' }).click();
  await page.evaluate(() => {
    const key = 'magnanimous.save.v1';
    const save = JSON.parse(localStorage.getItem(key)!);
    save.state.flags['cabinet.communications'] = 'celebrity';
    save.state.printedNews = ['c1t1-ledger-oath', 'n82-ledger-forum'];
    save.state.lastIssue = { slot: '8.2', dateLabel: '19 October · Year 4', ids: ['n82-ledger-forum'] };
    localStorage.setItem(key, JSON.stringify(save));
  });
  await page.reload();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Open the tablet where you left it' }).click();
  const dialog = page.getByRole('dialog', { name: 'Kunasai tablet' });
  await dialog.getByRole('button', { name: 'Social' }).click();
  await expect(dialog.locator('.by-nara')).toContainText('sandwich');
  await expect(dialog.locator('.by-solano')).toContainText('one question each');
  await expect(dialog.locator('.np-post')).toHaveCount(1);
  const lastPhoto = dialog.locator('.by-iara .np-photo');
  await lastPhoto.scrollIntoViewIfNeeded();
  await expect.poll(() => lastPhoto.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await expect(lastPhoto).toHaveAttribute('src', /street\.webp$/);
  await expect(dialog.locator('.np-social')).not.toContainText('took office');
  const dates = dialog.getByRole('combobox', { name: 'Browse personal posts by date' });
  await dates.selectOption('opening');
  await expect(dialog.locator('.by-nara')).toContainText('accordion');
  await expect(dialog.locator('.np-post')).toHaveCount(0);
  await dates.selectOption('8.2');
  await expect(dialog.locator('.by-nara')).toContainText('sandwich');
});

test('social updates without a newspaper and the news shortcut opens the latest posts', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'New game' }).click();
  await page.getByRole('button', { name: 'Begin presidency' }).click();
  await page.evaluate(() => {
    const key = 'magnanimous.save.v1';
    const save = JSON.parse(localStorage.getItem(key)!);
    const last = { slot: '1.3', dateLabel: '26 January · Year 1', ids: ['c1t3-ledger-gp6'], recruited: false };
    save.state.printedNews = last.ids;
    save.state.lastIssue = last;
    save.state.socialIssues = [last, { slot: '2.1', dateLabel: '4 March · Year 1', ids: [], recruited: false }];
    localStorage.setItem(key, JSON.stringify(save));
  });
  await page.reload();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Open the tablet where you left it' }).click();
  const dialog = page.getByRole('dialog', { name: 'Kunasai tablet' });
  await dialog.getByRole('button', { name: 'News' }).click();
  await dialog.getByRole('button', { name: /Social/ }).click();
  await expect(dialog.locator('.by-lino')).toContainText('Rain started');
  await expect(dialog.locator('.np-post')).toHaveCount(0);
  await dialog.getByRole('combobox').selectOption('1.3');
  await expect(dialog.locator('.by-lena')).toContainText('buckets');
  await expect(dialog.locator('.np-social')).not.toContainText('Rain started');
});
