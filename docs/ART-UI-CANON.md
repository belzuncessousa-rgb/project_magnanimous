# Art and dialogue production direction

2026-11-25 — UI track. Narrative authority: docs/story/NARRATIVE-CANON.md and docs/story/production/. Keep scene IDs, rules, state changes and the other production track intact.

## Approved
- Contemporary tropical modernist architecture, rich wood, ivory stone, leather and historical furnishings. Cinematic painterly realism, no animated character art. Deep emerald control surfaces, ivory reading, restrained brass. Source Serif 4 and Inter (font files not yet installed).
- Kunasai flag: green field, thick white wave, gold sun disk (no rays). State shield echoes flag, surrounded by foliage, gold star, English REPUBLIC OF KUNASAI ribbon. Green presidential standard with gold arms/fringe. UI palette #173F35, #326554, #B99A60, #F0EBDD, #392B24.
- Central continuous transcript; choices inline, numbered and borderless; chosen responses retained. Narration and thoughts share italic styling. Word reveal is silent and skippable, click/Space to advance; mandatory breaks for narration/thoughts and speaker changes. Adjacent plain paragraphs from the same speaker advance together. Effects, screen hooks, choices, highlights, narration, and speaker changes keep their existing boundaries. Respect scrollback, locks, costs, tutorial and modal hooks.
- Lara normally offscreen. Fixed room slots come from scene cast metadata; approved beats may override a pose or location in the presentation layer. Overflow speakers get small icons by their speech. Keep all participants at normal light throughout. Identify speakers by name and use the overflow icon for speech outside the fixed slots. Mirror right-slot figures inward by default. The right-slot figure is ALWAYS mirrored to face the centre, Livia and Mertens included (author, 2026-11-28); never leave a figure facing outward. If a mirrored detail (lettering, insignia) looks wrong, supply a corrected right-facing master `<id>-<pose>-right.png` instead of an exception. Recurring characters get seated and standing transparent PNG assets with matching identity, costume and lighting. Side-angled natural posture. In dialogue scenes, figures stay in the foreground portrait slots and take visual priority over the room. Seated figures stay big and high in the foreground (author, FINAL 2026-11-28). No matching chair or room-specific chair/table overlay is needed. A matching room chair is unnecessary. Do not create room-specific chair/table overlays. Crop icons/codex from masters.
- Presidential reports partly physical, rare executive decisions ceremonial; news/social media tablet; map and analytics clean functional. Music/ambience and sparse interaction sounds; no typing sounds/voice acting.

## Scene-driven opening priorities
Consult staged drafts before art generation. Blue Room (p1-blue-room): long table, blue folders and curtains, Livia seated to Lara's left, Mertens right, eight other ministers represented in overflow. VP office (p1-panorama): informal sitting area with windows, television, coffee; Mertens and Livia. Presidential office: Plateau Square view, premium modernist interior, one or two guests. Residence (p1-first-night): garden behind palace, upstairs bedroom/sitting room and downstairs lounge with sofa, coffee table and television; Amanda physically present, family on the phone. Palace doors (inauguration): standing Mertens, public crowd implied. Use same assets in later recurring scenes, but avoid pretending everyone in the portrait metadata is physically in one room. Explicit arrivals, departures and background/pose changes need authored staging metadata later.
Sources: docs/story/production/p1-blue-room.md, p1-panorama.md, p1-first-night.md, PRODUCTION-ROADMAP.md.

## Character queue (appearance sketches, not new narrative canon)
Livia: approved wavy dark hair, silver streaks, freckles, tailored green jacket, ivory blouse, confident chin-on-hand seated pose. Mertens: late 50s/early 60s, slightly overweight, unshowy suit, relaxed and deceptively ordinary. Amanda: 42, short hair with some grey, reading glasses, practical clothes, serious yet approachable. Lara last. Fontes: reading glasses, measured academic/central-bank bearing. Marne: civil engineer/former mayor, practical tailoring. Salgado: crisp, direct legal professional and former colleague. Other cast appearances delegated; use canon and actual scenes, avoid caricatures or regional stereotypes.

