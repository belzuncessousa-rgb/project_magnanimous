// Portrait sources: the lightweight WebP derivative first (public/portraits/web/, made by
// tools/make-portrait-webp.py), then the PNG master, then any further fallbacks; the image is removed if none loads.

/** URL of the web derivative for a portrait file stem such as `livia-seated`. */
export const portraitWeb = (stem: string) => `portraits/web/${stem}.webp`;
/** URL of the PNG master for a portrait file stem. */
export const portraitMaster = (stem: string) => `portraits/${stem}.png`;

export const avatarPortraitStems = (id: string) => [`${id}-standing`, `${id}-seated`, id];

/**
 * Load the first source that works for `stems` (in order), preferring each stem's WebP over its PNG.
 * `onLoad` receives the index of the stem that loaded.
 */
export function loadPortrait(img: HTMLImageElement, stems: string[], onLoad?: (stemIndex: number) => void) {
  const sources = stems.flatMap((stem, i) => stem.startsWith('lara/combinations/')
    ? [[portraitMaster(stem), i] as const]
    : [[portraitWeb(stem), i] as const, [portraitMaster(stem), i] as const]);
  if (!sources.length) {
    img.remove();
    return;
  }
  let at = 0;
  img.addEventListener('error', () => {
    at++;
    if (at < sources.length) img.src = sources[at]![0];
    else img.remove();
  });
  img.addEventListener('load', () => onLoad?.(sources[at]![1]));
  img.src = sources[0]![0];
}
