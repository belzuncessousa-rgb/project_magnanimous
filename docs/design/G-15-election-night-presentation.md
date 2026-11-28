# G-15 — Election-night presentation proposal

**Status: proposal for author review.** This is a presentation concept only; it does not define election mechanics, outcomes, candidate data or scene text.

## Recommendation

Present the election as a live television broadcast inside the election-night room. Use the room's television as the visual anchor, not a ballot form or a separate floating results window. The broadcast should feel like a restrained, contemporary national news graphic shown in the presidential residence. Keep the main dialogue and the large foreground characters in control of the scene; the television is contextual evidence in the room.

This recommendation draws on the current election-night outline in [P6-S3 Election Event](https://app.notion.com/p/36710ad02158813a8a9bdf72d5fcc880), which places the President in the Planalto study with the television on and returns arriving through the night. That Notion page was last edited on 2026-05-21. The current repo's [NARRATIVE-CANON.md](../story/NARRATIVE-CANON.md) and [PRODUCTION-ROADMAP.md](../story/production/PRODUCTION-ROADMAP.md) remain authoritative; the narrative track must confirm the study/television staging still applies before screen art is made.

## Presentation states

Bind these states to authored scene beats and result data only; do not create new polling or vote mechanics.

1. **Returns arriving:** a quiet broadcast slate with the election-night date/time and the currently reporting place only if it is named in the active scene. Use a neutral “reporting” treatment; do not invent percentages, turnout or a channel brand.
2. **The result takes shape:** when the authored scene says the room understands the direction, shift to a restrained leading/projected state only if the existing scene data supports it. Do not reveal the final outcome before the narrative's final-broadcast beat.
3. **Final result:** show the authored outcome and candidate/successor identity. Show vote shares or counts only if the narrative data provides them. If the authored content contains only the outcome, present the outcome cleanly without fabricated precision.

Do not build player controls into the television. It is a set detail and an authored visual transition, not an interactive election simulator.

## Visual language

- Use the established deep emerald, dark ink, warm ivory and restrained brass palette. Reserve red for crisis or harmful outcomes.
- Use Source Serif 4 for the broadcast headline and Inter for compact data.
- Reuse the game's existing Kunasai map geometry for regional returns if the narrative supplies regional data. Do not repaint the geography, invent boundaries or create a second map style.
- Prefer clear typographic hierarchy and one simple status treatment over dashboard charts. No gradients, neon, animated tickers or glossy sci-fi overlays.
- Keep the display legible at its in-scene television size without competing with the dialogue column or portraits.
- Add no real-world broadcaster marks, invented channel names, campaign logos, candidate portraits or fictional poll numbers.

## Art and implementation needs

- First verify the final election room/background and the exact visible television screen aperture against the current story production file and existing room art.
- If an existing television prop is present, do not replace the room plate. Claude can render the data-driven broadcast insert in the existing screen bounds; ChatGPT can supply a subtle broadcast-surface texture only if the room art needs it.
- If no usable television screen exists in the approved room art, return to the author with the mismatch before making or replacing an environment plate.
- Any displayed text, region return order, candidate name, and result value must come from the final authored scene/data. Scene IDs, flags, result formulas and state effects remain owned by the narrative/mechanics track.

## Approval gate

The author should confirm the television broadcast as the form and the narrative track should confirm the room staging. After that, Claude can implement the in-scene display and capture it at 1600×900 and 1280×800. No election UI implementation or new art is approved by this proposal alone.