## Current character portrait direction
- Keep character masters in the established cinematic painterly realism and repository asset format. Standing is a pose direction, not a request for full-length character sheets; use portrait framing without feet. Preserve natural side-angled posture, identity, costume and lighting. Create seated versions only when requested.
- Lucas Belzens may take loose inspiration from the author's supplied photo while remaining a distinct fictional character: fair warm skin, slightly long oval face, narrow straight nose, warm brown/hazel eyes with a slight smile-squint, medium-brown side-parted wavy hair, neat short circle beard with a connected moustache and chin beard, clean-shaven cheeks, a subtle Adam's apple and pronounced collarbones, and a slim longer neck. Wine-colored, sharply tailored suit with a buttoned white shirt and neatly knotted tie; formal, statesmanlike presentation.
- Edvar Solano: a plausible Kunasaiian appearance without an exaggerated Nordic/Aryan archetype. His forceful political presence may suggest the movement he could lead through expression and posture. Use believable tailored clothing with vivid, high-contrast green, white and gold from Kunasai's flag; keep the colors energetic without oversized lapels, large flag graphics or costume-like trim.
- Darian Kesht: leaner and paler, watchful, subtly vampiric in mood while capable and professional. Martin Works inherits Kesht's previous portrait design.
- Julio Porper: sun-weathered sertão appearance, darker dry-looking skin and practical clothing. Arturo Trembolo: larger, broad-shouldered, easy wealthy confidence. Tomás Arguedas: modern San Martín-inspired bearing and styling. Nima Sadrah: Chinese features and understated diplomatic presence. Renata Salgado: Japanese-Kunasaian features with her composed, authoritative design.
- Keep the cast predominantly Latin American while varying facial features, body types, men's hair and facial hair across the wider roster. Include Chinese, Japanese, Central European and Nordic looks naturally, and some slightly overweight characters without exaggeration. Visual choices should fit each character and avoid caricature or treating appearance as shorthand for personality or politics.
## Asset contract and limitations
Backgrounds: public/backgrounds/<background-id>.webp. Character masters: public/portraits/<portrait-id>-seated.png or -standing.png, legacy <portrait-id>.png fallback. All 29 room plates and 26 seated/standing character pairs are installed. The dialogue UI uses the scene background and portrait metadata, falls back to map and initials for missing assets, and has per-beat staging for the residence. Right-slot figures face inward by default; inspect asymmetrical details such as text, pins, uniforms and lighting, using a corrected variant or per-asset opt-out when mirroring would damage them. Keep all participants at the same normal lighting: speaker identity comes from the name and overflow icon, never active-speaker brightening or dimming. Portrait masters feed the overflow speaker circles and searchable Codex. Remaining art work includes more detailed cast-position staging; room-specific chair/desk overlays are not required for seated portraits. Adjacent plain dialogue from one speaker advances together while narration, thoughts, speaker changes, choices, highlights and UI hooks retain their pauses.

## Implementation batch 2
- Scene staging presets extracted into a testable presentation-only module. Location label, date, compact national header and explicit return-to-latest added to dialogue. Same-speaker grouping was added later through a read-only runner lookahead.
- Added scalable interpretations of the approved flag/arms/standard in public/identity; exact decorative heraldic treatment may be refined against the reference. Font families requested via the existing Google Fonts stylesheet, with local fallback; offline packaging and OFL notices remain outstanding.
- Existing news edition now has a modern foreground tablet frame, outlet tabs and digital reading typography. No new social feed content or mechanics invented.
- Existing budget/debt screens get official letterhead and institutional material styling; vote remains a clean analytic panel. Their current mechanical semantics are unchanged and will need later reconciliation with the narrative redesign.
- Mertens paired pose art generated and alpha checked. The Livia and Mertens masters and presidential office were initially supplied in a separate starter pack. Other generation outputs were composite concept boards, not independently usable assets. No additional character identities approved.


