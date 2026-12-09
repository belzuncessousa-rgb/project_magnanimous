export const LARA_OUTFITS = [
  ['official-dark', 'Formal state suit'],
  ['business-slate', 'Businesswoman'],
  ['professor-tweed', 'Professor'],
  ['kunasai-patriotic', 'Patriotic'],
  ['party-sapphire', 'Formal party dress'],
  ['revolutionary-red', 'Revolutionary'],
] as const;
export const LARA_HAIR = [
  ['shoulder-waves', 'Natural waves'],
  ['low-bun', 'Low bun'],
  ['layered-bob', 'Layered bob'],
  ['half-up-waves', 'Half-up waves'],
  ['pixie', 'Pixie cut'], ['curls', 'Short curls'],
  ['high-bun', 'High bun'], ['silver', 'Silver streaks'],
] as const;
export const LARA_DEMEANOR = [
  ['neutral', 'Neutral'],
  ['compassionate', 'Compassionate'],
  ['severe', 'Severe'],
  ['austere', 'Austere'],
  ['skeptical', 'Skeptical'],
  ['intellectual', 'Intellectual'],
  ['concentrated', 'Concentrated'],
  ['smiling', 'Smiling'],
] as const;

export const LARA_ACCESSORIES = [
  ['none', 'None'], ['tortoiseshell', 'Tortoiseshell glasses'], ['gold-rim', 'Gold spectacles'],
  ['book', 'Book'], ['cigarette', 'Cigarette'],
] as const;

export interface LaraLook { outfit: string; hair: string; demeanor: string; accessory: string }
export const DEFAULT_LARA_LOOK: Readonly<LaraLook> = { outfit: 'official-dark', hair: 'shoulder-waves', demeanor: 'neutral', accessory: 'none' };

export const lookOptions = { outfit: LARA_OUTFITS, hair: LARA_HAIR, demeanor: LARA_DEMEANOR, accessory: LARA_ACCESSORIES };

/** Older settings and invalid values fall back independently for each selector. */
export function normalizeLaraLook(value: unknown): LaraLook {
  const saved = typeof value === 'object' && value !== null ? value as Partial<LaraLook> : {};
  const read = (field: keyof LaraLook) =>
    lookOptions[field].find(([id]) => id === saved[field])?.[0] ?? DEFAULT_LARA_LOOK[field];
  return { outfit: read('outfit'), hair: read('hair'), demeanor: read('demeanor'), accessory: read('accessory') };
}

export function labelOf(field: keyof LaraLook, id: string): string {
  return lookOptions[field].find(([x]) => x === id)?.[1] ?? id;
}
