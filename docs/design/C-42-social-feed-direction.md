# C-42 — Social app microblog presentation

## Goal

Make the existing Social app read immediately as a familiar, vertical microblog timeline inside the presidential tablet. This task is visual and presentational only: it uses the current newspaper edition and preserves all existing routes and content.

## Source and content limits

- The current edition remains the only source of posts. Keep each publication's existing mark and name, edition date, article headline, and excerpt.
- Do not invent account holders, handles, posts, photographs, replies, reactions, view counts, likes, or engagement metrics.
- Show an inline image only if an authored article already provides a vetted image asset and a data field that associates it with that article.
- Keep the existing “Read in the paper” route into the corresponding News article. No new mechanics or narrative flags.

## Visual direction

- Keep the app inside the existing tablet glass and retain the current app bar, device controls, dark emerald-black palette, ivory text, and restrained mint accent.
- Make the timeline feel like a live social stream, not a newspaper index. Each item is a compact post: publication avatar at left; publication name and edition date on the first line; headline as the primary post text; short excerpt directly below; a quiet inline “Read in the paper” link at the end.
- Keep post rows unboxed. Use generous but consistent vertical rhythm and a single hairline divider between posts. No card rectangles or heavy fills.
- Keep the publication mark visually tied to the publication name. Use the existing SVG mark, with the publication name as the accessible identity and the image decorative.
- On narrow screens, let excerpts wrap naturally, preserve the avatar/name alignment, and avoid horizontal scrolling or clipped links.

## States and accessibility

- Keyboard focus is a shape/color change or underline on the text link, never a generic rectangular outline around the post.
- The publication name, date, headline, excerpt and link remain readable at 1280×800 and 1600×900. Check 390×844 as a compact fallback.
- If an article has no excerpt, collapse the excerpt spacing rather than showing placeholder copy. If an edition has no articles, retain a quiet empty state.

## Review evidence

Post captures of the Social app at 1280×800 and 1600×900, plus 390×844 if practical. Verify that outlet marks load, articles open in News, keyboard focus is visible, and existing edition text remains unchanged.