## Implementation batch 3
- Strategic HUD, action drawer, map view controls and end-turn action use dark emerald, contemporary sans-serif type and restrained brass. Informational region popups stay light. Use a continuous zoom on the same map: at continental scale, Kunasai is one selectable country; closer in, its five regions become selectable while foreign countries leave the interaction layer. Replace the jade leather insert in the presidential table with a wide, recessed glass screen that fills its footprint. Keep the wooden table, turn ledger and tablet fixed; zoom and pan only the map inside the screen. Use a narrower, technology-framed map window with the painted atlas water texture rather than repeated cartoon waves. At the continent fit, show the complete named map through the canal and never zoom out far enough to reveal an unfinished edge. Keep the tablet visible and open at every scale; its screen shows the same last-used app and page as the device when picked up. Remove on-screen zoom and map-scale controls; use the mouse wheel and Ctrl-plus/minus (Ctrl-zero restores the continental fit). Use one continuous terrain artwork across map scales and keep selectable borders as separate, exact game geometry. Extend Arvane south into a narrow isthmus with low-prominence background nations Caurena and Vayuma; fill the full viewport with textured sea and use inspectable nation tokens in open water for off-map states. The approved painted candidate and executive desk surface are now installed in the game view; exact region and country boundaries remain separate interaction geometry. The title screen uses the national arms.
- Widescreen portrait proportions revised based on an independent browser composition test with Livia and Mertens. The test used the staged Counting Votes text and the presidential office as a stand-in for the VP office; two genuine alpha PNGs per actor, equal participant lighting, numbered choices, and no JavaScript errors. The test is separate from the game. Seated figures remain large and high in the foreground (see 'Dialogue figure scale', latest). Exact chair matching and room-specific occlusion overlays are not required.
- Asset starter pack includes exactly public/backgrounds/president-office.webp and public/portraits/{livia,mertens}-{seated,standing}.png. The five starter assets are installed under public/. The office is an interim crop; Mertens's appearance remains provisional. No Amanda or other environment files are falsely listed as finished.
- Optional validation command: node tools/check-art.mjs. This checks the opening prototype art filenames and PNG alpha-capable color types without modifying any files.

## Opening scene artwork
- Installed the cabinet Blue Room, informal VP office, residence lounge at night and inauguration palace doors. The residence plate depicts the downstairs conversation. Upstairs staging now has bedroom and study plates with beat-based presentation cues.
- Amanda has paired transparent seated and standing portraits. In the first-night scene she occupies the fixed slot, while voices on the phone use the transcript.
- At compact widths the transcript shows speaker icons for fixed-slot characters as well as overflow speakers. Desktop keeps icons for overflow speakers.
- Edge verified the four installed rooms in the built game at 1600 x 900 and the compact Blue Room at 390 x 844. Livia's chair edge is still visible in the seated master. The right-slot portraits remain mirrored in these rooms.

## Minister briefings and Codex
- Installed the Blue Room night variant, Treasury and Justice offices, and the Planning model room. Fontes, Salgado and Marne have matching seated and standing transparent masters.
- The map Codex lists people from completed scenes using existing cast metadata and roles. It has portrait crops, initials when a portrait is unavailable, and search by name or role.
- Edge checked the four room presets at 1600 x 900 and Codex search at 390 x 844.

## Cabinet, reports and residence staging
- Dara, Kaval, Voss, Kesht and Aroun have seated and standing masters. Installed background plates for the hospital corridor, university hall, palace courtyard, intelligence office, Congress office and Vila Tamarin kitchen.
- First Night switches between the lounge, study and upstairs room, with cast changes keyed to scene beats. Staged telephone beats keep Amanda offstage after her departure. The current playable phone call retains Amanda while she is still in the room.
- Official map reports use the national arms, paper typography and viewport-aware sizing. Notes, reactions and incidents retain the dispatch card.
- Edge checked the cabinet briefing and visit backgrounds, the live First Night transition to the study, and a report card at 390 x 844.

## Congress, Vila Tamarin and the tablet
- Installed paired portraits for Lessa, Avros, Celia and Marco. The Congress gallery, residence garden and port authority office are available in playable scenes.
- Newspaper outlet tabs support arrow keys, Home and End, and announce the current reading panel. Edge checked tab selection and focus in the five-outlet game edition at 390 x 844.


