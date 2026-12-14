# Decisions log (source of truth for the build)

Only the **new GDD** in Notion ("📖 GDD — Project Magnanimous") counts. The "📦 GDD Archive — Sessions 1–21" is discarded
(exception: minister NAMES + base concept may be reused, rewritten in the new tone).

## Platform
- Web game: TypeScript + Vite, deployed to GitHub Pages from `main` (Settings → Pages → Source: GitHub Actions).
- Steam later via Electron/Tauri wrapper.
- Game text in English. Story content lives only in this repo (no writing back to Notion).

## Scope v1
- Only Lara Vento (SOC, Movimento Popular, from Ibicuí). VP is fixed: Caio Mertens (OPP coalition price).
- First playable target: chapters 1–3 (~2h) ending in a newspaper summary + "to be continued".
- Arennian Federation lies to the SOUTH (Moreya). Inauguration speech text must say south.

## Map
- Hand sketch: reference/map-sketch.jpg. Clean geometry: tools/map-geometry.mjs → public/map/regions.json.
- Letters: A=Vassel, B(left)=Mondrath, B(right)=Tarev, C=Veldmoor, D=Orvane, E=Arenza, F=Selvara, G=Cabral, H=Torreval.
- Strait (Mondrath/Vassel) on the far west opens into the gulf that bathes Ibicuí and Mognagna. Rivers Arvane & Ibira run north to Tekoku.
- Updated map-art direction (author, 26 Nov): keep the central dry regions plain, retain the northern highlands and the eastern mountain chain outside Kunasai, and extend rainforest south through neighboring land. Use one continuous terrain artwork across the zoomable map; borders remain separate, organic game geometry.
- Arvane's southern land narrows into a Central American-style isthmus that continues to the bottom of the continental art frame. Two low-prominence background nations occupy it: Caurena to the north and Vayuma farther south. Vayuma is more oriented toward the Arennian Federation than toward the rest of Arvane. They are geographical context only for now; do not add playable mechanics or story arcs without later direction.
- The sea texture should fill the full map viewport. Place inspectable tokens for off-map nations in that open water, rather than treating the water as empty margin. The current playable map geometry still stops at its existing boundary; the southern continuation is art/world context until separately integrated.
- Art budget: Creative Claw, ~12 credits/image at 2K (88 left after map v1). Spend on map + map tokens.

## UI (locked in Design Rules)
- Rest state = full-screen map, clickable regions/countries with info popup, event markers, free-actions sidebar, HUD (PT, FC, IPI, EPI, Approval%).
- VN mode = map dimmed, centre text column, portraits left/right. No numeric feedback after choices; compass hidden.
- Visual references: Suzerain + Crusader Kings/EU.

## Newspapers (Suzerain-style)
- 3 papers with political slant + 2 more neutral thematic ones:
  (a) international relations & geopolitics, (b) science/health/environment.
- Mix of reactive headlines (player choices) and world news independent of the player.

## Story structure (first block)
- Chapter 1: debt + great projects focus, with intro to the political scenario and the representation crisis.
- Chapter 2: deeper politics (representation crisis), small economic follow-ups, first international visits.
- Light distribution of education, health, environment, security across chapters.
- Lara needs a personal arc (not yet designed).
- Process: decide each front with the author one by one before writing beyond P1-S1 + 2 scenes.

## Rhythm (topic 1 — closed)
- Irregular, visible dates. Chapter 1 happens within the first month; later turns can span many months.
- Each turn: an IRREGULAR number (3–6ish) of main interactions the player can do in any order (minister briefings, meetings, decisions, visits)
  + an ambient layer of map pop-ups/incidents (crime activity, river levels, etc.) and small news.
- Every sector minister (health, education, environment, security...) gets an overview/briefing scene early:
  what is going on, their plans, the crises brewing (brain drain, environmental, etc.) even if payoff comes later.
- First great project is chosen at the END of chapter 1 (main decision of the chapter, surrounded by other content).

## Debt (topic 2 — closed)
- The whole inherited debt is owed to "the Fund" (IMF analog). Interest ≈ 11% of initial revenue.
- Ch1: Fontes reveals the hole (no decision). Ch2 decision inside the budget: pay principal / borrow more (Fund only) / status quo.
- Ch5 opens many options: Fund again, Zharan, the Federation directly, domestic bonds (cheaper the more nationalist
  the government — rare upside of nationalism), and default/repudiation (gated by how the government was run).
