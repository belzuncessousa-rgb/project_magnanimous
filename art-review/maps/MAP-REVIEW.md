# Project Magnanimous map review

Status: art and frontier proposal for review only. No game map or production code was changed in this branch. `arvane-terrain-frontier-v2.png` is the latest near-final terrain candidate. `arvane-frontier-overlay-review.jpg` and `frontier-proposal.geojson` are approximate traces from the author's markup, not approved borders.

## Author feedback captured

- Keep the continent's established overall silhouette and portrait framing. The continental view should show Arvain through the canal/southern neck, with water beyond the drawn land.
- Keep one underlying world art for continent and Kunasai views. The continent view shows national borders with Kunasai as one country; the Kunasai view reveals its internal regions and should support deeper zoom detail.
- Plains in central Mognagna and Tapira are open and mostly level. Remove scattered bush-like clumps from plains. Keep rainforest to the south and extending to the strait.
- Concentrate the eastern mountain chain into a narrow, organic frontier range and shift it west toward the Kunasai/eastern-country boundary. Add only small hills between Mondrath and Kunasai.
- The eastern range should help mark the borders between Kunasai and Tarev, Orvane, Arenza, and Selvara; rainforest can continue east through Selvara.
- The yellow marked region is Mognagna's sertão: semi-arid dry grassland and scrub, not a full desert. The orange marked area is a narrow true-desert strip that should connect the western sea to the rainforest, separating those biomes and creating a plausible frontier.
- Blue hand-drawn marks indicate rivers and should be rendered as natural waterways integrated into the terrain. Red marks indicate rough international frontiers; black marks indicate rough internal Kunasai divisions. Do not invent straight-line/Voronoi divisions. Treat all hand-drawn routes as approximate until the author approves the overlay.
- Country borders must form closed divisions that meet another border or the sea, with no unassigned land. Arenza should be the largest foreign country; Tarev should be smaller than Arenza; Vassel should be compressed against the western coast. Veldmoor should fill the northern strip. The author suggested expanding Ibira and/or Mognagna into Vassel.
- On the Kunasai close map, cities should be small, painted into the terrain, and revealed in more detail at a deeper zoom rather than occupying a large share of the regional view.

## Country placement recognized from the sketch

Mondrath northwest; Veldmoor at the northern tip; Tarev northeast; Kunasai central; Vassel west; Orvane east; Cabral southwest; Arenza southeast; Selvara farther south/east; Torreval in the southern funnel.

## Open map questions visible in the sketch

- The red west/southwest route appears to add a Vassel–Cabral border absent from the current map data.
- The black marks do not clearly show a Mognagna–Tapira divider, if those remain separate internal regions.
- The red/blue traces overlap near Veldmoor/Tarev; blue is interpreted as river and red as frontier.
- Several frontier strokes are still open or ambiguous. The GeoJSON is only a tracing aid and must not be installed as final geometry without review.

## Files

- `arvane-terrain-frontier-v2.png`: latest clean map art: narrow west-shifted frontier mountains, integrated rivers, open plains, Mognagna sertão, and sea-to-rainforest desert strip.
- `arvane-frontier-overlay-review.png`: same terrain with traced red international and black Kunasai internal routes and country labels.
- `frontier-proposal.geojson`: approximate traced paths in the game's map viewBox coordinates.
- `arvane-terrain-frontier-v1.jpg`, `arvane-terrain-for-border-markup.jpg`, `arvane-blue-candidate-v5.jpg`, and `arvane-blue-candidate-v4.jpg`: earlier terrain drafts, compressed for convenient review.
- `kunasai-detail-small-cities.jpg`: regional detail art with smaller integrated settlements.
- `arvane-frontier-overlay-review.jpg`: compressed copy of the overlay for convenient review; the latest terrain base and GeoJSON remain lossless.