## UI and image integration status
- Transcript presentation, numbered inline choices, silent skippable word reveal, same-speaker grouping, overflow icons, compact-width speaker circles, scrollback and room staging are in the game.
- The national tablet uses the current news edition. Outlet tabs support keyboard navigation, an announced reading panel and a compact-width layout. Existing official budget and debt screens and report cards carry national letterhead. The vote remains an analytical screen.
- Room and portrait assets use public/backgrounds/<background-id>.webp and public/portraits/<portrait-id>-<seated|standing>.png. Scene background and portraits fields select the room and fixed participants. The presentation layer chooses seated/standing poses and right-slot orientation without changing scene choices or effects. Missing portrait masters fall back to the legacy portrait-id.png; missing environment art falls back to the game map.
- The searchable Codex uses cast members from completed scenes and portrait masters. The compact map HUD, persistent controls and actions use the approved emerald, ivory and brass palette. There is no on-screen agenda.

## Interface system
- Keep Great Project files available on Lara's desk in practical yellow document folders. Use a reusable cover sheet with the project status, approved scope, contractor, financing, payments still due and next milestone where applicable. Let the player page through the available records. Completed projects remain consultable. Use the established official paper treatment for the contents.
- Official decision documents use short labels, clear choices and relevant financial figures. Scenes establish what the choices mean. Keep tooltips sparse and simulation modifiers internal. The budget simulation uses pageable working papers after Fontes's introduction. The binding budget is a desk encounter accessed through a formal green case beside the tablet. It opens clean official pages with a standalone reading view and a signature action. See [the budget interaction in narrative canon](story/NARRATIVE-CANON.md#how-lara-reads-and-signs-the-budget).
- Use deep emerald for persistent control surfaces, warm ivory for reading and decision surfaces, and restrained brass for selected, required or primary states. Keep danger red reserved for crises and harmful outcomes. Use Source Serif 4 for titles and Inter for compact controls and data.
- Keep a fixed paper turn report, Menu, Actions and End Turn available on the player screen; the report carries national arms, chapter/date and current resources. Give End Turn a distinctive tactile control; put outstanding required matters in its tooltip instead of a separate message, and do not show an Agenda. Keep game menus clear and organized with labeled sections and compact icon-led rows. At compact widths, retain every persistent control and resource; rearrange them into deliberate rows and let long panels scroll.
- Region and foreign-area map targets are keyboard-operable. Never add generic rectangular focus or selection outlines. Region feedback follows the actual SVG boundary; other controls use shape, color or surface changes without an outer box. Focus, hover, selection, targeting validity and unavailable state must remain visually distinct. Scene pins keep their type glyph, brass ring for required scenes, and red only for crisis status.
- Menus and modal choices announce themselves to assistive technology, move focus into the open panel, keep keyboard focus inside, close with Escape, and return focus when dismissed. Toggle choices expose their selected state.
- The presidential tablet should read as a consumer device: rounded 3D hardware, a glass screen, a national flag or arms wallpaper and a familiar home screen of app icons. Open each app inside the device with a short system-style transition and a clear route back Home. The tablet remains open at the last-used app/page while resting on the wood; mirror the actual device screen inside the same physical bezel and omit a label beneath it. Its opened view returns to that same screen state. News preserves newspaper mastheads and outlet selection. Social is a vertically scrolling timeline attributed to real publication names from the current edition. Do not invent account holders, replies, reactions or engagement counts. Reports opens an existing official report and marks it read. Home gives News, Social, Codex and Reports a clear icon-based entry point. Plan an introductory tutorial for discovering the tablet later.