- The inheritance has faces: two previous governments — a PM government (Tercilio Luz) and a CP (center-right) government.
  One left an overpriced great work (superfaturamento) financed by the Fund loan; the other a plain corruption scandal,
  deepening the democratic crisis.

## Great projects (topic 3 — closed)
- Six projects: 1 Rare-earth mining (Ibira) · 2 Tech & university hub (Tekoku/Strawberry) · 3 Sertão irrigation canal (Mognagna)
  · 4 Railway/logistics corridor (Tapira→ports) · 5 Ibira river hydro dam · 6 Housing & sanitation in the peripheries (Ibicuí+).
- Combos kept: 1+2 (national chips/Strawberry), 1+4 (mineral exports), 3+4 (+Zharan trade), 5+1/5+2 (cheap energy),
  5 vs 3 anti-combo (water crisis in Tekoku), 6+security (weakens cartels in peripheries).
- Other side effects come from the index system, not dedicated chains (e.g. mining output needs Ibira stability → you must
  deal with cartels; indigenous/environmental conflict is one event chain). Avoid multiplying event chains.
- Projects NEVER fail. Instead: follow-up events until inauguration (pick contractor, oversight, incidents) that add or save cost
  (any resource: FC, PT, IPI, EPI, approval — not only money) and can involve corruption.
- Chapter 1 offers exactly 3 projects: 1 (rare earths), 4 (railway), 6 (housing & sanitation). Project 2 unlocks only in chapter 4 and only with prior
  tech/knowledge investment. Unchosen chapter-1 options may carry over to chapter 4 (to be decided then).
- The inherited overpriced unfinished work of Tercilio Luz (PM, populist) IS project 6, sanitation: choosing it = finishing
  your own party's tainted work (cheaper, scandal attached). The CP government after him had a plain bribery scandal.

## Politics & representation (topic 4 — closed)
- Resources: PT = the president's personal time/energy, mostly spent in free actions (rallies, visiting a great project to
  reduce trouble, etc.). IPI = legislative/cabinet leverage for Congress deals.
- Unicameral Congress for all votes; the Senate exists only as the subject of the representation reform.
- No simple majority: PM + OPP coalition is short of 50%. Lara is NOT PM's party leader: the PM bench has its own leader
  she must convince, and OPP must be paid too. CV is strongly opposed (a real communist party).
- The representation reform has a recurring face: an influential Ibicuí senator (CP or CA) — to be created.
- Drama: Lara is from Ibicuí; rebalancing helps her state but hurts PM's poor base in Ibira/Mognagna.
- Endings (from Notion 7. Endings): final campaign speech before the 2nd-term election, assembled from sphere fragments
  (Economy 3x3 matrix, Democracy + representation addendum, Corruption, Geopolitics 5 outcomes + Mondrath addendum,
  Social, Security). Term 1 "sets the stage" for term 2 (e.g. a pivot left to run with CV) — not designed yet, not needed now.
- NOTE: the endings geopolitics fragment calls the Federation "Northern Partnership" — must become southern.

## Cabinet (topic 5 — in progress)
- See docs/CABINET-NOTION.md for what Notion already defines. Archive may be used as inspiration.
- Big cabinet on purpose (complex, long game). ~10 ministers.
- Mertens shows up to collect the alliance price; NOT a plotting VP. OPP prefers to play behind the scenes, wants benefits, not the presidency.
- No "fire minister" free action. Cabinet changes come late in the term (re-election preparation) or as specific events with costs.
- PT = "Presidential Time": broad resource (rallies, visits, oversight, meetings...), examples were not exhaustive.
- Geopolitical lines: Zharan / Federation / isolationism / the regional bloc ("Northern Partnership" = Mercosur-but-stronger,
  EU-like bloc of Kunasai + neighbours) / in-between neutral "friend of all". The endings page currently uses
  "Northern Partnership" for the Federation fragment — rename that one; the bloc keeps the name.
- Cabinet answers: Claude creates the missing ministers (archive names as inspiration). Environment is NOT a ministry:
  the theme is spread across existing ministries.
