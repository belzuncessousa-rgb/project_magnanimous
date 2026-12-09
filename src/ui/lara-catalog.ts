import { lookOptions, type LaraLook } from './lara';

export function lookId({ outfit, hair, demeanor, accessory }: LaraLook): string {
  return [outfit, hair, demeanor, accessory].join('/');
}

export function browseLaraLook(look: LaraLook, field: keyof LaraLook, direction: 1 | -1): LaraLook {
  const values = lookOptions[field];
  const at = values.findIndex(([id]) => id === look[field]);
  const [value] = values[(at + direction + values.length) % values.length]!;
  return { ...look, [field]: value };
}
