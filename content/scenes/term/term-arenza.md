---
id: term-arenza
title: "Terms with Arenza"
kind: briefing
location: arenza
required: false
scheduled: true
when: "done.p2-arguedas || flag.arenza_visit_missed"
background: president-office
portraits: [arguedas, aroun]
chapter: 6
turn: 3
---

⚙️ The price of equals (foreign-regional dossier, CHANGE 4; merged plan 6.3: made reachable, with a cold face when `np_seed == 0`). President Tomás Arguedas of Arenza proposed a joint trade and customs commission at the state dinner of 3.2. Two faces. Warm (`np_seed >= 1`: Lara took the proposal up): Arguedas has come back with the text, and it has a price, a quota for Arenzan cattle that Tapira's growers will not thank her for; Aroun carries their letter. Cold (`np_seed == 0`: she let it pass, or never went to the dinner): the commission is going ahead with Vassel and without Kunasai; Aroun reports it, and Arguedas, by telephone, reopens the door once, for the customs article only. This is the first real bargaining between neighbours who are also rivals. Tone: businesslike. Art: placeholder background.
⚙️ Earlier decisions answered for: the dinner (`np_seed`, `arenza_visit_missed`, `arenza_scope`), and Tapira's place in the term (the growers' letter is addressed to the president who did or did not give them the railway: `project.4`).
⚙️ Decision: `arenza_terms` = signed / narrow / revision / held, and `arenza_cattle_quota` with the full signature. Who answers for it: Tapira's growers and the Capital Party at once (small), the Arenzan delegation and the customs house at 7.1 and 7.2, the charter at 7.2 (full terms only), the export order (shared departures), the Tarev crossings if they close (only a president with the regional table can ask the neighbours to speak), the regional line of the final address. No compass mark: a treaty with a neighbour of equal size leans on no axis by itself. Leaving the draft unsigned is a complete answer.

## opening

`[if: !(flag.np_seed >= 1)]` `→ cold`

> **Tomás Arguedas:** "Our commission can put the first agreed procedure into use. If you want obligations beyond that, my government has to see the text."

> **Tomás Arguedas:** "There is one thing my government needs in return. A quota for Arenzan cattle at your southern customs posts. Without it I cannot take the rest to my Congress."

> **Celeste Aroun:** "I have a letter from Tapira's cattle growers. They have heard about the quota. It is a short letter."

> `[if: flag.project.4]` **Celeste Aroun:** "They remind you that they waited for the railway and were promised markets, not competitors."

1. **"Leave the draft unsigned."** `[flag: arenza_terms = held]`
   ↳ > **Tomás Arguedas:** "Then our commission begins with Vassel. There will be a chair for Kunasai. I cannot say for how long."
2. **"Sign the shared operating arrangements."** `[show if: flag.arenza_scope != 'trade']` `[flag: arenza_terms = signed]` `[flag: arenza_cattle_quota = true]` `[arenza relation +3]` `[approval_rv -1 @ tapira]` `[cp opinion_rv -1]`
   ↳ > **Tomás Arguedas:** "I’ll send the start notice to both offices."
3. **"Sign the customs article only. No quota, no charter."** `[flag: arenza_terms = narrow]` `[arenza relation +1]`
   ↳ > **Tomás Arguedas:** "One article. Our customs officers will share a shed and nothing else. It is a beginning; I will call it that at home."
4. **"Ask for narrower terms."** `[flag: arenza_terms = revision]`
   ↳ > **Tomás Arguedas:** "Mark the provision you can keep. I’ll carry that wording home."

→ END

## cold | Without Kunasai

Celeste Aroun brings the news herself. The Arenzan embassy sent it as a courtesy, a day before the newspapers.

> **Celeste Aroun:** "Arenza and Vassel sign their customs commission next month. We were invited at the dinner two years ago and never answered. They have stopped waiting."

> **Celeste Aroun:** "President Arguedas telephoned me this morning. He says the offer did not expire. He can still add a third signature to the customs article. Not to the rest; the rest was drafted without us."

1. **"Leave it. Kunasai was not at the table and will not pretend it was."** `[flag: arenza_terms = held]`
   ↳ > **Celeste Aroun:** "I'll thank him for the call. Our lorries will queue at a border where theirs no longer do."
2. **"Sign the customs article. Late is better than absent."** `[flag: arenza_terms = narrow]` `[arenza relation +1]` `[aroun loyalty +1]`
   ↳ > **Celeste Aroun:** "I'll tell him today. He will be gracious about it, which is its own kind of bill."

→ END
