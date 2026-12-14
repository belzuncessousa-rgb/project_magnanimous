---
id: region-mognagna-land-register
title: "The Title on the Table"
kind: briefing
location: mognagna
required: false
when: "done.region-mognagna-route || (flag.initiative.judicial && done.p2-dry-season)"
background: president-office
portraits: [porper]
chapter: 6
turn: 3
---

## opening

The district registrar opens the public land map at the page that shows the old crossing. A tenant smooths out a stack of rent receipts. Across the table, an estate representative keeps his hand on a deed unfolded to the survey attached to it.

> **Justice officer:** "The receipts can go in the file as evidence of payments. The panel will decide what they establish about the claim. For today, let me check which deeds and surveys are already in the register."

> **Tenant representative:** "I brought every receipt my mother kept. Last time a clerk gave them back at the door. I'd like a number for the file so I can show her somebody took them this time."

> **Estate representative:** "Then make the process the same for every holding. The road changed since our survey. We'd like the panel to look at the older marks on the ground as well."

The justice officer lays out three files. One family at the old crossing has a registered boundary that differs from the estate map. The rent receipts belong to a second claim. A third household wants to buy the plot it has been working.

> **Justice officer:** "Twelve billion pays for an independent registry team, notices and legal assistance for the first docket. The panel can hear the claims and correct the register where the evidence allows it. Both sides can seek review. It has no power to make the estate sell."

The registrar opens the third file. The estate and the household have both signed an application to transfer the plot at the survey boundary. The receiving office will check the signatures and the payment receipt before it enters a new owner. The first two files still await a hearing.

⚙️ The Coronéis get a face and an offer (Claude, review round 2 B47; labour dossier, canon §28). Governor Julio Porper speaks for the Almeida estate, whose deed is on this table and whose trucks have carried the water inland since the dry season of 3.2 (`p2-dry-season`). Must convey: the offer is legal, it is how the interior has always been run, and it leaves the tenants where they were. Porper wants the estate left alone and the Governor's peace; the tenants hear it said in front of them. Taking it writes `coronel_pact` and holds the register (`mognagna_title = held`); Bento Arruda answers for it at the title report (7.3), the Mognagna stop and the epilogue read it. The option carries -1 WELF: the estates keep the land and the water list.

> **Julio Porper:** "The deed across the table belongs to the Almeida estate. So do the trucks it sent when the reservoir cracked. Almeida is offering to pay for more runs to the towns. He can send his dispatch list today."

> **Julio Porper:** "He wants his holding left off the first docket. The district can choose where the registry team starts."

> **Tenant representative:** "Governor, if you leave him off the list, what am I supposed to tell my mother?"

> `[if: flag.mognagna_route == 'current' || flag.mognagna_route == 'review']` **Julio Porper:** "Once Almeida sees his name on the docket, he’ll pull his trucks. How many stops can the district cover on its own?"

1. **"Fund the registry, legal assistance and independent hearings."** `[cost: 12 FC]` `[flag: mognagna_title = hearings]`
   ↳ The justice officer posts the first filing date and where the households can get help preparing papers. The clerk writes a docket number on the tenant's receipt.
2. **"Advance the filed voluntary transfer under current law."** `[flag: mognagna_title = voluntary]`
   ↳ The registrar sends the voluntary sale to the office that checks both signatures and the payment. The boundary dispute and the receipts claim keep their places on the docket.
3. **"Hold the question until the legal and fiscal review is complete."** `[flag: mognagna_title = held]`
   ↳ The clerk writes out three receipts. On the back of each she puts the number of the office handling the next step. The register stays as it was.
4. **"His estate stays off the first docket. Take his trucks."** `[flag: coronel_pact = true]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[flag: mognagna_title = held]` `[porper loyalty +1]` `[opp opinion_rv +1]` `[landless opinion_rv -3]` `[cv opinion_rv -1]` `[approval_rv +2 @ mognagna]` `[household -4 @ mognagna]` `[-1 WELF]`
   ↳ > **Julio Porper:** "I'll ask Almeida to send the trucks tomorrow. I'll have his office send the stops to the district."
   ↳ The tenant representative folds her receipts back into their envelope. The clerk removes one file from the docket and leaves the other two.
