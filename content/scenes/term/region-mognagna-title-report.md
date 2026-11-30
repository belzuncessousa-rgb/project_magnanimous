---
id: region-mognagna-title-report
title: "The Registrar's Return"
kind: briefing
location: mognagna
required: false
when: "flag.mognagna_title_resolution"
background: president-office
portraits: []
chapter: 7
turn: 3
---

## opening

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
