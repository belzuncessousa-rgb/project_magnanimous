---
id: p1-great-project
title: "The First Great Project"
kind: briefing
location: capital
required: true
scheduled: true
background: president-office
portraits: [marne, fontes]
chapter: 1
turn: 3
---

⚙️ The one decision of chapter 1 that costs real money later, and the answer to "who will you be?" in works. A priority, not an order: the price, the contractor and who runs it come at 3.1 and 3.3. Marne wants to build; Fontes wants a payment schedule he can keep. Each reply says what the choice changes for people: the mine and the railway are about output, the sanitation works about how people live. Earlier decision answered for: the three pitches at Planning. Who answers for this one: Marne and Fontes at 3.1 (`p2-contractor`); Iracema Tuyú (`p2-site-taua`), the Tapira producers (`p2-site-rail`) or the Tamarin residents (`p2-site-tamarin`) at 3.1; Marco in his kitchen ("the pipe is still where it was", `p2-celia`, `p3-marco`); the signature page at 3.3. Compass: none here. A priority is not yet a direction: who owns the works moves ECON at the award (3.3). The sanitation works would be +1 WELF; it is left unmarked for now because one point on this choice moves the first budget vote and the constitutional counts, which were calibrated without it (see `_COMPASS-COVERAGE.md`). The engine keeps `project.<id>` = selected / held / awarded / operating in step with this flag (src/game/course.ts). Not built: the optional second order of the great-projects dossier (`great_project3`); it needs the award slots generalised in the engine first.

## opening

Marne spreads the appraisals across the table. Fontes leaves the payment schedule beside them.

> **Tobias Marne:** "We can give an office a priority today. The work order comes when the price, access and financing are settled."

1. **"Develop the rare earths in Ibira."** `[flag: great_project = 1]`
   ↳ > **Tobias Marne:** "The survey can tell us where the work could begin. It can’t tell us what the communities will agree to."
   ↳ > **Alexander Fontes:** "It is the one that can pay for itself. Until it opens, the people who see a difference live in Ibira."
2. **"Develop the national railway."** `[flag: great_project = 4]`
   ↳ > **Tobias Marne:** "The junction can come into use ahead of the full line. We still need a route the local offices can act on."
   ↳ > **Alexander Fontes:** "It pays back slowly and to many people. The producers along the line will notice first."
3. **"Finish the housing and sanitation works."** `[flag: great_project = 6]`
   ↳ > **Tobias Marne:** "The survey lists the streets that can be connected first. The contract still has to cover that work."
   ↳ > **Alexander Fontes:** "It will not show in the output figures. It will show on the hills above Katanaí."
4. **"Leave the capital uncommitted."** `[flag: great_project = 0]`
   ↳ > **Alexander Fontes:** "I’ll keep the estimates. No one can order work against them."
