// Walks a route through the RUNNING app (dev server only), clicking the same DOM a player clicks: map markers, the
// dialogue column, the vote, budget and debt screens, the end-turn button and the tablet. It picks options the way
// tests/routes/harness.ts does (the route's label patterns in order, then an exit-like label, then the first option),
// so a walk is the on-screen twin of a harness route. While it plays it records what a player would trip on:
// speakers with no character entry, rooms with no background art, portraits with no file, long choice lists, hubs
// revisited many times, long scenes, crowded turns.
//
// Use, from the browser console of `npm run dev`:
//   const w = await import('/tools/app-walk/walk.js');
//   w.start('quiet')            // or market, state, hard, early; options: { stopAt: '5.2' }
//   w.status()                  // progress; w.report() when done
// Routes are data in /tools/app-walk/routes.json (label patterns as strings), written by tests/routes/app-walk-routes.test.ts.

const sleep = ms => new Promise(r => setTimeout(r, ms));
const EXIT = /finish|enough|leave|return|continue|keep|ready|file this|walk|close/i;
const TIER_LABEL = { cut: 'Reduce', low: 'Maintain', regular: 'Increase', high: 'Expand' };
const POLICY_LABEL = { 1: 'Pay down the principal', 2: 'Borrow more from the Fund', 3: 'Status quo' };

const S = (window.__walk = { running: false, done: false, error: null, log: [], scenes: [], turns: [], issues: {}, at: '' });

function issue(kind, key, detail) {
  (S.issues[kind] ??= {});
  (S.issues[kind][key] ??= []);
  if (detail !== undefined && !S.issues[kind][key].includes(detail) && S.issues[kind][key].length < 12) S.issues[kind][key].push(detail);
}

const visible = el => !!el && !el.hidden && el.getClientRects().length > 0;
const q = (sel, root = document) => root.querySelector(sel);
const qa = (sel, root = document) => [...root.querySelectorAll(sel)];

async function until(test, ms = 15000, what = '') {
  const t0 = performance.now();
  for (;;) {
    const v = test();
    if (v) return v;
    if (performance.now() - t0 > ms) throw new Error(`timeout waiting for ${what} at ${S.at}`);
    await sleep(4);
  }
}

export function status() {
  return { running: S.running, done: S.done, error: S.error, at: S.at, scenes: S.scenes.length, ending: S.ending };
}

export function report() {
  return { ending: S.ending, turns: S.turns, issues: S.issues, scenes: S.scenes, error: S.error, warnings: S.log };
}

export async function start(routeName, options = {}) {
  if (S.running) throw new Error('a walk is already running');
  Object.assign(S, { running: true, done: false, error: null, log: [], scenes: [], turns: [], issues: {}, at: '', ending: undefined, route: routeName });
  run(routeName, options).then(() => { S.done = true; }, e => { S.error = String(e?.stack ?? e); }).finally(() => { S.running = false; });
  return 'started';
}