## Design review decisions (G-01 — 2026-11-27)
- **Desk composition:** keep the bare timber on the right quiet. The resting consumer tablet is the only loose device there; no added folders, phone, nameplate or decorative clutter. The turn ledger is fixed player HUD stationery, never a paper prop placed on the table.
- **Map markers:** use compact, location-anchored enamel/brass tokens with readable category glyphs and distinct states. Red remains reserved for crises and harmful outcomes. Do not rely on color alone; avoid covering city and region labels. When several matters share a location, fan or cluster them around that location. Geographic selection follows the exact region/country contour, never a generic rectangle.
- **End Turn:** keep it fixed and tactile as part of the desk frame. Its blocked state must remain legible and clearly unavailable rather than fading into a low-contrast ghost. Put outstanding matter counts and the reason only in the button tooltip/accessibility label; never add a separate visible badge.
- **Screen targets:** prioritize desktop and a compact PC/Steam Deck baseline of 1280×800. Smaller widths should remain usable, with the ledger, tablet and controls deliberately arranged so they do not obscure the map; phone layout is a fallback rather than the art-direction target.
- **Dialogue occlusion:** preserve clean transparent character masters. Use room-specific foreground furniture layers (chair backs, table edges) when a seated character should sit behind an object; do not bake arbitrary room furniture into reusable portraits. Keep equal participant lighting and do not alter story content or scene effects.
- **Lara portrait:** do not generate her layered wardrobe/pose set until the author approves a base face. Preserve the current candidate as a candidate.

## Author feedback addendum (2026-11-27)
- Menu and Actions belong on the green leather border as integrated, tactile lettering/controls. Avoid generic detached rectangles.
- Preserve the fixed presidential paper ledger and its Office of the Presidency identity. Set resource numerals in a restrained, legible handwritten style, like the president's own turn annotations; keep supporting labels, chapter and date formal.
- The resting tablet shows the same app and page left open on the physical device. Remove the white home-indicator line beneath it. Design the News, Social, Codex and Reports interiors as real, app-specific screens rather than interchangeable cards. Social uses a familiar vertical short-post timeline and may show inline photography only when content/art exists; do not invent accounts, reactions, engagement counts or narrative mechanics.
- Remove the ARVANE title at the top edge of the map. Make the atlas and its sea one coherent digital surface inside the table's actual glass opening; the geographic painting must not read as an opaque rectangular print floating on leather. Preserve the fitted glass frame and fill the screen beyond the continent with matching painted sea.
- Map tokens should be tactile, distinctive location markers with recognizable silhouettes and designed material, not bare circles with a letter or generic glyph. Anchor them to cities/locations and protect nearby labels. Keep the map's actual region contours as the only geographic selection outline.

## Off-map foreign tokens and cartographic labels (2026-11-28)

- Represent countries outside the drawn map with small, tactile 3D flag pins. Keep on-map countries selectable by their actual land geometry; do not put extra pins on top of all territories.
- Use one shared brass/pennant hardware treatment. The authored national flag supplies identity; do not add country initials or invented animal/object emblems.
- The foreign-country pages currently do not define the Arennian Federation or Zharan flags. Do not derive them from real-world flags; create country-specific flag faces only after their world-art decisions are approved.
- Set country names directly on the map in an unboxed cartographic serif small-cap style with restrained tracking, warm muted ivory ink and a subtle dark map-colored edge. Vary placement and modest scale with each territory so names feel placed in the landscape rather than floating as identical labels. Keep the Kunasai/region zoom hierarchy and protect city names, rivers, pins and borders.
- Full implementation brief: `docs/design/G-11-offmap-flag-tokens-and-country-labels.md`.

## Seated dialogue portraits — FINAL (author, confirmed to Claude at ~02:40 and ~03:45 UTC; reiterated in this chat after his 03:50 UTC log entry on 2026-11-28; exact chat timestamp unavailable)
- Seated figures must fill most of the page height and read as prominent foreground actors; they must not appear low or occupy only about half the page. Size and position them against the full viewport, not only the dialogue stage: put the top of the head about 6–7% down from the viewport edge, with clear space below the top bar, and let the lower body crop naturally behind the dialogue area if needed. The room is ambience only. Do NOT lower them.
- The right-slot figure always faces inward. Matching room chairs and overlays are unnecessary. If the enlarged seated pose needs support, a simple chair belonging to that character is acceptable; do not let it reduce the figure's size or height.
- The author's latest wording emphasized putting them “way, way upper” and keeping the right-hand side mirrored toward the centre. Any earlier “lower seated figures” note elsewhere is superseded.



