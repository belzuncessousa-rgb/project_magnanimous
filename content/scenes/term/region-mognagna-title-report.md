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

At the district office, the justice officer spreads a photograph on the table. There are tents along a fence. Beyond them, the beans are up in short rows.

> **Justice officer:** "Forty families, Madam President. They went in three weeks ago. The foreman calls every morning. He wants them out before they can bring in the beans. He keeps asking whether the families will have a right to come back for the crop if we move them."

> **Bento Arruda:** "I checked at the registry. Nobody had planted that corner for eleven years. I've been asking for a hearing and I still can't give the families a date."

> `[if: flag.coronel_pact]` **Bento Arruda:** "You left his estate out of the docket in exchange for the trucks. I've stood with people from those tents waiting for water from Almeida. After the truck leaves they still have to ask him if they can stay."

> **Police commander:** "If you order a clearance, I'd need it in writing from your office."

Arruda asks the officer to turn the photograph round. He puts a finger on a pale strip of ground between the tents and the beans.

> **Bento Arruda:** "That's where the children walk to the road for school. The foreman put his chain across it yesterday. I need to go back with something I can tell their parents this afternoon."

> **Lara:** "Did he give them another way out?"

> **Justice officer:** "Through the gate by his house. He opens it at seven. School starts at seven."

The commander takes the photograph and looks at the gate. Arruda keeps his hand on the table until the commander gives the print back.

1. **"Leave it to the state police and the Governor."** `[flag: occupation = left]` `→ registrar`
   ↳ > **Bento Arruda:** "Then Porper decides. I'll go back to tell the parents whose office they can ask. The Voice already has a copy of the photograph."
2. **"Clear it. The law is the law."** `[flag: occupation = evicted]` `[stability +1 @ mognagna]` `[landless opinion -3]` `[cv opinion -2]` `[flag: path_harden += 1]` `[+1 FORCE]` `→ registrar`
   ↳ > **Police commander:** "I'll send the clearance order to the district office. The foreman will hear from us."
3. **"Open a registry hearing for that corner, today."** `[show if: flag.initiative.judicial]` `[cost: 6 FC]` `[flag: occupation = hearing]` `[flag: mognagna_title_resolution = heard]` `[landless opinion +1]` `[opp opinion -1]` `→ registrar`
   ↳ > **Justice officer:** "The panel sits in this building. I can docket the claim this afternoon. I'll give each side the date and tell them what papers to bring."
4. **"The Republic buys the corner and settles them on it."** `[cost: 10 FC]` `[flag: occupation = settled]` `[landless opinion +2]` `[cp opinion -1]` `[household +4 @ mognagna]` `[+1 WELF]` `→ registrar`
   ↳ > **Bento Arruda:** "I'll bring the names down myself. Tell me when the families can come in to check where their plots will be."

## registrar

> `[if: flag.mognagna_title == 'hearings' && flag.standing.estateTrucks.infrastructure.mognagna < 0 && flag.famine_relief == 1]` **Registrar:** "Almeida withdrew his trucks. Most of the stops are still getting deliveries through the depots you opened during the drought."

> `[if: flag.mognagna_title == 'hearings' && flag.standing.estateTrucks.infrastructure.mognagna < 0 && flag.famine_relief != 1]` **Registrar:** "Almeida withdrew his trucks when we posted the list. The district is alternating deliveries on the longer routes."

> `[if: !flag.mognagna_title_resolution && flag.occupation == 'left']` **Justice officer:** "I'll tell the families the federal office took no action on their claim today. The register still has the old entries."

`[if: !flag.mognagna_title_resolution]` `→ END`

The registrar places the three earlier files beside the old map. She keeps the households' notices in envelopes with their names on the front.

> `[if: flag.mognagna_title_resolution == 'heard']` **Registrar:** "The panel accepted the older survey at the crossing. The corrected boundary is in force. Both parties have the deadline to ask for review. In the second case the receipts proved the rent was paid, so the tenancy stays on record and the claim to ownership was refused. The third parcel is still open. The panel can't order the estate to sell."

> `[if: flag.mognagna_title_resolution == 'registered']` **Registrar:** "The third plot is in the buyer's name. Both sides signed and we verified the payment. The files for the crossing and the rent receipts still need hearings."

> `[if: flag.mognagna_title_resolution == 'held']` **Registrar:** "All three families have receipts. Nothing's changed in the register yet. I can show them how to renew their claims."

1. **"Publish the permitted findings and the review procedure."** `[show if: flag.mognagna_title_resolution != 'held']` `[flag: mognagna_title_report = published]` `→ service`
   ↳ The registrar posts the procedure and a summary at the district office. The file with the households' details stays at the registry.
2. **"Ask Justice for a separate estimate for the remaining claims."** `[flag: mognagna_title_report = review]` `→ service`
   ↳ The officer puts the unfinished docket on the next estimates list. She sends the ordinary filing dates to the households in the meantime.
3. **"Give each household its written update."** `[flag: mognagna_title_report = filed]` `→ service`
   ↳ The registrar sends each household the notice or receipt for its own file.

## service

`[if: flag.mognagna_title_resolution == 'held']` `→ END`

> **Registrar:** "The household whose plot we confirmed wants to use the address on a water application. I can give them the parcel confirmation. If they want us to send it on, the public counter can take it with their request."

> `[if: flag.mognagna_route == 'municipal' || flag.mognagna_route == 'state' || flag.mognagna_route == 'shared']` **Registrar:** "The public dispatch office has room for another collection on this route. It needs the address on the request before it can put one on the list."

> `[if: flag.mognagna_route == 'current' || flag.mognagna_route == 'review']` **Registrar:** "The estate still sends the list the driver uses. The clerk can take the address at the counter. She'll have to ask dispatch whether it can go on the next list."

> `[if: !flag.mognagna_route]` **Registrar:** "The district can take the registered address. The clerk has no delivery date to give the household."

1. **"Offer to send their confirmation to the public counter."** `[flag: mognagna_title_water = referred]` `→ END`
   ↳ The engineer asks the household and gets its consent. The clerk sends the confirmation with the request and gives the household a receipt to bring when it checks the next list.
2. **"Give the household a copy so it can decide whether to file."** `[flag: mognagna_title_water = private_copy]` `→ END`
   ↳ The registrar seals the copy in the household's envelope. The application stays with the household.
