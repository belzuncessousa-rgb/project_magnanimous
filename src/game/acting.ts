// Ministers who can leave, and the one mechanism every later scene uses to say "the acting minister".
//
// A departure is one flag, true when the minister is gone: `voss_resigned`, `salgado_resigned`, `kaval_resigned`,
// `livia_resigned` (kept in step with `acting_chief_of_staff`, the older name), and `dara_resigned` for the one further
// authored departure of the term (`party-coalition-calendar`, 6.2). When a scene starts, the lines of a departed
// minister are spoken by the acting officeholder and the portrait is dropped. Scenes need no branch of their own.
//
// Scope:
// - Voss, Salgado, Kaval and Dara: every scene, automatically, because a minister who has left has no later scene of
//   their own. A scene that shows the former minister in person opts out with `former_ministers: true` in its front matter.
// - Livia: only scenes marked `chief_of_staff: true`, as before. She leaves to lead her party and comes back as herself.
// - Amanda is not a minister and is never replaced here (personal-arc dossier): her successor lives in her own scenes.
import type { Actor, GameState } from '../core/types';
import type { Prose, Scene } from '../scene/types';

interface Office {
  /** the departure flags: any of them true means the office has an acting holder */
  flags: string[];
  /** character id, dropped from the portraits */
  id: string;
  /** speaker names as written in scene files */
  speakers: string[];
  /** who speaks instead */
  acting: string;
  /** front-matter key that opts a scene in; undefined = every scene */
  optIn?: string;
  /** a successor who took the office in this term: when the flag has the value, the lines are spoken under this label
   *  (the display name of a character slot in content/characters.json) */
  successor?: { flag: string; value: string; name: string };
}

export const OFFICES: Office[] = [
  { flags: ['acting_chief_of_staff', 'livia_resigned'], id: 'livia', speakers: ['Livia Harvan', 'Livia'], acting: 'Acting Chief of Staff', optIn: 'chief_of_staff' },
  { flags: ['voss_resigned'], id: 'voss', speakers: ['Aldric Voss', 'Voss'], acting: 'Acting Defense Minister' },
  { flags: ['salgado_resigned'], id: 'salgado', speakers: ['Renata Salgado', 'Salgado'], acting: 'Acting Justice Minister' },
  { flags: ['kaval_resigned'], id: 'kaval', speakers: ['Helena Kaval', 'Kaval'], acting: 'Acting Education Minister' },
  // the OPP's doctor (slot `nominee_opp_health`) takes Health when Lara accepted the name at 6.2
  // (`party-coalition-calendar`, the departure face)
  { flags: ['dara_resigned'], id: 'dara', speakers: ['Owin Dara', 'Dara'], acting: 'Acting Health Minister',
    successor: { flag: 'nominee.opp_health', value: 'accepted', name: 'Dr. Ivo Valim' } },
];

/** The role the player currently knows, including publicly announced departures. */
export function codexRole(person: Actor, state: GameState): string | undefined {
  const flags = state.flags;
  if (person.id === 'livia' && flags.opp_party_leader === 'livia') return 'Leader of Order and Progress';
  if (person.id === 'odel' && flags.opp_party_leader === 'livia') return 'Former leader of Order and Progress';
  if (person.id === 'avros' && (flags.avros_charged || flags.avros_outcome === 3)) return 'Former PM bench leader';
  if (person.id === 'amanda' && (flags.amanda_status === 'resigned' || flags.amanda_status === 'estranged' ||
      (flags.amanda_status === 'moved_on' && state.chapter >= 7))) return 'Former personal secretary';
  const office = OFFICES.find(entry => entry.id === person.id);
  if (person.role && office?.flags.some(flag => flags[flag] === true)) return 'Former ' + person.role;
  return person.role;
}

/** The offices held by an acting minister in this scene, given the state at the moment it starts. */
export function actingOffices(scene: Scene, state: GameState): Office[] {
  if (scene.meta.extra.former_ministers === true) return [];
  return OFFICES.filter(office =>
    office.flags.some(flag => state.flags[flag] === true) && (!office.optIn || scene.meta.extra[office.optIn] === true));
}

/** The scene as it is played today: departed ministers' lines go to the acting officeholders. */
export function withActingMinisters(scene: Scene, state: GameState): Scene {
  const offices = actingOffices(scene, state);
  if (!offices.length) return scene;
  const gone = new Set(offices.map(office => office.id));
  const speech = (prose: Prose): Prose => {
    const office = offices.find(o => prose.speaker !== undefined && o.speakers.includes(prose.speaker));
    if (!office) return prose;
    const named = office.successor && state.flags[office.successor.flag] === office.successor.value;
    return { ...prose, speaker: named ? office.successor!.name : office.acting };
  };
  return {
    ...scene,
    meta: { ...scene.meta, portraits: scene.meta.portraits.filter(id => !gone.has(id)) },
    beats: scene.beats.map(beat => ({ ...beat, steps: beat.steps.map(step => {
      if (step.type === 'prose') return { ...step, prose: speech(step.prose) };
      if (step.type === 'choices') return { ...step, choices: step.choices.map(choice => ({ ...choice, after: choice.after.map(speech) })) };
      return step;
    }) })),
  };
}

/** Keeps the two names of Livia's departure in step (start of every turn and after every scene). */
export function syncDepartures(state: GameState): void {
  const f = state.flags;
  if (f.acting_chief_of_staff === true) f.livia_resigned = true;
  else if (f.livia_resigned === true) f.acting_chief_of_staff = true;
}
