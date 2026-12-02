// The frozen choice labels (tests/fixtures/labels.json): what the route tests match their patterns against.
// A label may be reworded freely in a scene file; nothing here or in any route test moves. When a choice list gains or
// loses an option, or a scene or beat is renamed, this test fails and the list must be frozen again:
//   FREEZE_LABELS=1 npx vitest run tests/labels.test.ts
// which keeps every list whose size did not change, takes the live labels for the others and drops lists that no
// longer exist. After freezing, check the tests that pick from the changed lists.
import { describe, expect, it } from 'vitest';
import { readFileSync, writeFileSync } from 'node:fs';
import { choiceLists, freezeLabels, loadContent } from '../src/content/loader';

const FILE = 'tests/fixtures/labels.json';
const stored = JSON.parse(readFileSync(FILE, 'utf8')) as Record<string, string[]>;

describe('Frozen choice labels', () => {
  it.runIf(process.env.FREEZE_LABELS)('freezes the lists that changed', () => {
    freezeLabels(undefined);
    const next: Record<string, string[]> = {};
    for (const [key, choices] of choiceLists(loadContent())) next[key] = stored[key]?.length === choices.length ? stored[key]! : choices.map(c => c.label);
    writeFileSync(FILE, JSON.stringify(Object.fromEntries(Object.entries(next).sort(([a], [b]) => a.localeCompare(b))), null, 1) + String.fromCharCode(10));
  });

  it.skipIf(process.env.FREEZE_LABELS)('every choice list of the content is frozen at its present size', () => {
    freezeLabels(undefined);
    const live = choiceLists(loadContent());
    const changed = [...live].filter(([key, choices]) => stored[key]?.length !== choices.length).map(([key]) => key);
    const gone = Object.keys(stored).filter(key => !live.has(key));
    freezeLabels(stored);
    expect({ changed, gone }, 'run FREEZE_LABELS=1 npx vitest run tests/labels.test.ts, then check the tests that pick from these lists').toEqual({ changed: [], gone: [] });
  });

  it.skipIf(process.env.FREEZE_LABELS)('a reworded label still reads as frozen to the tests', () => {
    const [key, labels] = Object.entries(stored)[0]!;
    freezeLabels({ ...stored, [key]: labels.map(label => 'FROZEN ' + label) });
    expect(choiceLists(loadContent()).get(key)!.map(c => c.label)).toEqual(labels.map(label => 'FROZEN ' + label));
    freezeLabels(stored);
  });
});