async function run(routeName, options) {
  const routes = await (await fetch('/tools/app-walk/routes.json')).json();
  const route = routes[routeName];
  if (!route) throw new Error('unknown route ' + routeName);
  const picks = Object.fromEntries(Object.entries(route.picks).map(([k, v]) => [k, v.map(s => new RegExp(s, 'i'))]));
  const politics = await import('/src/game/politics.ts');
  const term = await import('/src/game/term.ts');
  const app = window.__app;
  // back to the title if a game is open, then "New game"
  if (!q('.title-screen')) { app.game = null; app.showTitle(); }
  app.settings.transitions = false;
  app.applySettings();
  qa('.title-screen button').find(b => /new game/i.test(b.textContent)).click();
  q('.begin-term').click();
  await until(() => app.game, 5000, 'new game');
  const game = app.game;
  const content = game.content;
  const matches = (list, id) => list.some(x => x === id);
  const actorNames = () => Object.values(game.state.actors);
  const norm = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
  const knownSpeaker = name => { const n = norm(name); return actorNames().some(a => a.id === n || norm(a.name) === n || (a.aliases ?? []).includes(n) || norm(a.name).split('_').includes(n)); };
  const backgrounds = new Set(), portraits = new Set();
  // the route's patterns were written against the frozen labels (tests/fixtures/labels.json): read each button as the
  // tests read it, so a reworded label does not change what the walk picks
  const frozen = await (await fetch('/tests/fixtures/labels.json')).json();
  const asFrozen = {};
  for (const scene of content.scenes) for (const beat of scene.beats) {
    let n = 0;
    for (const step of beat.steps) if (step.type === 'choices') {
      const labels = frozen[`${scene.id}/${beat.id}/${n++}`];
      if (labels && labels.length === step.choices.length) step.choices.forEach((c, i) => { (asFrozen[scene.id] ??= {})[c.label.replace(/\*/g, '')] = labels[i]; });
    }
  }

  const cutToCeiling = choices => {
    for (const id of ['planning', 'defense', 'intelligence', 'chief_of_staff']) {
      if (politics.budgetCostPerTurn(content.ministries, choices) <= term.ministryCeiling(game.state, content) + 1e-9) return;
      choices[id] = { tier: 'cut' };
    }
  };

  async function handleScreen(sceneId) {
    const o = q('.screen-overlay');
    if (!o) return false;
    const title = q('h2', o)?.textContent ?? '';
    const state = game.state;
    if (o.classList.contains('vote-screen')) {
      const bill = content.bills.find(b => b.title === title);
      const asked = route.deals?.[bill?.id] ?? {};
      let deals = {};
      for (const [party, deal] of Object.entries(asked)) if (politics.whipOptions(bill, party, state).some(d => d.id === deal)) deals[party] = deal; else S.log.push(`${sceneId}: no deal ${deal} for ${party} on ${bill.id}`);
      deals = politics.admittedDeals(bill, deals, state);
      const projection = politics.projectVote(state, bill, {});
      const rows = qa('.vote-row', o);
      if (rows.length !== projection.parties.length) issue('screen', 'vote rows differ from the projection', bill.id);
      for (const [party, deal] of Object.entries(deals)) {
        const name = projection.parties.find(p => p.party === party)?.name;
        const label = politics.whipOptions(bill, party, state).find(d => d.id === deal).label;
        // rows are re-rendered after every click: look the button up fresh
        const row = qa('.vote-row', o).find(r => q('.vote-party strong', r)?.textContent === name);
        const btn = row && qa('button.deal', row).find(b => (b.textContent === label || (deal === 'high' && b.textContent === 'Offer a cabinet position')));
        if (!btn) { issue('screen', 'deal button not on the vote screen', `${bill.id} ${party}:${deal}`); continue; }
        btn.click();
        await sleep(2);
      }
      const call = qa('button', o).find(b => /call (?:the )?vote/i.test(b.textContent));
      if (call.disabled) {
        issue('screen', 'deals unaffordable on screen', bill.id);
        for (const b of qa('button.deal.active', o)) { b.click(); await sleep(2); }
      }
      qa('button', o).find(b => /call (?:the )?vote/i.test(b.textContent)).click();
      const cont = await until(() => qa('button', o).find(b => /^return to chamber$/i.test(b.textContent.trim())), 5000, 'vote result');
      S.lastVote = q('.vote-result', o)?.textContent;
      cont.click();
    } else if (o.classList.contains('debt-screen')) {
      const preset = Number(state.flags.debt_policy);
      const policy = preset === 1 || preset === 2 || preset === 3 ? preset : route.debt?.policy ?? 3;
      const btn = qa('.debt-option', o).find(b => q('strong', b)?.textContent === POLICY_LABEL[policy]);
      if (!btn) issue('screen', 'debt policy not offered', `${sceneId}: ${policy}`); else btn.click();
      await sleep(2);
      const slider = q('input.debt-range', o);
      if (slider) {
        const amount = route.debt?.policy === policy ? route.debt.amount : 0;
        slider.value = String(Math.min(Number(slider.max), amount));
        slider.dispatchEvent(new Event('input', { bubbles: true }));
        if (amount > Number(slider.max)) issue('screen', 'debt amount above the slider', `${sceneId}: ${amount} > ${slider.max}`);
      }
      qa('button', o).find(b => /^confirm$/i.test(b.textContent.trim())).click();
    } else if (o.classList.contains('election-return')) {
      qa('button', o).find(b => /skip counting/i.test(b.textContent))?.click();
      S.lastReturn = qa('.budget-row', o).map(r => r.textContent).join(' | ');
      qa('button', o).find(b => /^close$/i.test(b.textContent.trim())).click();
    } else if (q('#term-budget-title', o)) {
      const draft = /working papers/i.test(title), final = /final allocation/i.test(title);
      if (draft) {
        q('.treasury-tools .folio-sign', o).click();
        await until(() => !o.isConnected, 5000, 'draft to close');
        return true;
      }
      const rewind = () => {
        const previous = q('.verso footer button', o);
        while (!previous.disabled) previous.click();
      };
      rewind();
      {
        const choices = term.inheritedBudget(content);
        if (final) for (const m of content.ministries) { const t = state.flags['budget.' + m.id]; if (typeof t === 'string') choices[m.id] = { tier: t }; }
        else if (state.flags.budget_outcome === 'reduced' && !route.budget?.first) cutToCeiling(choices);
        const plan = !final ? route.budget?.first : sceneId === 'term-midterm-allocation' ? route.budget?.mid : route.budget?.final;
        for (const [m, tier] of Object.entries(plan ?? {})) choices[m] = { tier };
        for (let page = 0; page < content.ministries.length; page++) {
          const m = content.ministries[page];
          const want = TIER_LABEL[choices[m.id].tier];
          const btn = qa('.folio-choices button', o).find(b => b.firstChild?.textContent === want);
          if (!btn) issue('screen', 'tier not offered on the page', `${sceneId} ${m.id}:${choices[m.id].tier}`); else if (btn.getAttribute('aria-pressed') !== 'true') btn.click();
          await sleep(2);
          const next = qa('.recto button', o).find(b => b.textContent === 'Next');
          if (page < content.ministries.length - 1) next.click();
          await sleep(2);
        }
      }
      const sign = q('.recto .folio-sign', o);
      if (sign.disabled) {
        issue('screen', 'budget refused on screen', `${sceneId}: ${q('.folio-total', o)?.textContent}`);
        const reserve = qa('.recto button', o).find(b => /keep in reserve/i.test(b.textContent));
        if (reserve) reserve.click();
        else {
          // the first green case cannot be left unsigned: fall back to the inherited totals, as the harness does
          const fallback = term.inheritedBudget(content);
          if (state.flags.budget_outcome === 'reduced') cutToCeiling(fallback);
          rewind();
          for (let page = 0; page < content.ministries.length; page++) {
            const m = content.ministries[page];
            qa('.folio-choices button', o).find(b => b.firstChild?.textContent === TIER_LABEL[fallback[m.id].tier])?.click();
            await sleep(2);
            if (page < content.ministries.length - 1) qa('.recto button', o).find(b => b.textContent === 'Next').click();
            await sleep(2);
          }
          qa('.recto button', o).find(b => /^sign$/i.test(b.textContent.trim())).click();
        }
      } else sign.click();
    } else {
      issue('screen', 'unknown screen', title);
      qa('button', o).at(-1)?.click();
    }
    await until(() => !o.isConnected, 5000, 'screen to close');
    return true;
  }

  async function playScene(id) {
    const vn = q('.vn');
    const marker = q(`.marker[data-scene="${id}"]`);
    let rec = { at: S.at, id, title: game.scene(id)?.meta.title, blocks: 0, choices: 0, maxOptions: 0, hubVisits: 0, picked: [] };
    S.scenes.push(rec);
    if (marker) {
      marker.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      const go = await until(() => q('.kind-invite .invite-go'), 3000, `invitation for ${id}`);
      go.click();
    }
    else {
      // the green case is a button beside "End turn", not a marker
      const folder = qa('.term-folder.budget-folder').find(visible);
      if (folder && /allocation$/.test(id)) folder.click();
      else throw new Error(`no map marker or folder for ${id} at ${S.at}`);
    }
    await until(() => app.busy, 3000, `scene ${id} to open`);
    let prefs = picks[id] ?? [];
    let repeats = new Map();
    let seenLists = new Map();
    let staged = null;
    let counted = 0;
    const played = [id];
    const close = r => {
      if (r.blocks > 60) issue('length', 'scene over 60 blocks on this route', `${r.id} (${r.blocks})`);
      if (r.hubVisits > 6) issue('length', 'the same list shown more than six times', `${r.id} (${r.hubVisits})`);
    };
    for (let step = 0; step < 40000; step++) {
      if (!app.busy || q('.newspaper.overlay .np-return') || q('.title-screen')) break;
      if (app.playing && app.playing !== id) {
        // the meeting goes on with a scene that follows this one: no return to the map
        close(rec);
        id = app.playing;
        played.push(id);
        rec = { at: S.at, id, title: game.scene(id)?.meta.title, blocks: 0, choices: 0, maxOptions: 0, hubVisits: 0, picked: [], after: played[0] };
        S.scenes.push(rec);
        prefs = picks[id] ?? []; repeats = new Map(); seenLists = new Map(); staged = null; counted = 0;
        await sleep(3);
        continue;
      }
      if (await handleScreen(id)) continue;
      if (vn.hidden) { await sleep(3); continue; }
      const room = vn.dataset.room ?? '';
      if (room !== staged) {
        staged = room;
        if (!room) issue('art', 'no background set', id); else backgrounds.add(room + '|' + id);
        if (!q('.vn-room-label')?.textContent && room) issue('art', 'room has no label preset', room);
        for (const fig of qa('.portrait figcaption', vn)) rec.cast = [...new Set([...(rec.cast ?? []), fig.textContent])];
      }
      const blocks = qa('.vn-log .blk', vn);
      for (; counted < blocks.length; counted++) {
        const b = blocks[counted];
        if (b.classList.contains('choice-echo')) continue;
        rec.blocks++;
        if (b.classList.contains('speech') && !b.classList.contains('speech-player')) {
          const name = q('.speaker', b)?.lastChild?.textContent ?? '';
          if (name && !knownSpeaker(name)) issue('speaker', 'no character entry: ' + name, id);
          else if (name) { const a = actorNames().find(x => x.name === name); if (a) portraits.add((a.portrait ?? a.id) + '|' + a.name); if (a?.group === 'placeholder') issue('speaker', 'placeholder person speaks: ' + name, id); }
        }
        const len = b.textContent.length;
        if (len > 700) issue('length', 'block over 700 characters', `${id} (${len})`);
      }
      const options = qa('.vn-choices button.choice', vn);
      if (options.length) {
        const enabled = options.filter(b => !b.disabled);
        rec.maxOptions = Math.max(rec.maxOptions, options.length);
        const key = options.map(b => q('.label', b).textContent).join('¦');
        seenLists.set(key, (seenLists.get(key) ?? 0) + 1);
        rec.hubVisits = Math.max(rec.hubVisits, seenLists.get(key));
        if (options.length >= 7) issue('choices', 'seven or more options at once', `${id} (${options.length})`);
        for (const b of options) {
          const label = q('.label', b).textContent;
          if (label.length > 110) issue('choices', 'label over 110 characters', `${id}: ${label.slice(0, 50)}…`);
          if (/\d+(\.\d+)?\s*(FC|bn|billion)/i.test(label) || /[+\-−]\d/.test(label)) issue('choices', 'number in a label', `${id}: ${label.slice(0, 60)}`);
          if (b.getBoundingClientRect().right > innerWidth + 1) issue('layout', 'choice wider than the window', id);
        }
        if (options.some(b => b.classList.contains('locked'))) issue('choices', 'locked option shown', id);
        if (!enabled.length) throw new Error(`no enabled choice in ${id} at ${S.at}`);
        const text = b => { const shown = q('.label', b).textContent; return asFrozen[id]?.[shown] ?? shown; };
        let chosen;
        for (let i = 0; i < prefs.length && !chosen; i++) {
          chosen = enabled.find(b => prefs[i].test(text(b)));
          if (chosen) prefs.splice(i, 1);
        }
        const fresh = enabled.filter(b => (repeats.get(text(b)) ?? 0) < 2);
        const pool = fresh.length ? fresh : enabled;
        chosen ??= pool.find(b => EXIT.test(text(b))) ?? pool[0];
        repeats.set(text(chosen), (repeats.get(text(chosen)) ?? 0) + 1);
        rec.choices++;
        rec.picked.push(text(chosen).slice(0, 70));
        chosen.click();
        await sleep(1);
        continue;
      }
      const cont = q('.vn-choices button.continue', vn);
      if (cont) { cont.click(); await sleep(1); continue; }
      await sleep(2);
    }
    await until(() => !app.busy || q('.newspaper.overlay .np-return') || q('.title-screen'), 8000, `scene ${id} to close`);
    await sleep(2);
    close(rec);
    return played;
  }

  for (let turn = 0; turn < 30 && !game.state.ended; turn++) {
    S.at = `${game.state.chapter}.${game.state.turn}`;
    if (options.stopAt && S.at === options.stopAt) { S.stopped = S.at; break; }
    const turnRec = { at: S.at, date: game.state.dateLabel, markers: qa('.marker').length, required: qa('.marker.required').length, pins: qa('.map-toast, .toast-pin').length, played: [], left: [] };
    S.turns.push(turnRec);
    for (let i = 0; i < 80 && !game.state.ended; i++) {
      const available = game.availableScenes().filter(scene => !game.isLocked(scene));
      const optional = available.filter(scene => !matches(route.skip, scene.id));
      const rank = id => (route.first.includes(id) ? route.first.indexOf(id) : 999);
      optional.sort((a, b) => rank(a.id) - rank(b.id));
      const next = game.forcedScene()
        ?? available.find(scene => game.isRequired(scene) && rank(scene.id) < 999)
        ?? (optional[0] && rank(optional[0].id) < 999 ? optional[0] : undefined)
        ?? available.find(scene => game.isRequired(scene))
        ?? optional[0];
      if (!next) { turnRec.left = available.map(s => s.id); break; }
      if (q('.title-screen')) break;
      const meeting = await playScene(next.id);
      turnRec.played.push(meeting.join(' + '));
      // a turn's closing scene ends the turn by itself: the edition opens without the button
      await sleep(30);
      const edition = q('.newspaper.overlay .np-return');
      if (edition) { turnRec.news = qa('.np-tabs button').length; turnRec.closedByScene = true; edition.click(); await until(() => !app.busy, 8000, 'the turn to end'); }
      if (`${game.state.chapter}.${game.state.turn}` !== S.at) break;
    }
    if (game.state.ended || q('.title-screen')) break;
    if (`${game.state.chapter}.${game.state.turn}` !== S.at) continue;
    const end = q('.end-turn');
    if (end.disabled || end.getAttribute('aria-disabled') === 'true') throw new Error(`end turn disabled at ${S.at}: ${q('.end-note')?.textContent}`);
    end.click();
    // the tablet with the edition, when there is one
    await sleep(20);
    const tablet = await until(() => q('.newspaper.overlay .np-return') ?? (!app.busy ? 'none' : null), 8000, 'the edition');
    if (tablet !== 'none') {
      turnRec.news = qa('.np-tabs button').length;
      tablet.click();
    }
    await until(() => !app.busy, 8000, 'the turn to end');
    await sleep(5);
  }
  S.ending = { ended: game.state.ended, term_ending: game.state.flags.term_ending, winner: game.state.flags.election_winner, at: S.at, endScreen: q('.title-screen h1')?.textContent };
  // art that the scenes ask for and the build does not have
  for (const entry of backgrounds) {
    const [room, id] = entry.split('|');
    const ok = (await fetch(`backgrounds/${room}.webp`, { method: 'HEAD' })).ok && !(await fetch(`backgrounds/${room}.webp`, { method: 'HEAD' })).headers.get('content-type')?.includes('html');
    if (!ok) issue('art', 'background file missing: ' + room, id);
  }
  for (const entry of portraits) {
    const [portrait, name] = entry.split('|');
    const head = async url => { const r = await fetch(url, { method: 'HEAD' }); return r.ok && !r.headers.get('content-type')?.includes('html'); };
    if (!(await head(`portraits/${portrait}-standing.png`)) && !(await head(`portraits/${portrait}.png`))) issue('art', 'no portrait file', name);
  }
}

/** Every route in turn; the reports are kept under window.__walkAll[name]. */
export async function startAll(names = ['quiet', 'market', 'state', 'hard', 'early']) {
  const all = (window.__walkAll = {});
  (async () => {
    for (const name of names) {
      await start(name);
      while (S.running) await sleep(200);
      all[name] = JSON.parse(JSON.stringify(report()));
      qa('.title-screen button').find(b => /back to title/i.test(b.textContent))?.click();
      await sleep(300);
    }
    all.finished = true;
  })();
  return 'started';
}
