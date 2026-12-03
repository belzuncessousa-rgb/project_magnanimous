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

The district registrar has brought the public copy of the land map. Several parcels have a question mark beside them. At one table, tenants have brought receipts for the plots they work. Across from them, an estate representative has a deed for one of the same boundaries. The justice officer asks the clerk to keep both copies open while she checks the register.

> **Justice officer:** “We can confirm which deeds are recorded. These receipts don't settle ownership, but they do tell us who says they have been working the land.”

> **Tenant representative:** “We aren't asking you to call it ours today. We want the office to take the claim and tell us what happens next.”

> **Estate representative:** “Then the process should be the same for every holding. There are plots on this map where the register is older than the road.”

The justice officer lays out three files. A family at the old crossing has a registration whose boundary differs from the estate map. A second household is asking whether rent receipts can establish title. The third hopes to buy the land it works and wants the estate to sell. The district panel can correct the register under existing law and hear the receipts case. It has no power to order a sale.

> **Justice officer:** "Twelve billion pays for the independent registry team, notices and legal assistance for the first docket. The panel will issue its own findings. Each side can seek review."

The registrar lays a signed application from both parties beside the map. The estate has agreed to sell the third plot at the survey boundary. The responsible office can register it once it verifies both signatures and the payment receipt. The other families have separate files.

⚙️ The Coronéis get a face and an offer (Claude, review round 2 B47; labour dossier, canon §28). Governor Julio Porper speaks for the Almeida estate, whose deed is on this table and whose trucks have carried the water inland since the dry season of 3.2 (`p2-dry-season`). Must convey: the offer is legal, it is how the interior has always been run, and it leaves the tenants where they were. Porper wants the estate left alone and the Governor's peace; the tenants hear it said in front of them. Taking it writes `coronel_pact` and holds the register (`mognagna_title = held`); Bento Arruda answers for it at the title report (7.3), the Mognagna stop and the epilogue read it. The option carries -1 WELF: the estates keep the land and the water list.

> **Julio Porper:** "The deed across the table is the Almeida estate's, Madam President. So are the trucks that have carried water to these towns since the reservoir cracked. He asks me to say that they can keep running, to more towns, at his cost."

> **Julio Porper:** "He asks for one thing. That his holding is not on the first docket. It is not against any law to choose where a registry team starts."

> **Tenant representative:** “We heard that, Governor. We are standing here.”

1. **"Fund the registry, legal assistance and independent hearings."** `[cost: 12 FC]` `[flag: mognagna_title = hearings]`
   ↳ The justice officer publishes the offices, process and first filing date.
2. **"Advance the filed voluntary transfer under current law."** `[flag: mognagna_title = voluntary]`
   ↳ The registrar forwards the application to the office that verifies the signatures. The other claims stay on the register.
3. **"Hold the question until the legal and fiscal review is complete."** `[flag: mognagna_title = held]`
   ↳ The clerk gives each claimant a receipt and lists which office will return with the missing authority or cost.
4. **"His estate stays off the first docket. Take his trucks."** `[flag: coronel_pact = true]` `[flag: mognagna_title = held]` `[porper loyalty +1]` `[opp opinion_rv +1]` `[landless opinion_rv -3]` `[cv opinion_rv -1]` `[approval_rv +2 @ mognagna]` `[household -4 @ mognagna]` `[-1 WELF]`
   ↳ > **Julio Porper:** "The trucks leave tomorrow. I will tell him myself."
   ↳ The tenant representative folds her receipts back into their envelope. The clerk removes one file from the docket and leaves the other two.