- Great projects final list (reconciled with Notion Planning page): 1 Rare-earth mining (Ibira) · 2 Tech & university hub
  (Tekoku; ch4, gated) · 3 Mognagna Water Program (desalination) · 4 National Railway Integration · 5 Ibira Fluvial Network
  · 6 Housing & sanitation (Luz's unfinished work). Hydro dam and Katanaí port → term 2. Chapter 1 offers 1, 4, 6.
  (Old 5-vs-3 water anti-combo dropped with the dam.)
- Before asking more design questions: read the full mirrored GDD in docs/gdd/ (many answers are already there).

## Facts confirmed by reading the full mirrored GDD (docs/gdd)
- Treasury minister = Alexander (surname TBD by Claude). Achievement "That's an order from your commander - tell Alexander to figure it out".
- Lara is PM party leader; PM congressional (bench) leader = Pelan Avros (Statist faction, corruption scheme). Lara must win the bench.
- OPP holds VP (Mertens) + two of {Chief of Staff, Planning & Development, Justice & Interior}; J&I is Salgado (PM),
  so OPP holds Chief of Staff and Planning & Development.
- Congress seats: PM 24, OPP 20, CP 16, NF 10, CV 5, CA 5, FFF 5 (= 85%; remaining 15% = small parties/independents, to define).
  PM+OPP = 44%. Even PM+OPP+CV = 49% < 50%.
- Cartels P1 hook: at the end of the first meeting with the VP and Chief of Staff, CoS briefs Lara on the cartels (monitor
  quietly / loudly, ignore, soften). Cartels: Red Tree and Blue Piranhas (uneasy truce).
- Jaguars: imperial-era elite presidential guard; a quick event offers defunding them (−1 survival counter).
- Early endings: Impeachment (corruption + press freedom irony), Assassination (survival counter 2). Regular: Reelection /
  Not reelected / Voluntary retirement. Epilogue = campaign speech.
- Region start values (approval for Lara): Tekoku 15, Ibicuí 41, Mognagna 80, Tapira 25, Ibira 70. Many regional arcs are
  written in docs/gdd/03-world/3.1-* (Ibicuí decentralisation/strikes, St. Veldra renaming, Tobacco legacy/Trembolo;
  Mognagna Coronéis, desalination, migration; Tapira drought in P5, transgenics; Ibira infrastructure options, cartels,
  rare minerals gated by education or foreign concessions, ecotourism).
- Resources formulas, rest values, taxation are specified in docs/gdd/05-mechanics-reference.
- CV: backed Lara in the election (PM+CV+OPP electoral coalition) but got no ministry; now votes case by case and charges
  dearly ("critical support").
- Congress seats final: PM 24, OPP 20, CP 17, NF 12, FFF 9, CA 8, CV 6, Independents 4 (=100). PM+OPP+CV = 50% (no majority).

## International (topic 6 — closed)
- Federation: always markedly arrogant, somewhat imperialist toward Kunasai and the rest of the continent.
- Identities: Federation (south, beyond the canal; de-facto owner of the Fund; wants open market, Ibira minerals, Kunasai away
  from Zharan) · Zharan (other continent, east; patient state superpower; infrastructure for minerals/ports) · Arenza (behind
  the eastern belt; proud mid-size democracy, historical RIVAL of Kunasai; partnership of equals → Northern Partnership pillar)
  · Tarev (east border; fragile Zharan satellite; cartels manufacture there) · Veldmoor (peninsula north of Tekoku; small, rich,
  scientific, culturally Veldran; credibility for democratic behaviour) · Mondrath (as written in GDD).
- Context neighbours (Vassel, Orvane, Selvara, Cabral, Torreval): newspaper/map only in v1.
- Chapter 2 first contacts: Federation ambassador (debt, polite threat) · Zharan envoy (investment in the chosen project)
  · Arenza president courtesy visit (tests Lara; bloc seed) · Mondrath cold letter.
- Northern Partnership: any neighbour can be brought in; Arenza is REQUIRED to start it; others need a minimum relationship
  or some manoeuvre (pressure/deal) to force them in. Success is graded (more/less members, depth).
- Claude creates leader names and decides any big foreign event in chapters 1–3.

## Light themes & crises (topic 7)
- Terminology: CoL = Conditions of Living (quality of life), never "cost of living".
- Each theme (health, education, environment, security) gets: early minister briefing, ambient pop-ups/news, ministry budget
  tier in ch2, and small decisions — distributed across ch1–3.
- Military Dictatorship Files: only a SEED in ch1–3 (petition/news), explodes later.
- Cartels: conceding ≠ war. Conceding → cartel DOMINANCE in their regions (fewer visible problems, they control part of the
  vote, but heavy CoL/stability damage etc. — effects to be designed richer). WAR happens if you ANTAGONISE them without
  eliminating them (reducing their Capacity to Act) first. Cartel war is too early for ch3.
- Ch3 crisis candidates: Ibicuí periphery strikes; representation-reform impasse (more than one may trigger).
  Trigger conditions must be rich (multiple indices/flags), not one-liners.
- Ministers: Claude may give own arcs where they fit.
- Crisis model APPROVED: each crisis has a hidden pressure meter computed every turn from several indices/flags (e.g. Ibicuí
  strikes: periphery infra/CoL falling, no decentralisation, Labor Compact unfunded, CV relation, unions mood; mitigated by
  palliatives and approval). Threshold → fires; several can fire together and compound. Player sees only signals
  (pop-ups/news). Ch3 candidates: Ibicuí strikes, representation impasse, Avros scandal (if Salgado's anti-corruption
  dept was funded).
- Cartel DOMINANCE effects APPROVED: less visible violence (stability stops falling), cartels deliver votes in Ibira/peripheries
  (approval floor at election); CoL collapses, stability ceiling locked, part of regional output becomes illicit (no FC),
  rare earths pay them a toll, corruption bar up (scandal/impeachment ammo); Salgado angry (redline), Federation demands
  cooperation (sovereignty), Tarev pleased, Veldmoor cools, Ibira indigenous more exposed.

## Lara's personal arc (topic 8 — closed)
- Theme: what power does to an honest person. Keep paths open for all three directions: harden / corrupt / hold the line.
- "The voice" (italic Thought beats) appears when she compromises; tone shifts with accumulated choices; no UI number.
- Cast: Amanda Troes (college friend → personal secretary, witness/conscience, records everything);
  Marco Prestes (old periphery organizer, arrested 3x, near CV, joins the strikes if they fire);
  Lara's MOTHER (still lives in the Katanaí periphery, refuses to move). The mother may die during term 1 (drama).
- Personal scenes are part of the story and happen regardless (NO PT cost to watch). Decisions INSIDE them can cost/affect
  resources: e.g. promising to visit mum more often → later recurring visits cost PT but improve future interactions;
  she may want to sponsor something with her own money; etc. Personal ↔ political must cross-affect (Claude designs).

## Newspapers (topic 9 — closed)
- Five papers: The St. Veldra Ledger (establishment liberal, CP family) · The Kunasai Clarion (Edgar Monsoon, NF tabloid)
  · The Katanaí Voice (unions/movements, presses Lara from the left) · Arvane Dispatch (neutral geopolitics)
  · The Canopy Review (neutral science/health/environment).
- Irregular editions: not every paper every turn; some months a paper may have more than one edition.
- Mix of reactive headlines (same decision, different slant) + world news. Paper mood toward Lara from Media faction opinion
  and owner party relation. Main channel of indirect feedback (no numbers).
- Occasional free action: give an interview to a paper (costs PT).

## Execution plan
- main: engine + UI vertical slice + organic map (2 views) + P1-S1 (Inauguration, fix "north"→"south") + 2 more P1 scenes.
- then a separate branch for the rest of chapter 1 and outlines for ch2–3; stop for author review before writing far ahead.

## Newspapers (topic 9 — closed)
- Papers: The St. Veldra Ledger (establishment liberal, CP family) · The Kunasai Clarion (Edgar Monsoon, NF tabloid)
  · The Katanaí Voice (unions/movements, left, criticises Lara from the left) · Arvane Dispatch (neutral, geopolitics)
  · The Canopy Review (neutral, science/health/environment).
- Irregular: not every turn has every paper; some months a paper can have more than one edition/story.
- Mix of reactive headlines (same decision framed per slant) and world news. Each paper's mood toward Lara shapes tone.
- Main indirect feedback channel (fits "no numbers" rule).
- Sporadic free action: give an interview/exclusive to a paper (PT cost).

## Status: design round 1 complete (topics 1–9). Next: build engine + map + P1 content.

## Author feedback round 1 (after playing P1-S1/S2)
- Writing rules captured in docs/story/STYLE-GUIDE.md (mandatory): less drama, fewer names early, no dramatic
  antithesis closers, proper character introductions, meetings conducted by CoS/VP with mandatory overview then
  optional informational follow-ups, ministers don't jump ahead, Treasury overview must explain the economy.
- New scene: political panorama briefing by VP Mertens + Chief of Staff (blunt, practical): Congress composition,
  each party's power/what it represents/relation to Lara, how OPP works.
- Tutorial right AFTER the first cabinet meeting (not after the speech): explains the interface, PT/FC/IPI/EPI, before
  any cost is shown. Later: costs shown as hover tooltips.
- Locked options must be hidden until available (no greyed options).
- Always return to the map between scenes; never auto-chain scenes. Between scenes: optional small readables
  (regional reactions to the speech per region/city, congratulation notes from neighbours — not newspaper).
- Tokens must sit where the event happens (named points in regions.json).
- Inauguration speech UI and dialogue UI will be redesigned later; keep for now.
- Scope now: rewrite chapter 1 with this feedback and continue through chapter 3.

## Debt model (author correction)
- The debt is a balance tracked in FC. Each turn a FIXED % of the outstanding balance is paid as interest.
  Paying principal lowers the balance, so the next turn's interest is lower. Borrowing raises the balance.
  Purely arithmetic, minimal flags (only `debt_policy` from the chapter-2 decision). Constants in TUNING.debt;
  starting balance calibrated so the first interest ≈ 11% of revenue. FC tooltip in the HUD shows the balance and
  last turn's interest/principal.

## Interface updates (author, 2026-11-27)
- Integrate Menu and Actions into the green leather edging of the presidential desk as tactile/embossed lettering and controls; avoid floating generic rectangular buttons on the desk.
- Keep the current official paper-ledger format, but make the resource numerals look like Lara's handwritten annotations. The chapter/date and Office of the Presidency letterhead remain formal and readable.
- Remove the small white home-indicator line beneath the resting tablet. Its resting face must exactly match the last app/page left open on the device, and keep doing so when apps change.
- Give News, Social, Codex and Reports individually considered in-app layouts. Social should read as a familiar vertically scrolling short-post feed, with inline photos only where authored content/art exists; do not invent accounts, reactions, engagement counts or story mechanics.
- Remove the top-of-map ARVANE label. The interactive map must read as a purpose-built screen seated in the table's glass opening, not a separate rectangular map image laid over leather; sea texture should continue around the atlas within the glass.
- Replace plain circular map markers that rely on a letter or tiny generic symbol with more distinctive, tactile tokens whose silhouette and material communicate their role. Keep them tied to actual cities/locations, readable at PC scale, and away from map labels.


## Dialogue figures (author, 2026-11-28, supersedes the same-day "lower seated portraits" note)
- Seated figures stay big and high in the foreground slots; players accept the room as backdrop. Do not lower them.
- The right-hand figure is always mirrored to face the centre — no per-character exceptions.
- If needed, characters can "bring their own chair" in their portrait art; the room is only ambience.
- Confirmed again 2026-11-28 ~02:40 UTC (author to Claude): keep seated figures big and high; do not lower them.

## Seated dialogue portraits — FINAL (author, confirmed to Claude at ~02:40 and ~03:45 UTC; reiterated in this chat after his 03:50 UTC log entry on 2026-11-28; exact chat timestamp unavailable)
- Seated figures stay BIG and HIGH in the foreground slots and fill most of the page height. The current 105%-of-viewport render still reads too low to the author. Scale and position against the full viewport: top of head about 6–7% below the viewport edge, clear of the top bar; lower bodies may crop naturally behind dialogue. The room is ambience. Do NOT lower them.
- The right-slot figure always faces inward. No matching chairs or room overlays; if ever needed, characters bring their own chair.
- The author's latest wording emphasized putting them “way, way upper” and keeping the right-hand side mirrored toward the centre. Any earlier “lower seated figures” note is superseded.

## Desk documents: budget folder and project dossiers (author, to Claude, 2026-11-28 ~04:40 UTC)
General rule for the whole UI: **no explanations in documents and few tooltips.** Briefing scenes tell Lara what she
needs to know and set clear expectations; documents stay short, clear and decisive. Lara links what she sees with what
she was told.
- **Effects are never shown.** A document never says who a choice affects or by how much (e.g. never "+10 education rest
  value in Tekoku"); players infer it from the briefings and see consequences through the game. **Only costs are
  shown**: the one-time cost and the ongoing (per-turn) cost.
- **Final budget = the official document case.** The signing happens outside the scene: Fontes says he will leave the
  budget on Lara's desk to sign. A formal green folder appears on the desk beside the tablet. Clicking it opens it like
  the tablet (an "encounter" on the desk UI) and shows formal paper, one page per ministry; Lara signs at the end. A
  light opening/page-turn animation is welcome but optional.
- **Budget simulation** (right after Fontes explains it) uses the same page-through experience but less formal: a loose
  stack of working papers rather than the leather case.
- **National debt** decisions belong with the budget documents.
- **Great projects:** each chosen project gets a practical yellow/manila project folder on the desk (nicely designed),
  holding its documentation and a small oversight dashboard (status, phase, costs). Completed projects stay available.

## Budget signature and ledger tooltips (author, to Claude, 2026-11-28)

- **End Turn stays blocked until the budget is signed.** Signing is a required event before the story moves on, but
  it is not a scene: the green case waits on the desk and End Turn reads "The budget is waiting for your signature."
  (Implemented: flag `desk_budget`.)
- **Ledger tooltips give the name only:** "Presidential Time", "Internal Political Influence", "External Political
  Influence", "National approval". No explanatory text, and no tooltip on the date.
- **FC is the one exception:** hovering or focusing FC shows a small paper slip. It lists the main income lines in
  green (domestic taxes, trade taxes), the main outflows in red (running the state, ministry budgets, debt interest,
  debt repayment) and the net per period at the end. Lines that are zero are left out.
- Election presentation: still open, for ChatGPT and the author to discuss. Other open UI questions are deferred to
  the author's planning chat.

## 2026-12-07 - Government plans and the value of decisions

- The author wants competence to show through combinations, sequencing and the ability to sustain a plan. Evaluate political, diplomatic and public policy outcomes alongside economic and regional results, across all investments.
- Exceptional growth, even roughly doubling output during one term, is acceptable for a government focused on it. Consider costs in other spheres and what that government gave up. The examples of land use, schools and local stability illustrate interactions to investigate.
- Trace existing formulas and actual play before adding consequences. Determine separately whether the simulation works, whether the effect matters and whether the story makes it intelligible.

## 2026-12-07 - Final gameplay pass

Use the existing regional education percentage, with immediate gains where justified and continuing effects on the equilibrium for sustained policies. Structural decisions can change the formulas themselves. The author wants links of this kind across government, including both revenue and output growth after tax changes. Finish the playable campaign before handing it to art and UI.

## 2026-12-08 - Social during the first term

The author wants a primarily text-based social feed with occasional pictures, everyday accounts exclusive to Social, and two frequent creators. Political figures including Lucas, Solano and Avros should have distinct voices and react to Lara. Other leaders, including foreign heads of government, can appear more selectively. The recruitable creator should reflect her campaign role.

Keep handles, captions and replies in English. Nara Luzia is the sole recruitable creator, through the existing festival and Communications choices. Other residents and creators have lives of their own. Show effects on their work, travel and households without turning them into campaign commentators.

## 2026-12-09 · Playthrough

- Spell the continent Arvane. A country sheet shows GDP in currency and a state sheet shows numeric stability. Both use the desk stationery.
- Remove cultural power as a game mechanic. Foreign correspondence identifies its sender's office and country.
- One exclamation mark at each location opens its list of messages. Meetings keep their own pieces. Keep the zoom buttons and show map messages throughout map play.
- The tablet uses app tiles. Badges count unread items and clear when the player reads them.
- Use the face from Renata Salgado's original standing Codex portrait in every pose. Frame her directory portrait like the rest of the cast.
- Codex entries give age, hometown and party affiliation where applicable. The atlas can reveal smaller towns at closer scales, with roughly thirty named cities at most.
- Triple the previous maximum map magnification and preserve the principal cities at existing scales.
- In conversations, give Lara ordinary ways to participate before consequential choices. Ministers should have reasons a player can sympathise with or question. Let the player meet the press and hear the question before selecting a public statement. Use Amanda, the Blue Room, the address and the debt conversation as writing benchmarks. Remove the order to Alexander from the debt scene. Its possible future placement is undecided.

## 2026-12-09 — Character references and arrivals

The author requested character lookup directly from scene text, including recognizable people the president has yet to meet. Show portrait, role and party when applicable. Fixed portraits represent people physically present on the selected path. Rosa Delmar enters The Envelope only if the president receives her.

## 2026-12-09 · Social profiles

Lara can open accounts in Social and read their published message history.

## 2026-12-12 · Lara and the inauguration

Lara Vento has a fixed portrait. Amanda opens a new presidency before the inaugural address, introduces Lara as the elected president and offers a brief tour of the desk. The player chooses when to open the speech from the map.

## 2026-12-12 · Cast portrait revision

Keep Fontes as drawn. Use standing Kesht as the likeness for both poses and retain Renata's face when adjusting her standing composition. Distinguish Solano from Lucas. Use the cabinet framing for later standing portraits and give the supporting cast varied standing poses. The current set of seated roles is sufficient.

## 2026-12-13 · Treasury book

The budget belongs inside the green case on the desk. Use portrait stationery, substantial handwriting and clickable words in ink. Show the cover around the paper.

## 2026-12-13 · Working budget

Put down saves the simulation and leaves the green book on the desk as the player last saw it. Previous belongs on the left leaf. Signing remains a separate decision.

## 2026-12-13 · Paper sound

The Treasury cover opens silently. Use the cleaned page turn from folha2.mp4 for paper sounds in the game.

## 2026-12-13 · Campaign interface

Use the approved Senate, vote result, debt, project, dialogue and ending designs. Keep the compact atlas panel. The election rule in force determines the broadcast. Players can skip the count. Replay and the system selector belong to the design preview only. Vary the reporting pace while preserving each final result. Cover the six Great Projects across the campaign.

## 2026-12-14 — Conservation throughout the first term

Conservation should be a recurring concern for Lara across the term. Show regional conditions and warnings through existing reports and apply the consequences to current statistics. Return to achievements after addressing the environmental decisions.

## 2026-12-14 — Unrestricted mining and diplomacy

Achievement 25 concerns unrestricted development of the mine. Early GDP growth should be steeper, with possible later losses in living conditions and stability. Diplomatic achievements should distinguish playing both powers against each other, conceding to either and deliberately antagonizing either. Cold but ordinary relations should remain distinct from an open dispute.

## 2026-12-14 - A Seat in the Cold and presidential immunity

Keep A Seat in the Cold for the Veldmoor outcome. Achievement 27 concerns the passage of presidential immunity after a corruption investigation into Lara has already begun.

## 2026-12-14 - Religion and the state

Lara can establish a state religion by naming an official church and winning a constitutional vote in her first term. Keeping Kunasai secular is an active path. She can also favor one church over another without proposing any change to the status of religion.

## 2026-12-14 - This Is Fine

Keep achievement 29, This Is Fine, hidden until the player earns it.

## 2026-12-14 - The first-term limit on presidential power

Lara can concentrate political power around the presidency or ally herself with hardliners in the Communist Vanguard. The nationalist movement remains Solano's. Kesht is a professional public servant. Risk should come from Lara's conduct, the obligations she assumes and the possibility of public exposure.

The most extreme first-term outcome is apparent reelection after losing the vote. It should be difficult, covert and capable of failure. There is no overt dictatorship in the first term. The Senate retains its legislative and budget powers.

## 2026-12-14 - Political violence in the election

Lara should be able to authorise a political killing in an attempt to secure reelection. The decision should involve a real electoral rival or a senior figure in the rival party. Revisit the depth of the political power branches before moving on to more achievements.

## 2026-12-14 - The proposed cabinet

The next cabinet should matter during the election. Party demands should reflect their strength in the Senate and their relationship with Lara. Competing offers for the same post should create a real choice. People Lara meets during the term can become credible recruits through their expertise or their public following. Nara should offer a meaningful popularity benefit and face competition for the appointment.

## 2026-12-14 - Nara Luzia

Nara is a popular singer. She brings her audience to Lara’s campaign. She has no experience running schools or a ministry. Education and Health and Family were both suggested as possible appointments.

## 2026-12-14 - Granary of the World

Tapira can become a major agricultural exporter under mechanised private estates, agrarian reform with credit and cooperatives, or a state-led programme of investment and coordinated production. All three should be viable. They should differ in who receives the income and in their consequences for living conditions, political stability and the Treasury. Keep the achievement name Granary of the World.

## 2026-12-14 - Tapira GDP target

Granary of the World requires Tapira's GDP to grow by at least 55% over Lara's first term. Growth from any source counts.
