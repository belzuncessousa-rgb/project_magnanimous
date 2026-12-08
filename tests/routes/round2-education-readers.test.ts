// Review round 2: the readers given to dead project flags, and the education and technology items
// (docs/story/arcs/_REVIEW-ROUND-2.md: B21 to B28, B42, B44 to B46, T9, T18, T20, N3).
import { describe, expect, it } from 'vitest';
import { gameAt, play, type Played } from './round2-labour-projects.test';

const said = (played: Played, pattern: RegExp) => played.lines.some(line => pattern.test(line));
const stop = (flags: Record<string, string | number | boolean>) => gameAt(8, 2, { campaign_active: true, ...flags });

it('the campaign teacher remembers the exercise book only after teaching the class Lara visited', () => {
  for (const fundedAtVisit of [true, false]) {
    const visit = gameAt(5, 2, { 'initiative.basic_education': fundedAtVisit });
    play(visit, 'institution-school-term');
    expect(Boolean(visit.state.flags.school_visit_teacher)).toBe(fundedAtVisit);
    const campaign = stop({ ...visit.state.flags, campaign_active: true, 'initiative.basic_education': true });
    expect(said(play(campaign, 'term-campaign-mognagna'), /old exercise book/)).toBe(fundedAtVisit);
  }
});

describe('Great Project readers (B42, B44, B45, B46) and the lean state (T20)', () => {
  it('B44: after a forced consent the councils close the road, the police cross them, and Tuyú says it at the stop', () => {
    const forced = gameAt(4, 1, { great_project: 1, project1_awarded: 1, ibira_consent_breach: true });
    forced.state.resources.FC = 20;
    const approval = forced.state.regions.ibira!.approval;
    const played = play(forced, 'p3-project-incident', [/federal police on the road/i]);
    expect(said(played, /chain across the survey track/i)).toBe(true);
    expect(forced.state.regions.ibira!.approval).toBeLessThan(approval);
    const consented = gameAt(4, 1, { great_project: 1, project1_awarded: 1 });
    consented.state.resources.FC = 20;
    const before = consented.state.regions.ibira!.approval;
    expect(said(play(consented, 'p3-project-incident', [/federal police on the road/i]), /chain across/i)).toBe(false);
    expect(consented.state.regions.ibira!.approval).toBe(before);
    expect(play(stop({ ibira_consent_breach: true }), 'term-campaign-ibira').speakers).toContain('Iracema Tuyú');
    expect(play(stop({}), 'term-campaign-ibira').speakers).not.toContain('Iracema Tuyú');
  });

  it('B45: whoever holds the cisterns\' keys speaks at the Mognagna stop', () => {
    expect(play(stop({ water_keys: 'municipal' }), 'term-campaign-mognagna').speakers).toContain('Well-keeper');
    expect(play(stop({ water_keys: 'estates' }), 'term-campaign-mognagna').speakers).toContain("Estate's agent");
    expect(play(stop({}), 'term-campaign-mognagna').speakers).not.toContain('Well-keeper');
  });

  it('B42, B46: the hub\'s ore share and supplier are on the floor at the first intake; the delay is named at the delivery', () => {
    const hub = gameAt(7, 1, { 'project.2': 'operating', hub_ore_share: 'reserved', hub_supplier: 'tarev' });
    const played = play(hub, 'term-hub-intake');
    expect(said(played, /ore you reserved is in the store room/i)).toBe(true);
    expect(said(played, /broker in Tarev/i)).toBe(true);
    const sold = gameAt(7, 1, { 'project.2': 'operating', hub_ore_share: 'export' });
    expect(said(play(sold, 'term-hub-intake'), /bought them back/i)).toBe(true);
    const late = gameAt(7, 3, { great_project2: 5, project2_awarded: 5, project_delayed_r2: true, project4_awarded: 6 });
    const delivery = play(late, 'term-delivery-late');
    expect(said(delivery, /lost weeks to the stop you ordered/i)).toBe(true);
    expect(said(delivery, /extra order is paid for and half built/i)).toBe(true);
  });

  it('T20: Dara names the hours the lean state cut', () => {
    const lean = gameAt(7, 2, { first_budget_signed: true, lean_state: true });
    expect(said(play(lean, 'term-late-services'), /Mognagna and Ibira open three days a week/i)).toBe(true);
    const full = gameAt(7, 2, { first_budget_signed: true, lean_state: false });
    expect(said(play(full, 'term-late-services'), /three days a week/i)).toBe(false);
  });
});

