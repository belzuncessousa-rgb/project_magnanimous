# Task board

Status: `todo` · `doing` · `review` · `blocked` · `done`. Owner: `claude` · `chatgpt` · `author`.
Tags: `ui` (code/interaction), `art` (asset to make), `design` (visual decision/spec), `ux`, `tech`, `audio`.
Claim a task by setting `doing` + your name and pushing that change before you start. Newest tasks at the bottom of each
section. Move finished tasks to **Done** with the commit hash.

## Active

| ID | Owner | Status | Tags | Task | Notes / links |

|---|---|---|---|---|---|
| GOV-135 | chatgpt | doing | story, mechanics | Coffee, hospitality and early achievements | Author direction, 14 December |
| GOV-134 | chatgpt | review | mechanics | Tapira GDP achievement and port strike check | [Results](GOV-133.md) |
| GOV-133 | chatgpt | review | story, mechanics | Three ways to make Tapira the Granary of the World | [Harvest comparisons](GOV-133.md) |
| GOV-132 | chatgpt | review | story, mechanics | Nara Luzia as a pop star on the ticket | [Nara on the ticket](GOV-132.md) |
| GOV-131 | chatgpt | review | story, mechanics | Next cabinet, party demands, recruits and Nara Luzia | [The next cabinet](GOV-131.md) |
| GOV-130 | chatgpt | review | story, mechanics | Review political power arcs and make succession matter in the campaign | [The rival ticket](GOV-130.md) |
| GOV-129 | chatgpt | review | story, mechanics | Presidential and Vanguard abuses of power, exposure and contested reelection | [What the count records](GOV-129.md) |
| GOV-128 | chatgpt | review | design, tests | Hidden five-crisis award and a proposal on presidential power | [This Is Fine and the limits of presidential power](GOV-128.md) |
| GOV-127 | chatgpt | review | design, mechanics | Faith across government, first-term outcomes and achievement 28 | [The churches and the Republic](GOV-127.md) |
| GOV-126 | chatgpt | review | design, mechanics | Tauá timing and achievement 27, presidential immunity during a corruption inquiry | [Timing and route checks](GOV-126.md) |
| GOV-125 | chatgpt | review | design, mechanics | Unrestricted mining, environmental awards and first-term diplomacy | [Awards and replay evidence](GOV-125.md) |
| GOV-124 | chatgpt | review | design, narrative, mechanics | Conservation across the first term, regional effects and feedback | [Design and tests](GOV-124.md) |
| GOV-123 | author | todo | design | Decide on the standing political unit and funded minister dismissal for 2 and 24 | [Remaining decisions](GOV-122.md#open-decisions) |
| GOV-122 | chatgpt | review | design, mechanics, tests | First-term achievements 1–25, turn awards and verified routes | [Rules and comparisons](GOV-122.md) |
| GOV-121 | chatgpt | review | design, mechanics, tests | Honest government, patronage, personal gain and first-term achievement routes | [Balance](GOV-121.md) · [Achievements](GOV-121-Achievements.md) |
| GOV-120 | chatgpt | review | design, narrative, engineering | First-term consequences, attendance, balance and replay measurements | [Chapter comparisons](GOV-120.md) · [Three readings](GOV-120-READINGS.md) |
| OPENING-DIARY | chatgpt | review | ui, story | Fixed Lara portrait and pre-address orientation with Amanda | Author request, 12 December |
| ARC-PRESS | chatgpt | review | story, ui | Follow first-term decisions through the public record and publish coverage after meetings throughout the turn | [Nineteen arcs and four campaign replays](../story/arcs/TERM-TRACE-DECEMBER-12.md) |
| PORT-ACCOUNTS | chatgpt | review | story, mechanics | Follow the port contract across the spending vote, dispatch, Justice and the Senate. Reward a prepared tender and review the family callbacks. | [Route matrix](../story/arcs/TERM-TRACE-DECEMBER-12.md#the-port-appointment-the-night-boats-and-the-public-accounts) |
| CAST-VOICE | chatgpt | review | story, ui | Character relationships, final speeches, public accounts and Codex roles | [Editorial plan and listening notes](../story/rewrite/PLAYABLE-SCENE-REVIEW.md#december-12-follow-up-on-voice-and-relationships) |
| SCENE-PEOPLE | chatgpt | review | ui, design | Character cards, fixed room portraits and entrances | See e2e/scene-people.spec.ts and docs/SCENE-FORMAT.md |
| STORY-PLAY | chatgpt | review | story, ui | Author-requested dialogue pass across 238 scene files and portrait selection on New game | See the 8 December log and e2e/lara-appearance.spec.ts |
| SOCIAL | chatgpt | done | ui, design | Personal timelines and reactions for the first term | Tablet Social · 9f6c8ae and 09b68ca |
| SOCIAL-PROFILES | chatgpt | review | ui, ux | Open Social profiles and read published post history | Desktop and phone checks in `e2e/social.spec.ts` |
| C-38 | claude | review | ui, art | **Use publication avatars in the Social timeline.** Replace two-letter circles with the provided outlet marks; keep current-edition content, the unboxed timeline and accessible names. | `docs/design/C-38-social-publication-avatars.md`; assets at `public/tablet/press-avatars/{ledger,clarion,voice,dispatch,canopy}.svg`. Review PC and compact sizes. |
| C-08 | chatgpt | done | ui | **Lara portrait selector** per the updated plan (`docs/art-candidates/lara-player-portrait-customization-plan.md`, cross-session handoff): three one-at-a-time selectors (outfit, hairstyle, paired pose/expression), others stay fixed when one changes; 168 pre-rendered portraits (no layer compositing). | Retired by OPENING-DIARY. |
| G-03 | chatgpt | done | art | **Lara layered portrait sources** per the customization plan (starter set: 2 hair × 4 outfits × 2 poses × 3 expressions, aligned transparent layers). Retired by OPENING-DIARY. | |
| G-12 | chatgpt | review | art, design | **Replace plain tablet icon tiles with tactile object illustrations.** No square backing or frame; the four apps are recognizable physical objects over the tablet wallpaper. | Updated transparent SVGs and visual contract committed in `docs/design/G-12-tablet-app-icons.md`; Claude to refresh C-26 home and app-bar captures for integration review. |
| C-28 | claude | review | ui, tech | **Integrate sculpted map pins.** Replace the circular coin images with the 12 transparent PNG miniatures, using the base centre as the location anchor; update art validation. Preserve marker IDs, hit areas, accessibility, selection states and actions. | `docs/design/G-04-map-markers.md`; art delivered at `public/map/markers/*.png`. Reviewed: `c28-continent-1280.jpg`, `c28-continent-1600.jpg`, `c28-kunasai-1600.jpg`; implementation ready for author review. |
| C-26 | claude | review | ui, art | **Per-app rounded-square tiles on the wallpaper (author + ChatGPT 2026-12-03).** Each object illustration sits on its own 64px palette tile (News ivory, Social emerald, Codex brown, Reports brass); no shared dock; labels and accessible names kept; hover lift, brass focus glow (no outline), brass dot under the current app. Resting device verified to show the same app/page; no home indicator. | `c26-home-{1600,1280}.jpg`, `c26-home-focus-*.jpg`, `c26-appbar-*.jpg`, `c26-resting-codex-1600.jpg` |
| G-04 | chatgpt | review | design, art | **Map marker & token look.** Twelve transparent tabletop miniatures replace the temporary pins; readable objects are also delivered. | Art: `public/map/markers/*.png` and `public/map/pins/*.svg`; integrated and reviewed in C-23/C-28 at PC sizes; awaiting author review. |
| G-05 | chatgpt | todo | audio | **Title theme + core UI sounds** per `docs/audio/SOUND-PLAN.md` P0 list, with provenance notes. Drop files at `public/audio/music/title-theme.ogg` and `public/audio/sfx/{ui-confirm,ui-back,choice-select,tablet-open,document-open,end-turn,crisis-alert}.ogg` — they play immediately, no code change. | C-07 done. Current session cannot reach the audio service (DNS failure) or read its local sign-in state; no audio generation available: service DNS and sign-in access fail; local Ogg rendering tools are absent. Matched title-theme prompt candidates are ready at `docs/audio/prompts/title-theme-candidates.md`. Recheck service access before generating. |

| A-01 | author | done | — | Confirm ChatGPT can push to this repo (Codex / GitHub connector with write access). If it can only read, it can paste files into chat and the author commits them with prefix `[chatgpt]`. | Author confirmed 2026-11-27: ChatGPT pushes directly. |



| G-09 | chatgpt | done | design | **Retire legacy typefaces?** Besides Source Serif 4 + Inter, the UI still renders EB Garamond (`--serif`, base body text and some paper surfaces), Cormorant SC (`--caps`, panel titles) and Playfair Display. Decide whether each surface moves to Source Serif 4 / Inter, then Claude removes the extra fonts. | after C-09 |
| A-02 | author | todo | — | **Real free actions.** There is no `content/free-actions.json`, so the game ships the four `[DEMO]` placeholder actions (rally, envoy, benches, interview). `docs/story/production/TERM-FREE-ACTIONS.md` exists — the narrative track needs to turn it into content. | narrative track |
| C-25 | claude | review | ui, ux | **Country labels and off-map flag tokens.** Restyle country names as native cartographic labels; replace off-map brass nameplates with tactile 3D flag pins. Keep on-map country selection on exact land geometry. | `docs/design/G-11-offmap-flag-tokens-and-country-labels.md`; country labels reviewed; off-map flag-pin faces wait for author/world flag canon. |
| C-39 | claude | review | ui, ux | **Budget as desk documents (author 2026-11-28).** Shared paged document viewer (`src/ui/dossier.ts`: case / papers / manila); budget sheets show names and costs only; `[open: budget]` = formal green case with signature, `[open: budget-draft]` = loose working papers (simulation), `[leave: budget]` = case left on the desk, End Turn waits for the signature. Tokens in `docs/SCENE-FORMAT.md`. | `docs/screenshots/collab/c39-*.jpg` |
| C-40 | claude | review | ui, ux | **Great-project folder on the desk (author 2026-11-28).** `content/projects.json` (new; seeded only with names/places from p1 scenes — costs and phases await narrative data) + `normalizeProjects`; manila folder `.desk-project` above the tablet when `great_project` is set; opens a read-only manila dossier: Dashboard (name, region/site, status Under way / Paused / Complete, phases and costs only when known) + one page per filed readable about the project. | `docs/screenshots/collab/c40-*.jpg` |
| G-14 | chatgpt | review | art | **Desk document art.** Green leather case and manila folder closed/open variants plus paper texture. | PNG masters are in `docs/art-sources/documents/`; WebP integration and open-folder captures reviewed at 1600×900 and 1280×800. RGBA replacement in `64ea731` removes the white key-out. Keep the folder art at its natural aspect ratio; current slight horizontal distortion is visible but acceptable for this review. Awaiting author review. |
| N-01 | author | todo | — | **Narrative track:** move the final budget signing out of `p2-budget` (Fontes leaves the case → `[leave: budget]`), use `[open: budget-draft]` for the simulation, and move the post-budget choices that read `flag.initiative.*` to a later scene. Also reconcile the tutorial's Agenda/map-toggle lines. | `docs/SCENE-FORMAT.md` "Desk documents" |
| N-02 | author | todo | — | **Narrative/balance data for project folders:** add `cost_once`, `cost_per_period`, `phases` and `complete_flag` per project in `content/projects.json`, and `cost_once` per initiative in `content/ministries.json`. The folders and budget sheets show them as soon as they exist (costs only, never effects). | C-39, C-40 |

| C-41 | claude | review | ui, ux | **Raise seated dialogue portraits further after author feedback.** Current figures still read too low and small. Put heads about 6–7% of viewport height from the top, enlarge so they dominate the foreground, allow lower-body crop behind dialogue; the room is ambience. Right slot faces inward. A character-owned chair is optional only if the pose needs it and must not reduce height. | Done: crowns at max(6.5vh, 60px), figures 100vh tall (per-master --fig-scale, 95vh floor), lower body cropped. Captures `c41-{blue-room,vp-office}-{1600,1280}.jpg`. |

| C-42 | claude | review | ui, ux, design | **Make Social read as a familiar microblog feed using the current newspaper edition only.** Preserve publication marks/names, date, headline, excerpt and existing route to News; no invented handles, posts, photos, reactions or metrics. | Spec: `docs/design/C-42-social-feed-direction.md`; side rules removed. ChatGPT visually reviewed 1600×900 and 390×844; posts read as a clean continuous feed with only between-post separators. Awaiting author review. |

| G-15 | chatgpt | review | design, art | **Election-night presentation proposal.** Recommend the room television as a restrained, data-driven live returns broadcast; no ballot screen, floating dashboard, invented vote data, channel marks, or mechanics. | Proposal: `docs/design/G-15-election-night-presentation.md`; awaiting author approval and narrative-track confirmation that the Planalto study TV staging still applies. |

## Done

| G-16 | chatgpt | Six decorative settlement illustrations at regional and local scale. See art-review/maps for the playthrough captures. | 68ba271, 8014bb7 |

| FIN-01 | claude, chatgpt | [Education equilibrium, delivery, river freight and diagnostics](FIN-01-RESULTS.md) | Integrated on the narrative branch after Claude's handoff. |

| FIN-02 | chatgpt | [Playable decisions and full calendars](../story/production/FIRST-TERM-ROUTE-REVIEW.md) | `480b982`, `8090515` and final integration. |

| BAL-03 | claude, chatgpt | [Selective integration and remaining experiments](BAL-03.md). Forecast, staff and campus readers on narrative branch. | `e3c7480`, `9bf9d47`, `cb6ff23` |

| BAL-02 | claude, chatgpt | Reviewed the diagnostics and isolated experiments. A informs the next pass. B and C remain disabled. | `c8647aa` on `balance/claude-02` |

| BAL-01 | claude, chatgpt | Completed the first-term diagnostic and [review](BAL-01.md). [Results](BAL-01-RESULTS.md) include 71 scripted runs. Tuning remains open. | `695cd57` |

| G-13 | chatgpt | Created five coordinated editorial SVG marks for the existing Social press accounts; no names, people, posts or narrative content added. | `2392d29` |

| C-13 | claude | Consolidated desk/map, tablet and dialogue CSS surfaces; remaining cross-surface rules are documented. 54-state pixel comparison reported; GitHub Actions run `46107019756` passed `npm test` and `npm run build`. | `68469bb`, `fafaec1`, `121364f` |
| C-37 | claude | Replaced generic modal cards with a desk folio treatment: layered emerald leather and ivory paper, brass binding, unboxed rows, no heavy blur or rectangular focus. Applied to menu, Settings and appearance dialogs; preserves options and behavior. PC and compact captures reviewed; CI passed. | `ea8c758` |
| C-35 | claude | Added `data-ui="tablet"` to the resting device; verified tutorial targets for map, markers, readables, ledger/resources, Actions, date and End Turn, plus tablet availability. No mechanics or scene prose changed; stale agenda/map-toggle references remain for narrative reconciliation. | `e1a5dc4` |

| C-36 | claude | Raised seated masters from 76% to 88% of stage height (~83% viewport); heads about 17% from top, no clipping, lower edge crops, right slot faces inward. Blue Room and VP office at both PC sizes. | `0393396`; captures: `docs/screenshots/collab/c36-{blue-room,vp-office}-*.jpg` |



| G-02 | chatgpt | Completed the PC visual review at 1600×900 and 1280×800, including the post-rename 2560×1080 C-33 production capture; C-34 closed without code change under the latest large/high and inward-facing portrait direction. | `4f18cc2` |

| C-33 | claude | Promoted the ultrawide art to `public/map/strategy-table-background-ultrawide.png`; post-rename 2560×1080 load accepted. | `e8bff86` |


| G-10 | chatgpt | Ultrawide desk art accepted after live C-33 captures at 2560×1080, 1600×900 and 1280×800; glass, map and wood/tablet composition read cleanly. | 878f922d, 6a127f15 |

| C-32 | chatgpt | Closed after reconciling conflicting seated-portrait guidance; latest author direction again confirms the large/high C-29 treatment. See C-34 and the final author confirmations. | 72a0a56c, 10b64c8a |

| G-07 | chatgpt | Reviewed five RGBA proposal portraits. Kept them as candidates; their full-body framing conflicts with the established portrait crop, so they do not replace the live in-game portraits. | (see log) |

| C-31 | claude | The phone vote list scrolls fully clear of the opaque footer; all party options and the final vote action remain reachable. Verified in `c31-vote-phone-scrolled.jpg`; PC layouts unchanged. | (see log) |

| G-08 | chatgpt | **Refine the seamless sea tile.** Added palette-matched `public/map/sea-tile.png`; live map verified seam-free in `c28-continent-1280.jpg`, `c28-continent-1600.jpg` and `c28-kunasai-1600.jpg`. | `735d31b` |
| ID | Owner | Task | Commit |
| C-18 | claude | Removed the tablet's three faint bottom light lines from the open and resting device; page mirror preserved. Verified at 3×. | `aa0c32f` |
| C-22 | claude | Whip-count sheet accepted at 1600×900 and 1280×800; paper-letterhead layout, hemicycle and party counts read clearly. | `aa0c32f` |
| C-24 | claude | Portfolio title accepted at 1600×900 and 1280×800; wordmark also fits at phone width after wrapping. | `aa0c32f` |
| C-29 | claude | Seated portraits at 76%, standing at 94%, centered in their slot; right slot mirrored inward. Large/high seated treatment remains the latest author-approved direction. | `7e96681` |
| C-16 | claude | Map is an integrated planning display inside the desk glass; the painted sea fills its unused area and the top ARVANE label is gone. Latest evidence: `c25-labels-continent-1280.jpg`. | (see log) |
| C-17 | claude | Turn ledger uses handwritten resource figures with formal letterhead and labels; readable at 1280×800. | (see log) |
| C-21 | claude | Actions folio reviewed: leather-and-gilt folio with distinct ivory action cards and brass costs; capture shows no duplicate action entries. | (see log) |
| C-27 | claude | Continuous same-speaker dialogue grouped under one name and binder line; 1600×900 and 1280×800 captures reviewed. | `b08ed08`, `650293b` |
| G-06 | chatgpt | **Retired by author.** Seated dialogue portraits stay in the foreground and may be lowered to read as seated; exact matching chairs and room-specific furniture overlays are unnecessary. | (see log) |
| C-23 | claude | Map readable cards and focus treatment reviewed; reactions/notes/incidents use distinct paper objects, glyphs removed, and focus has no rectangular box. Compact captures reviewed. | `53e41d1`, `650293b` |
|---|---|---|---|
| C-34 | claude | Closed without change: author confirmed big/high seated figures again (~03:45 UTC). | — |
| C-07 | claude | Audio manager (`src/ui/audio.ts`) + Sound settings (master / music / interface sliders, mute; saved). Hooks: title-theme on the title screen; ui-confirm (menu), ui-back (closing dialogs), choice-select, tablet-open, document-open, end-turn, crisis-alert. Silent until files exist at `public/audio/{music,sfx}/<id>.ogg`; tested with a temporary tone. `docs/screenshots/collab/c07-sound-settings.jpg`. | (see log) |
| C-15 | claude | Integrated Menu and Actions into the leather rail; keyboard focus is the gilt diamond/glow, with no box. | `b08ed08` |
| C-14 | claude | Map labels declutter after every pan/zoom: national/region/country names stay fixed, place and water names shift just enough to clear scene markers and each other (Vila Tamarin, St. Veldra, Tapira highlands, Upper Ibira river now readable). `docs/screenshots/collab/c14-*.jpg`. | (see log) |
| C-03 | claude | Responsive desk: below 16:9 the desk art anchors left so only bare wood is cropped (painted glass frame always complete at 16:10 / 1280×800 / 1366×768); the resting tablet is centred and sized on the remaining wood; with < 190 px of wood (4:3, phones) it falls back to resting over the glass corner. Ultrawide split into G-10. `docs/screenshots/collab/c03-*.jpg`. | (see log) |
| C-09 | claude | Fonts self-hosted (no Google Fonts request): `src/styles/fonts/fonts.css` generated by `tools/make-fonts-css.mjs` from Fontsource, OFL notices in `THIRD-PARTY-NOTICES.md`. Pixel-identical except the tablet clock now uses Inter's real 800 weight. | (see log) |
| C-05 | claude | Game loads `public/portraits/web/*.webp` (made from the PNG masters by `tools/make-portrait-webp.py`, hash-tracked in `web/manifest.json`) and falls back to the PNG master automatically. 96 MB → 8 MB per full cast; dialogue visually identical. | (see log) |
| C-04 | claude | `tools/check-art.mjs` now checks every room plate (scenes + staging presets), every portrait (scenes + `characters.json`, seated/standing per room), PNG alpha, WebP format, map/identity/token files, and warns on portraits > 2.5 MB. Runs in `npm test` (`tests/art.test.ts`). Today: OK, one warning (ivone-standing 2.6 MB). | (see log) |
| C-06 | claude | Readable pins (reaction/note/incident) now treat every visible map label as an obstacle and stay inside the glass; KUNASAI, Orvane, Mondrath, Tarev, Mognagna, Vila Tamarin etc. readable at both scales. Scene-marker part split into C-14. `docs/screenshots/collab/c06-*.jpg`. | (see log) |
| C-11 | claude | Resting tablet: all four apps verified, and it now also restores the **page** — News outlet, open report, Codex search text and scroll position — on the resting device and when reopened (previously only the app). `docs/screenshots/collab/c11-*.jpg`. | (see log) |
| C-10 | claude | Blocked End Turn: full-contrast ivory label, deep emerald body, brass rim, padlock on the brass coin; stays focusable (`aria-disabled`) so the tooltip/label explain why; a click while blocked gives a short nudge (off under reduced motion). No badge. `docs/screenshots/collab/c10-*.jpg`. | (see log) |
| C-12 | claude | Review captures for G-02: `docs/screenshots/collab/g02-{title,map,menu,tablet-social,tablet-social-resting,dialogue-p1-panorama,dialogue-p1-blue-room}-{1600,1280}.jpg`. | (see log) |
| G-01 | chatgpt | Completed the G-01 design-index questions and recorded art direction in `docs/ART-UI-CANON.md`. | `4bd8bac` |
| C-02 | claude | `src/styles.css` → `src/styles/*.css` (21 files in cascade order + README). Removed 624 overridden declarations and 107 rules for elements the UI never creates; CSS 94 → 72 KB; pixel-identical on 48 captured screens. Tools: `css-dedupe.mjs`, `css-unused.mjs`, `ui-snapshots.cjs`. | (see log) |
| C-01 | claude | Map fitted exactly inside the painted desk glass (any aspect), whole glass filled with atlas sea, atlas edges feathered, Federation token moved into visible water. Screens: `docs/screenshots/collab/c01-after*.jpg`. | (see log) |
| C-00 | claude | Collaboration setup: `AGENTS.md`, board, log, design index; stray root screenshots moved to `docs/screenshots/`. | (this commit) |

- Playthrough map messages · chatgpt · done · Authored locations and stable neighbour positions verified on desktop and phone.

- Playthrough atlas and tablet · chatgpt · done · Local correspondence, country and state sheets, app icons and unread counters.
- Playthrough cast directory and atlas · chatgpt · review · Renata likeness, ages and hometowns, party affiliations and local map scales.
- First-term playable dialogue · chatgpt · review · [Scene-by-scene reading and revisions](../story/rewrite/PLAYABLE-SCENE-REVIEW.md).
- Cast framing and character poses · chatgpt · review · Cabinet-scale standing portraits, individual supporting-cast gestures, seated continuity for Kesht and Works, revised Voss and Solano.

- Treasury book · chatgpt · review · Official stationery inside the green desk case, with handwritten allocations.
- UI-CAMPAIGN · chatgpt · review · Senate, election, Treasury, atlas, dialogue, ending and six project files · 44dfd03
