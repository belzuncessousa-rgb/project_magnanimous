import { test, expect } from '@playwright/test';

test('title, campaign playlist, desk sounds, mute and resume', async ({ page }) => {
  await page.addInitScript(() => {
    const clips: HTMLAudioElement[] = [];
    Object.assign(window, { clips });
    window.Audio = class extends Audio {
      constructor(src?: string) { super(src); clips.push(this); }
    };
  });
  const button = (name: string | RegExp) => page.getByRole('button', { name });
  const playing = (name: string) => page.evaluate(name =>
    (window as any).clips.some((a: HTMLAudioElement) => a.src.endsWith(name+'.ogg') &&
      !a.paused && a.currentTime > 0 && !a.muted && a.volume > 0), name);
  await page.goto('/');
  await button('Settings').click();
  await expect.poll(() => playing('title-theme')).toBe(true);
  await page.getByLabel('Music during play').check();
  await button('Close').click();
  await button('New game').click();
  await page.getByRole('button', { name: 'Begin presidency' }).click();
  await expect.poll(() => playing('the-long-road')).toBe(true);
  await button('Inauguration Address').click();
  await expect.poll(() => page.evaluate(() => (window as any).clips.some((a: HTMLAudioElement) =>
    a.src.endsWith('document-open.ogg') && a.currentTime > 0))).toBe(true);
  await button('Not now').click();
  await page.evaluate(() => {
    const track = (window as any).clips.find((a: HTMLAudioElement) => a.src.endsWith('the-long-road.ogg'));
    track.currentTime = track.duration - .15;
  });
  await expect.poll(() => playing('after-the-vote')).toBe(true);
  await button('Menu').click();
  await button(/Settings/).click();
  await page.getByLabel('Mute all sound').check();
  expect(await playing('after-the-vote')).toBe(false);
  await page.getByLabel('Mute all sound').uncheck();
  await expect.poll(() => playing('after-the-vote')).toBe(true);
  await page.reload();
  await button('Continue').click();
  await expect.poll(() => playing('the-long-road')).toBe(true);
  await button('Menu').click();
  await button(/Settings/).click();
  await page.getByLabel('Music during play').uncheck();
  await expect.poll(() => playing('the-long-road')).toBe(false);
});