## Close-scale city art (author direction, 2026-12-02)

At the close Kunasai-focused scale, major cities already established in game canon may appear as small painted city illustrations integrated into the map. They are decorative landscape art only: no hit target, selection state, event glyph, or added interaction. Show them only at this close scale, not on the continental overview. Foreign countries recede to a muted grey treatment in this view and are not selectable. Use only existing city names and locations; do not invent lore or mechanics. Prepare the map candidate with these elements for author review before integrating it into the game.



## River treatment approval (author, 2026-12-02)

The author approved the revised blue strategic map's river treatment: preserve the broad position and direction of the purple guide courses, but render them as naturally winding, valley-following waterways with varied width and subdued blue/cyan tones that integrate with the relief. The purple markup itself is never part of the art. Approval applies to the river treatment only; city illustrations and corrected borders remain in the map-art review candidate before installation.

## Social timeline · 8 December 2026

Keep the tablet’s dark green, single-column feed. Personal accounts use circular painted portraits for every speaker, including replies, readable handles and short Inter captions. A slim vertical line connects a reply to its parent. Occasional wide, rounded pictures of familiar places and personal snapshots sit under the caption. Only a publication post links to an article.

## Renata Salgado · 9 December 2026

Renata's new Codex portrait depicts her Japanese ancestry. Use the same face in seated scenes, including the silver-streaked bob, gold earrings, ivory blouse and navy jacket.

## Cast framing and continuity · 12 December 2026

Use the standing cabinet portraits to judge scale. Compare the face, shoulders, hands and visible thigh at equal display height. Keep extended hands within the silhouette frame. Choose a standing gesture and eyeline that suit each person's work and the scene. Preserve natural differences in build and height.

Kesht's standing portrait defines his seated likeness. Martin Works uses the former Kesht design in both poses. Renata keeps her December likeness and seated portrait. Fontes is the framing reference. Voss sits upright with his feet planted. Solano has a broad, clean-shaven face and close-cropped greying hair. Arturo Trembolo keeps his existing physique and face at cabinet scale.



## Scene reading and character presence (9 December 2026)

Personal names in the scene transcript use muted emerald ink. Their hover or focus card contains the portrait, role and party affiliation when applicable. The Blue Room sets the desktop scale with two principal figures and eight small portraits alternating along the margins, starting on the right. Smaller groups occupy the middle positions. Compact screens use a scrollable portrait row above the transcript. A character without portrait art keeps a text speaker label.

## Late cosmetic pass

- Coffee mug reward. If Lara accepts coffee at every opportunity during a playthrough, award an achievement and unlock a coffee mug the player can choose to display on the presidential desk in later playthroughs. Design and implement this near the end of the cosmetic pass.

## Opening orientation · 12 December 2026

Use Lara’s existing official standing portrait for her Codex entry and character card. During the opening orientation, place Amanda on the left of the map and her dialogue in a dedicated lower caption band. Illuminate the map markers and the turn ledger in place.

## Treasury book · 13 December 2026

Use the open green desk case with two ivory leaves. Set official headings in Source Serif 4 beneath the arms of Kunasai. Write the minister, initiatives and spending options in blue Caveat. Mark the chosen line with a tick and circle its amount. Stack the leaves on small screens.

The closed Treasury book is vertical. Its desk miniature mirrors the cover or the open spread. Vary ink and slant subtly for the ministers while keeping the presidential entries consistent.

## 2026-12-13 · Campaign documents

Use the inland chamber and an emerald bench ledger for Senate business. Set floor actions in serif type. Open motions on official paper. Keep the atlas border and heading stationary and scroll only the contents with the brass indicator. Use pale marble on the central dialogue column. Pair Treasury stationery with a desk calculator. Each great project has two technical drawings and one survey image inside the manila folder. Election night uses a dark KTV map and candidate totals.
