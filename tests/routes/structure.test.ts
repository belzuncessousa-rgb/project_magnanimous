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

describe('Scene structure (runner rules)', () => {
  // Known finding: p1-panorama and p2-intelligence-briefing end inside an italic designer-note preamble.
  // Drop `.fails` once their preambles are ⚙️ notes (which the parser drops) or removed.
  it.fails('every beat of every runtime scene can be reached', () => {
    const found = scenes.flatMap(scene => unreachable(scene.beats).map(beat => `${scene.id}#${beat}`));
    expect(found).toEqual([]);
  });
});
