// Runs before every test file: the tests read the choice labels as they were frozen, not as the scene files have
// them today, so a label can be reworded without changing which option a route takes (src/content/loader.ts).
// FREEZE_LABELS=1 turns this off for the one run that rewrites the frozen file (tests/labels.test.ts).
import frozen from './fixtures/labels.json';
import { freezeLabels } from '../src/content/loader';

if (!process.env.FREEZE_LABELS) freezeLabels(frozen as Record<string, string[]>);
