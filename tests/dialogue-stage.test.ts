import { describe, it, expect } from 'vitest';
import { dialoguePortraitPose, resolveDialogueStage, stagePortraitSources } from '../src/ui/dialogue-stage';

describe('dialogue staging', () => {
  it('reserves cabinet seats and leaves overflow to the transcript', () => {
    const s = resolveDialogueStage({ id: 'p1-blue-room', background: 'blue-room', portraits: ['livia','mertens','fontes','lara'] }, 'lara');
    expect(s.cast).toEqual(['livia','mertens']);
    expect(s.pose).toBe('seated');
  });
  it('keeps the family call offstage', () => {
    expect(resolveDialogueStage({ id: 'p1-first-night', background: 'residence-night', portraits: ['amanda','celia'] }, 'lara').cast).toEqual(['amanda']);
  });
  it('preserves the map for tutorial and chooses standing for outdoor visits', () => {
    expect(resolveDialogueStage({ id: 'p1-tutorial', background: 'president-office', portraits: ['amanda'] }, 'lara').showEnvironment).toBe(false);
    expect(resolveDialogueStage({ id: 'jaguars', background: 'palace-courtyard', portraits: ['voss'] }, 'lara').pose).toBe('standing');
  });
  it('rejects unsafe background names and removes duplicate participants', () => {
    const s = resolveDialogueStage({ id: 'test', background: '../x', portraits: ['lara','voss','voss'] }, 'lara');
    expect(s.background).toBe('');
    expect(s.cast).toEqual(['voss']);
    expect(s.showEnvironment).toBe(false);
  });
  it('stages the residence by beat while keeping phone callers offstage', () => {
    const scene = { id: 'p1-first-night', background: 'residence-night', portraits: ['amanda', 'celia'] };
    expect(resolveDialogueStage(scene, 'lara', 'arrival')).toMatchObject({ background: 'residence-upstairs', cast: [] });
    expect(resolveDialogueStage(scene, 'lara', 'sitting-room')).toMatchObject({ background: 'residence-night', cast: ['amanda'] });
    expect(resolveDialogueStage(scene, 'lara', 'telephone')).toMatchObject({ background: 'residence-night', cast: [] });
    expect(resolveDialogueStage(scene, 'lara', 'late-evening')).toMatchObject({ background: 'residence-study', cast: [] });
    expect(resolveDialogueStage(scene, 'lara', 'phone').cast).toEqual(['amanda']);
  });
  it('supports a standing guest in a seated room without changing other slots', () => {
    expect(dialoguePortraitPose('p1-great-project', 'opening', 'livia', 'seated')).toBe('standing');
    expect(dialoguePortraitPose('p1-great-project', 'opening', 'fontes', 'seated')).toBe('seated');
    expect(dialoguePortraitPose('p1-great-project', 'counsel', 'livia', 'seated')).toBe('seated');
  });

  it('uses the other full portrait pose before the legacy crop', () => {
    expect(stagePortraitSources('muul', 'seated', true)).toEqual([
      { stem: 'muul-seated', pose: 'seated' },
      { stem: 'muul-standing', pose: 'standing' },
      { stem: 'muul' },
    ]);
  });

});
