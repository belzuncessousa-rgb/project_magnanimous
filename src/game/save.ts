// Save/load via localStorage. Every access is wrapped: storage can be missing, full or blocked.
import { TUNING } from '../core/tuning';
import type { GameState } from '../core/types';

export const SAVE_KEY = 'magnanimous.save.v1';
export const SETTINGS_KEY = 'magnanimous.settings.v1';

export interface SaveFile {
  savedAt: string;
  dateLabel: string;
  state: GameState;
}

export interface Settings {
  textSize: 'small' | 'medium' | 'large';
  transitions: boolean;
  mapView: 'political' | 'terrain';
  /** Audio levels 0..1 (src/ui/audio.ts). */
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
  muted: boolean;
  /** Lara's cosmetic appearance (src/ui/lara.ts); never affects the story. */
  laraLook: { outfit: string; hair: string; demeanor: string };
}

export const DEFAULT_SETTINGS: Settings = {
  textSize: 'medium', transitions: true, mapView: 'political',
  masterVolume: 0.8, musicVolume: 0.6, sfxVolume: 0.7, muted: false,
  laraLook: { outfit: 'official-dark', hair: 'shoulder-waves', demeanor: 'neutral' },
};

type StorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

function storage(s?: StorageLike): StorageLike | undefined {
  if (s) return s;
  try {
    return typeof localStorage !== 'undefined' ? localStorage : undefined;
  } catch {
    return undefined;
  }
}

export function saveGame(state: GameState, s?: StorageLike): boolean {
  try {
    const file: SaveFile = { savedAt: new Date().toISOString(), dateLabel: state.dateLabel, state };
    storage(s)?.setItem(SAVE_KEY, JSON.stringify(file));
    return true;
  } catch {
    return false;
  }
}

export function loadGame(s?: StorageLike): SaveFile | null {
  try {
    const raw = storage(s)?.getItem(SAVE_KEY);
    if (!raw) return null;
    const f = JSON.parse(raw) as SaveFile;
    if (!(f && f.state && typeof f.state.chapter === 'number')) return null;
    // a save from before the debt meter: it measures against the designed inherited share (core/fiscal.ts)
    if (f.state.nation && f.state.nation.debt !== undefined && f.state.nation.baseBurden === undefined) f.state.nation.baseBurden = TUNING.resources.debtInterestShare;
    // a save from before health, household income, strength and technology were simulated: all start at rest
    for (const r of Object.values(f.state.regions ?? {})) {
      r.health ??= TUNING.region.colInputStart;
      r.household ??= TUNING.region.colInputStart;
    }
    if (f.state.nation) {
      f.state.nation.militaryProwess ??= 40;
      f.state.nation.baseProwess ??= f.state.nation.militaryProwess;
      f.state.nation.technology ??= 0;
    }
    return f;
  } catch {
    return null;
  }
}

export function deleteSave(s?: StorageLike): void {
  try {
    storage(s)?.removeItem(SAVE_KEY);
  } catch {
    /* ignore */
  }
}

export function loadSettings(s?: StorageLike): Settings {
  try {
    const raw = storage(s)?.getItem(SETTINGS_KEY);
    return raw ? { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<Settings>) } : { ...DEFAULT_SETTINGS };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(v: Settings, s?: StorageLike): void {
  try {
    storage(s)?.setItem(SETTINGS_KEY, JSON.stringify(v));
  } catch {
    /* ignore */
  }
}
