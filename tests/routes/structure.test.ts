import { describe, expect, it } from 'vitest';
import { content } from './harness';

interface Beat { id: string; steps: { type: string; target?: { kind: string; beat?: string }; choices?: { goto?: { kind: string; beat?: string } }[] }[] }
const scenes = (content as unknown as { scenes: { id: string; beats: Beat[] }[] }).scenes;

/** Runner rules: a beat with no choices and no → ends the scene; a beat with choices continues into the next beat. */
function unreachable(beats: Beat[]): string[] {
  const reach = new Set<string>(beats[0] ? [beats[0].id] : []);
  for (let grew = true; grew;) {
    grew = false;
    const add = (id?: string) => { if (id && !reach.has(id)) { reach.add(id); grew = true; } };
    beats.forEach((beat, i) => {
      if (!reach.has(beat.id)) return;
      let choices = false;
      for (const step of beat.steps) {
        if (step.target?.kind === 'beat') add(step.target.beat);
        if (step.type === 'choices') {
          choices = true;
          for (const choice of step.choices ?? []) if (choice.goto?.kind === 'beat') add(choice.goto.beat);
        }
      }
      if (choices) add(beats[i + 1]?.id);
    });
  }
  return beats.filter(beat => !reach.has(beat.id)).map(beat => beat.id);
}

/** prose blocks (narration, speech, choice replies) anywhere in a scene */
function proseTexts(node: unknown, out: string[] = []): string[] {
  if (!node || typeof node !== 'object') return out;
  const prose = node as { role?: unknown; text?: unknown };
  if (typeof prose.role === 'string' && typeof prose.text === 'string') out.push(prose.text);
  for (const value of Object.values(node)) proseTexts(value, out);
  return out;
}

describe('Scene text', () => {
  // Known finding: choice replies written as `   ? > **Speaker:** …` (an encoding loss of `↳`) parse as narration that
  // shows the literal "? > **Speaker:**". Drop `.fails` once those markers are `↳` again.
  it.fails('no player-facing line starts with a stray "?" reply marker', () => {
    const found = scenes.flatMap(scene => proseTexts(scene.beats).filter(text => /^\?\s/.test(text)).map(text => `${scene.id}: ${text.slice(0, 60)}`));
    expect(found).toEqual([]);
  });
});

describe('Scene structure (runner rules)', () => {
  it('every beat of every runtime scene can be reached', () => {
    const found = scenes.flatMap(scene => unreachable(scene.beats).map(beat => `${scene.id}#${beat}`));
    expect(found).toEqual([]);
  });
});
