import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { loadSettings, saveSettings, SETTINGS_KEY } from '../src/game/save';
import { DEFAULT_LARA_LOOK, lookOptions, type LaraLook } from '../src/ui/lara';
import { browseLaraLook, lookId } from '../src/ui/lara-catalog';

const fields = ['outfit', 'hair', 'demeanor', 'accessory'] as const;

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
    const selected = browseLaraLook(initial.laraLook, 'accessory', 1);
    saveSettings({ ...initial, laraLook: selected }, storage);
    expect([...store.keys()]).toEqual([SETTINGS_KEY]);
    expect(loadSettings(storage).laraLook).toEqual(selected);
  });
});

describe('available portraits', () => {
  it('reaches every release by changing one compatible selection at a time', () => {
    const initial = DEFAULT_LARA_LOOK;
    const queue: LaraLook[] = [initial];
    const visited = new Set([lookId(initial)]);
    for (const look of queue) {
      for (const field of fields) {
        for (const direction of [-1, 1] as const) {
          const next = browseLaraLook(look, field, direction);
          expect(next).toEqual({ ...look, [field]: next[field] });
          const stem = lookId(next);
          if (!visited.has(stem)) {
            visited.add(stem);
            queue.push(next);
          }
        }
      }
    }
    expect(visited.size).toBe(1920);
    for (const field of fields) {
      let look = initial;
      for (const _ of lookOptions[field]) look = browseLaraLook(look, field, 1);
      expect(look).toEqual(initial);
    }
  });

  it('ships transparent sheets with the dimensions used by the renderer', () => {
    for (const [name, width, height] of [
      ['body', 1536, 1024], ['book', 1536, 1024], ['cigarette', 1536, 1024],
      ['hair', 1774, 887], ['heads', 1774, 887], ['props', 1254, 1254],
    ] as const) {
      const file = readFileSync('public/portraits/lara/layers/' + name + '.png');
      expect(file.toString('ascii', 1, 4)).toBe('PNG');
      expect(file[25]).toBe(6);
      expect([file.readUInt32BE(16), file.readUInt32BE(20)]).toEqual([width, height]);
    }
  });
});
