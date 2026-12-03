---
id: region-mognagna-title-report
title: "The Registrar's Return"
kind: briefing
location: mognagna
required: false
when: "flag.mognagna_title_resolution || flag.mognagna_title == 'held' || flag.coronel_pact || (done.p2-dry-season && !done.region-mognagna-land-register)"
background: president-office
portraits: [arruda]
chapter: 7
turn: 3
---

## opening

⚙️ The land question in Mognagna comes back once more (labour dossier `region-mognagna-occupation`, folded in here by draft 2 D: the report opens on the occupation's gate too, and a registry hearing ordered here is resolved in the same scene). Forty families of Bento Arruda's Landless Workers' Front have planted beans on a fallow corner of the estate after the register held their claim, left the estate out, or was never opened. The estate's foreman wants them out before the harvest. Arruda wants a title, not sympathy. A justice officer and a state police commander wait for an instruction. Earlier decisions answered for: the land register at 6.3 (`mognagna_title` = hearings / voluntary / held; `coronel_pact`), the dry season of 3.2, and the Justice programme against land fraud (`initiative.judicial`). `occupation` = left / evicted / hearing / settled. Later: the Mognagna stop (8.2), the Vanguard at the nomination (it reads `evicted`), the epilogue. Leaving it to the state police is a complete answer and moves nothing. The eviction and the purchase are real decisions and carry a compass mark each; they close the land question, they do not open a new one.

`[if: flag.occupation || !(flag.mognagna_title == 'held' || flag.coronel_pact || (done.p2-dry-season && !done.region-mognagna-land-register))]` `→ registrar`

The justice officer meets you at the district office with a photograph: a row of tents along a fence, and behind them a field somebody has planted.

> **Justice officer:** "Forty families, Madam President. They went in at night three weeks ago. The estate's foreman has telephoned every day. He wants them off before the beans are ready, because after a harvest the law treats them differently."

> **Bento Arruda:** "The corner has been fallow for eleven years. We asked the register for it and the register did nothing. So we planted it."

> `[if: flag.coronel_pact]` **Bento Arruda:** "And you left his estate out of the docket in exchange for his water trucks. My people drink his water too. They know what it cost."

> **Police commander:** "I have the men to clear it in a morning. I would like the order in writing, and I would like it to be yours and not the Governor's."

Arruda asks the officer to turn the photograph round. He puts a finger on a pale strip of ground between the tents and the beans.

> **Bento Arruda:** "That's where the children walk to the road for school. The foreman put his chain across it yesterday. I need to go back with something I can tell their parents this afternoon."

> **Lara:** "Did he give them another way out?"

> **Justice officer:** "Through the gate by his house. He opens it at seven. School starts at seven."

The commander takes the photograph and looks at the gate. Arruda keeps his hand on the table until the commander gives the print back.

1. **"Leave it to the state police and the Governor."** `[flag: occupation = left]` `→ registrar`
   ↳ > **Bento Arruda:** "Then Porper decides, and we both know how. The Voice already has the photograph."
2. **"Clear it. The law is the law."** `[flag: occupation = evicted]` `[stability +1 @ mognagna]` `[landless opinion -3]` `[cv opinion -2]` `[flag: path_harden += 1]` `[+1 FORCE]` `→ registrar`
   ↳ > **Police commander:** "Thursday at first light. I will send you the report before noon."
3. **"Open a registry hearing for that corner, today."** `[show if: flag.initiative.judicial]` `[cost: 6 FC]` `[flag: occupation = hearing]` `[flag: mognagna_title_resolution = heard]` `[landless opinion +1]` `[opp opinion -1]` `→ registrar`
   ↳ > **Justice officer:** "The panel sits in this building. I can have it on the docket this afternoon, with the three files that were already waiting."
4. **"The Republic buys the corner and settles them on it."** `[cost: 10 FC]` `[flag: occupation = settled]` `[landless opinion +2]` `[cp opinion -1]` `[household +4 @ mognagna]` `[+1 WELF]` `→ registrar`
   ↳ > **Bento Arruda:** "Forty titles. I will read the names out myself, if you will let me."

## registrar

`[if: !flag.mognagna_title_resolution]` `→ END`

The registrar places the three files beside the old map. Copies of the households' notices are in sealed envelopes.

> `[if: flag.mognagna_title_resolution == 'heard']` **Registrar:** "The panel accepted the older survey at the crossing. The corrected boundary is in force, and both parties have the date they can seek review by. It turned down the second title claim. Those receipts establish rent payments. The household's existing tenancy is still recorded. The panel has left the third parcel open because it cannot require a sale."

> `[if: flag.mognagna_title_resolution == 'registered']` **Registrar:** "The signatures and payment checked out. The third plot went into the buyer's name today. The crossing and the receipts claim stayed on their earlier docket."

> `[if: flag.mognagna_title_resolution == 'held']` **Registrar:** "All three receipts are on file. The old register still governs the holdings. I can give each applicant the ordinary filing dates."

1. **"Publish the permitted findings and the review procedure."** `[show if: flag.mognagna_title_resolution != 'held']` `[flag: mognagna_title_report = published]` `→ service`
   ↳ The registrar posts the procedure and a summary at the district office. The file with the households' details stays at the registry.
2. **"Ask Justice for a separate estimate for the remaining claims."** `[flag: mognagna_title_report = review]` `→ service`
   ↳ The officer puts the unfinished docket on the next estimates list. She sends the ordinary filing dates to the households in the meantime.
3. **"Give each household its written update."** `[flag: mognagna_title_report = filed]` `→ service`
   ↳ The registrar sends each household the notice or receipt for its own file.

## service

`[if: flag.mognagna_title_resolution == 'held']` `→ END`

> **Registrar:** "The household with the confirmed plot has asked to use it on the regular water application. I can send the parcel confirmation to the public counter if the household agrees."

> `[if: flag.mognagna_route == 'municipal' || flag.mognagna_route == 'state' || flag.mognagna_route == 'shared']` **Registrar:** "The public operators can check the address against the next run. They have room for one more collection on this route."

> `[if: flag.mognagna_route == 'current' || flag.mognagna_route == 'review']` **Registrar:** "The estate still supplies the dispatch list. The district can take the registered address, then someone will have to check whether the next run can include it."

> `[if: !flag.mognagna_route]` **Registrar:** "The district can take the registered address. It has no dispatch date for the household."

1. **"Offer to send their confirmation to the public counter."** `[flag: mognagna_title_water = referred]` `→ END`
   ↳ The engineer obtains the household's consent and gives it a receipt. The dispatch office will answer on the next list.
2. **"Give the household a copy so it can decide whether to file."** `[flag: mognagna_title_water = private_copy]` `→ END`
   ↳ The registrar puts the proof in the household's envelope and addresses it to the claimant.
