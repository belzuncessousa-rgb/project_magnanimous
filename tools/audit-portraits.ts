// Run from the repository root with npx vite-node tools/audit-portraits.ts.
import { existsSync } from 'node:fs';
import { loadContent } from '../src/content/loader';
import { resolveActor } from '../src/core/ids';
import { createState } from '../src/core/world';
import { dialoguePortraitPose, resolveDialogueStage, stagePortraitSources } from '../src/ui/dialogue-stage';
import { avatarPortraitStems, portraitMaster, portraitWeb } from '../src/ui/portraits';

const content = loadContent();
const state = createState(content.world);
const player = 'lara';
const hasPortrait = (stem: string) => [portraitWeb(stem), portraitMaster(stem)].some(path => existsSync(`public/${path}`));
const staged = new Map<string, Set<string>>();
const speeches = new Map<string, Set<string>>();
const unresolved = new Map<string, Set<string>>();
const codex = new Set([player]);
const add = (map: Map<string, Set<string>>, key: string, value: string) => {
  if (!map.has(key)) map.set(key, new Set());
  map.get(key)!.add(value);
};

for (const scene of content.scenes) {
  for (const id of scene.meta.portraits) codex.add(id);
  for (const beat of scene.beats) {
    const stage = resolveDialogueStage(scene.meta, player, beat.id);
    for (const [slot, label] of stage.cast.entries()) {
      const id = resolveActor(state, label);
      const portrait = id ? state.actors[id]!.portrait ?? id : label;
      const pose = dialoguePortraitPose(scene.id, beat.id, id, stage.pose);
      const source = stagePortraitSources(portrait, pose, slot === 1).find(({ stem }) => hasPortrait(stem));
      if (source?.pose !== pose) add(staged, `${portrait} (${pose} → ${source?.pose ?? (source ? 'legacy' : 'initials')})`, scene.id);
    }
    for (const step of beat.steps) {
      const blocks = step.type === 'prose' ? [step.prose] : step.type === 'choices' ? step.choices.flatMap(choice => choice.after) : [];
      for (const { role, speaker } of blocks) {
        if (role !== 'speech' || !speaker) continue;
        const id = resolveActor(state, speaker);
        if (id) add(speeches, id, scene.id);
        else add(unresolved, speaker, scene.id);
      }
    }
  }
}

const print = (heading: string, values: Map<string, Set<string>>) => {
  console.log(`\n${heading} (${values.size})`);
  for (const [name, scenes] of [...values].sort((a, b) => b[1].size - a[1].size || a[0].localeCompare(b[0]))) {
    console.log(`${name} [${scenes.size}] ${[...scenes].join(', ')}`);
  }
};

const missing = new Map<string, Set<string>>();
const outsideCodex = new Map<string, Set<string>>();
for (const [id, scenes] of speeches) {
  if (id === player) continue;
  const actor = state.actors[id]!;
  const label = `${actor.name} (${id})`;
  if (!avatarPortraitStems(actor.portrait ?? id).some(hasPortrait)) missing.set(label, scenes);
  if (actor.kind === 'character' && !codex.has(id)) outsideCodex.set(label, scenes);
}

const codexTotal = new Set([...codex, ...[...speeches.keys()].filter(id => state.actors[id]?.kind === 'character')]).size;
console.log(`${content.scenes.length} scenes, ${speeches.size} registered speakers, ${codexTotal} potential Codex entries across all routes`);
print('Stage poses using fallbacks', staged);
print('Registered speakers without portraits', missing);
print('Registered speakers discovered through dialogue only', outsideCodex);
print('Unregistered speaker labels', unresolved);