describe('Education and technology (B21 to B27, T9, T18, N3)', () => {
  it('B21, T9: the school term plays on every route; its cut face writes Kaval\'s letter and offers the promise', () => {
    // a government that funded no Education programme and cut nothing gets the ordinary face and no letter
    // (revision, December 2026: the letter answers a cut, not an inherited total)
    const quiet = gameAt(5, 2, {});
    expect(quiet.availableScenes().some(s => s.id === 'institution-school-term')).toBe(true);
    expect(play(quiet, 'institution-school-term').beats).toEqual(['opening']);
    expect(quiet.state.flags.kaval_letter).toBeUndefined();
    const none = gameAt(5, 2, { 'budget.education': 'cut' });
    const promised = play(none, 'institution-school-term', [/restore a minimum/i]);
    expect(promised.beats).toEqual(['cut']);
    expect(none.state.flags.kaval_letter).toBe('held');
    expect(none.state.flags.education_restore_promise).toBe(true);
    const kept = gameAt(5, 2, { 'budget.education': 'cut', 'initiative.basic_education': true });
    play(kept, 'institution-school-term', [/keep the budget as it is/i]);
    expect(kept.state.flags.kaval_letter).toBe('held');
    expect(kept.state.flags.education_restore_promise).toBeUndefined();
    // a funded ministry keeps the approved face and brings no letter
    const funded = gameAt(5, 2, { 'initiative.higher_ed': true, 'budget.education': 'regular', grad_student: 'asked_stay' });
    const face = play(funded, 'institution-school-term');
    expect(face.beats).toEqual(['opening']);
    expect(funded.state.flags.kaval_letter).toBeUndefined();
    // B22: the student of 1.3
    expect(said(face, /physics student you asked to stay has a supervisor/i)).toBe(true);
  });

  it('B21: the letter is sent at 7.2 unless the promise was made and kept', () => {
    const broken = gameAt(7, 2, { first_budget_signed: true, kaval_letter: 'held', education_restore_promise: true, 'budget.education': 'low' });
    expect(play(broken, 'term-late-services').beats).toContain('letter');
    expect(broken.state.flags.kaval_resigned).toBe(true);
    const restored = gameAt(7, 2, { first_budget_signed: true, kaval_letter: 'held', education_restore_promise: true, 'budget.education': 'regular' });
    expect(play(restored, 'term-late-services').beats).not.toContain('letter');
    expect(restored.state.flags.kaval_resigned).toBeUndefined();
  });

  it('B26: the history syllabus is put to Kaval after a voluntary hour, and after an answer given before the deal', () => {
    const both = gameAt(7, 2, { first_budget_signed: true, faith_concession: 'curriculum', nf_pact: 'curriculum' });
    const played = play(both, 'term-late-services', [/a voluntary hour/i, /withdraw the syllabus/i]);
    expect(played.beats).toEqual(expect.arrayContaining(['curriculum', 'syllabus']));
    expect(both.state.flags.curriculum_answer).toBe('voluntary');
    expect(both.state.flags.syllabus_answer).toBe('withdrawn');
    expect(both.state.flags.nf_pact).toBe(false);
    expect(both.state.flags.kaval_resigned).toBeUndefined();
    const later = gameAt(7, 2, { first_budget_signed: true, faith_concession: 'curriculum', curriculum_answer: 'voluntary', nf_pact: 'curriculum' });
    const kept = play(later, 'term-late-services', [/the syllabus stays as agreed/i]);
    expect(kept.beats).toContain('syllabus');
    expect(kept.beats).not.toContain('curriculum');
    expect(later.state.flags.kaval_resigned).toBe(true);
    // withdrawn in the curriculum section, the deal is gone and nothing is asked twice
    const withdrawn = gameAt(7, 2, { first_budget_signed: true, nf_pact: 'curriculum' });
    expect(play(withdrawn, 'term-late-services', [/i withdraw it/i]).beats).not.toContain('syllabus');
  });

  it('N3, T18, B23: the offer to Strawberry never comes from Veldmoor, and Works answers the investigation', () => {
    const drain = (flags: Record<string, string | number | boolean>) => gameAt(6, 3, { crisis_brain_drain: true, ...flags });
    const moreya = play(drain({ strawberry_trade_review: true }), 'diplomacy-strawberry-terms');
    expect(said(moreya, /A Moreyan firm/)).toBe(true);
    expect(said(moreya, /the inquiry you ordered into the dumping claim/)).toBe(true);
    expect(moreya.lines.join(' ')).not.toMatch(/Veldmoor/);
    const brand = play(drain({ strawberry_open: true }), 'diplomacy-strawberry-terms', [/match it/i]);
    expect(said(brand, /Arennian firm selling phones here for less than it costs me to make them/)).toBe(true);
    expect(brand.lines.join(' ')).not.toMatch(/Veldmoor/);
  });

  it('B24: the voluntary hour is read at the Mognagna stop and at the endorsement', () => {
    expect(said(play(stop({ curriculum_answer: 'voluntary' }), 'term-campaign-mognagna'), /family hour is at four/i)).toBe(true);
    const room = stop({ curriculum_answer: 'voluntary', 'coalition_offer.fff': 'accepted' });
    expect(said(play(room, 'party-fff-endorsement'), /half a promise kept/i)).toBe(true);
    const plain = stop({ 'coalition_offer.fff': 'accepted' });
    expect(said(play(plain, 'party-fff-endorsement'), /half a promise/i)).toBe(false);
  });

  it('B22, B24, B27, B28: the epilogue has the school line beside a hub, the student, the hour, the academy and the pilot', () => {
    const game = gameAt(8, 3, { term_ending: 'reelected', election_winner: 'lara', 'initiative.basic_education': true, hub_intake: 'full', grad_student: 'come_back',
      curriculum_answer: 'voluntary', veldmoor_terms: 'academy', market_access_reply: 'close', water_keys: 'estates', candidate: 'cp', 'project.4': 'operating' });
    const text = play(game, 'term-epilogue').lines.join('\n');
    expect(text).toMatch(/teachers in classrooms that had none/);
    expect(text).toMatch(/hub's first class started/);
    expect(text).toMatch(/told to go and come back is in the hub's first class/);
    expect(text).toMatch(/voluntary hour after class/);
    expect(text).toMatch(/Veldmoor Academy's name on the door/);
    expect(text).toMatch(/handset talks with the Federation were closed/);
    expect(text).toMatch(/keys to the cisterns hang in the estates' houses/);
    expect(text).toMatch(/Confederation printed the Movement's candidate/);
    expect(text).toMatch(/Trains run from Tapira/);
  });
});

describe('Continuity from the school and the Tapira hall', () => {
  it('families can contest a register even without a new education programme', () => {
    const game = gameAt(5, 2, { first_budget_signed: true });
    const visit = play(game, 'institution-school-term', [/check the other registers/i]);
    expect(said(visit, /market day/i)).toBe(true);
    expect(game.state.flags.school_term_followup).toBe('registers');
    expect(game.collectEdition().papers.flatMap(p => p.items.map(i => i.id))).toContain('n52-voice-school-registers');
    const later = gameAt(7, 2, { ...game.state.flags });
    expect(said(play(later, 'term-late-services'), /absent for a fortnight/i)).toBe(true);
    expect(said(play(gameAt(7, 2, { first_budget_signed: true }), 'term-late-services'), /absent for a fortnight/i)).toBe(false);
  });

  it('Kaval returns the staffing sheet only if Lara requested it', () => {
    const requested = gameAt(7, 2, { first_budget_signed: true, school_term_followup: 'staffing' });
    expect(said(play(requested, 'term-late-services'), /cost the empty posts/)).toBe(true);
    expect(said(play(gameAt(7, 2, { first_budget_signed: true }), 'term-late-services'), /cost the empty posts/)).toBe(false);
  });

  it('Kaval remembers a refusal when she hands in her letter', () => {
    const refused = gameAt(7, 2, { first_budget_signed: true, kaval_letter: 'held' });
    const meeting = play(refused, 'term-late-services');
    expect(said(meeting, /told me to keep the budget/)).toBe(true);
    expect(said(meeting, /You said the next allocation/)).toBe(false);
  });

  it('Trembolo remembers a postponed visit on either face of the chairs meeting', () => {
    for (const dispute of [true, false]) {
      const meeting = play(gameAt(5, 3, { planting_wait: true, cp_agriculture_dispute: dispute }), 'party-capital-chairs');
      expect(said(meeting, /cutters in Tapira asked me/)).toBe(true);
      expect(said(meeting, /still asking/)).toBe(false);
    }
  });
});
