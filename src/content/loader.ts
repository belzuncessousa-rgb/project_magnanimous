// Content discovery (Vite). Everything under /content is bundled at build time.
// Real files win over /content/_demo per category (see buildContent).
import { buildContent, type ContentBundle, type RawFile } from './schema';

const md = import.meta.glob('/content/**/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const json = import.meta.glob('/content/**/*.json', { import: 'default', eager: true }) as Record<string, unknown>;

export function rawContentFiles(): RawFile[] {
  return [
    ...Object.entries(md).map(([path, data]) => ({ path, data })),
    ...Object.entries(json).map(([path, data]) => ({ path, data })),
  ];
}

let cached: ContentBundle | undefined;
export function loadContent(): ContentBundle {
  cached ??= withFrozenLabels(buildContent(rawContentFiles()));
  return cached;
}

/**
 * TESTS ONLY. Route tests pick options by matching the wording of their labels. So that the prose can be rewritten
 * without moving a measured route, the test setup (tests/setup-labels.ts) hands the loader the labels as they stood
 * when they were frozen (tests/fixtures/labels.json), keyed "<scene>/<beat>/<list>" where <list> counts the choice
 * lists of a beat from 0. A list whose number of options still matches gets its frozen labels back, in order; a list
 * that gained or lost an option keeps its live labels (tests/labels.test.ts fails until it is frozen again). The game
 * never calls this: on screen the labels are the ones in the scene files.
 */
let frozen: Record<string, string[]> | undefined;
export function freezeLabels(labels: Record<string, string[]> | undefined): void {
  frozen = labels;
  cached = undefined;
}

/** Every choice list of the bundle, by its key, with the live choices: the one walk both the freeze and the check use. */
export function choiceLists(bundle: ContentBundle): Map<string, { label: string }[]> {
  const lists = new Map<string, { label: string }[]>();
  for (const scene of bundle.scenes) for (const beat of scene.beats) {
    let n = 0;
    for (const step of beat.steps) if (step.type === 'choices') lists.set(`${scene.id}/${beat.id}/${n++}`, step.choices);
  }
  return lists;
}

function withFrozenLabels(bundle: ContentBundle): ContentBundle {
  if (!frozen) return bundle;
  for (const [key, choices] of choiceLists(bundle)) {
    const labels = frozen[key];
    if (labels && labels.length === choices.length) choices.forEach((choice, i) => { choice.label = labels[i]!; });
  }
  return bundle;
}

/**
 * DEV ONLY: `?corpus=main` loads the chapter-1 integration corpus from tests/fixtures/main instead of /content.
 * Dead-code-eliminated from production builds.
 */
export async function loadDevCorpus(): Promise<ContentBundle | null> {
  if (!import.meta.env.DEV) return null;
  const which = new URLSearchParams(location.search).get('corpus');
  // ?corpus=demo: only content/_demo (exercises budget, votes, readables, highlights)
  if (which === 'demo') return buildContent(rawContentFiles().filter((f) => f.path.includes('/content/_demo/')));
  if (which !== 'main') return null;
  const mdL = import.meta.glob('/tests/fixtures/main/content/**/*.md', { query: '?raw', import: 'default' });
  const jsL = import.meta.glob('/tests/fixtures/main/content/**/*.json', { import: 'default' });
  const files: RawFile[] = [];
  for (const [p, f] of [...Object.entries(mdL), ...Object.entries(jsL)]) {
    files.push({ path: p.replace('/tests/fixtures/main', ''), data: await f() });
  }
  return buildContent(files);
}
