import { LARA_DEMEANOR, LARA_HAIR, LARA_OUTFITS, normalizeLaraLook, type LaraLook } from './lara';

const options = { outfit: LARA_OUTFITS, hair: LARA_HAIR, demeanor: LARA_DEMEANOR };
export const releasedLaraLooks: readonly LaraLook[] = LARA_OUTFITS.flatMap(([outfit]) =>
  LARA_HAIR.flatMap(([hair]) => LARA_DEMEANOR.map(([demeanor]) => ({ outfit, hair, demeanor }))));

export function laraCombinationStem(look: LaraLook): string {
  return ['lara/combinations', look.outfit, look.hair, look.demeanor].join('/');
}

export function browseLaraLook(look: LaraLook, field: keyof LaraLook, direction: 1 | -1): LaraLook {
  const values = options[field];
  const at = values.findIndex(([id]) => id === look[field]);
  const [value] = values[(at + direction + values.length) % values.length]!;
  return { ...look, [field]: value };
}

/** A missing asset falls back to the original master, never a different combination. */
export function laraPortraitStems(look: LaraLook): string[] {
  return [laraCombinationStem(normalizeLaraLook(look)), 'lara-standing', 'lara-seated', 'lara'];
}
