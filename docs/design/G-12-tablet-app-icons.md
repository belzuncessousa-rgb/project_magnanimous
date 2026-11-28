# G-12 — Tablet app object icons

## Direction

Make the four apps feel like distinct tools on a premium consumer tablet, not four government-dashboard tiles. Use recognizable small three-dimensional objects floating directly over the tablet wallpaper. The wallpaper remains the anchor; the icons should read as carefully crafted objects.

## Art contract

Create four transparent SVG illustrations at `public/tablet/apps/{news,social,codex,reports}.svg`. **Do not draw a rounded-square tile, button, badge, or outer frame.** Use a shared light direction, soft natural contact shadow, tactile paper/leather/brass, and the game's emerald/ivory palette. No red except crisis content; no words, letters, initials, emoji, flags, people, or external dependencies. The full object should read at the 60 px home size and remain recognizable in the smaller app bar.

- News: folded broadsheet with a dark emerald masthead band and fine newspaper columns.
- Social: two offset short-post sheets; the front post has a small landscape photo window, speech tail and a few text strokes.
- Codex: an open reference book with an embossed emerald cover, visible warm pages, brass spine and bookmark.
- Reports: a clipped executive folio with emerald binding, ivory paper and a small brass fastener.

Keep each silhouette distinct. Surface detail should support the object's read rather than turn into decoration. The icon image itself supplies depth; CSS may add a restrained drop shadow but no square backing.

## Integration and review

C-26 replaces the stock symbols on both home tiles and app bars while preserving labels, counts, accessible names, app behavior and current app state. Keep the existing touch targets and selected/focus feedback, but do not add a visible rectangular selection frame. The object should supply the visual identity; the app name remains the clear text label.

Capture the home screen at 1280×800 and 1600×900, plus one app bar at native size. Check that all four objects remain distinct at both sizes and that the tablet wallpaper stays the visual anchor.
