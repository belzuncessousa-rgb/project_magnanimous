import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { loadSettings, saveSettings, SETTINGS_KEY } from '../src/game/save';
import { DEFAULT_LARA_LOOK, type LaraLook } from '../src/ui/lara';
import { browseLaraLook, laraCombinationStem, laraPortraitStems, releasedLaraLooks } from '../src/ui/lara-catalog';

const fields = ['outfit', 'hair', 'demeanor'] as const;

describe('Lara’s cosmetic settings', () => {
  it('keeps valid fields in older or partially corrupt settings', () => {
    const settings = loadSettings({
      getItem: () => JSON.stringify({ laraLook: { hair: 'low-bun', demeanor: '../invalid' } }),
      setItem: () => {},
      removeItem: () => {},
    });
    expect(settings.laraLook).toEqual({ ...DEFAULT_LARA_LOOK, hair: 'low-bun' });
  });

  it('round-trips the appearance independently of saved campaign progress', () => {
    const store = new Map<string, string>();
    const storage = {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => { store.set(key, value); },
      removeItem: (key: string) => { store.delete(key); },
    };
    const initial = loadSettings(storage);
    const selected = browseLaraLook(initial.laraLook, 'outfit', 1);
    saveSettings({ ...initial, laraLook: selected }, storage);
    expect([...store.keys()]).toEqual([SETTINGS_KEY]);
    expect(loadSettings(storage).laraLook).toEqual(selected);
  });
});

describe('available portraits', () => {
  it('reaches every release by changing one compatible selection at a time', () => {
    const initial = DEFAULT_LARA_LOOK;
    const queue: LaraLook[] = [initial];
    const visited = new Set([laraCombinationStem(initial)]);
    for (const look of queue) {
      for (const field of fields) {
        for (const direction of [-1, 1] as const) {
          const next = browseLaraLook(look, field, direction);
          expect(next).toEqual({ ...look, [field]: next[field] });
          const stem = laraCombinationStem(next);
          if (!visited.has(stem)) {
            visited.add(stem);
            queue.push(next);
          }
        }
      }
    }
    expect(visited).toEqual(new Set(releasedLaraLooks.map(laraCombinationStem)));
  });

  it('has 168 individual transparent PNGs and cycles every option independently', () => {
    expect(releasedLaraLooks).toHaveLength(168);
    for (const look of releasedLaraLooks) {
      const stems = laraPortraitStems(look);
      expect(stems.slice(0, 2)).toEqual([laraCombinationStem(look), 'lara-standing']);
      const file = readFileSync('public/portraits/' + stems[0] + '.png');
      expect(file.toString('ascii', 1, 4)).toBe('PNG');
      expect(file[25]).toBe(6);
      for (const field of fields) {
        const next = browseLaraLook(look, field, 1);
        expect(next[field]).not.toBe(look[field]);
        expect({ ...next, [field]: look[field] }).toEqual(look);
        expect(browseLaraLook(next, field, -1)).toEqual(look);
      }
    }
  });
});
