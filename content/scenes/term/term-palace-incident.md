---
id: term-palace-incident
title: The Afternoon Schedule
kind: crisis
location: capital
required: true
order: -20
background: president-office
portraits: [amanda, kesht]
openingCast: []
---

⚙️ First link of the palace chain (content/crises.json `palace_incident`): an attempt on the President inside the palace. It is gated on the cartels (an open war or public arrests, while they are still strong) and on a weak government. The first attempt is always survived (survival counter, src/game/security.ts; the armed-forces dossier owns the rule), so this scene is the event warning for the fatal one: the review that follows says plainly that the next attempt may not fail. No detail of violence; the scene is told through the cancelled afternoon. Earlier decisions answered for: the arrests at 2.1 or the war (`cartels_provoked`, `cartel_war`), the Guard at 1.2 (`jaguars_defunded`), the detail reinforced or not at 4.1 (`protection_reinforced`).
⚙️ Two sections. The account (`palace_account` = private / public / review): read by the second report, by the Ledger and by the epilogue. Then the guard review (armed-forces dossier N3, hosted here by its review, repair 1): reinforce the detail, restore the Guard if it was disbanded, or change nothing. Who answers later: `term-palace-return` (the second attempt, chapter 6 or later), the memorial if it comes to that.

⚙️ Author's ruling, 2 December 2026: the attempt has a second source. With Intelligence cut and order low in the capital's state it is an ordinary person who got too close, not the cartels (content/crises.json `palace_incident`). The lines below name nobody and serve both; the prose pass may give Kesht a line for each (`flag.budget.intelligence == 'cut'` and no arrests or war is the ordinary person).

## opening

The afternoon meeting has been cancelled. Through the open door you can hear a clerk reading out the visitors’ names. Every so often he stops to ask if anyone has a number for someone who’s already gone home.

An official puts the account beside the cancelled schedule. The shorter version has the details the press office can confirm. The visitors' names are on a separate sheet.

> **Official:** "The diary office is calling the people who came in. The press has asked what happened. They can have the confirmed account whenever you want to release it."

1. **"Thank the staff for me. Keep the account private for now."** `[flag: palace_account = private]`
   ↳ The official closes the report and takes your thanks to the diary office. The clerk keeps calling the visitors.
2. **"Release the confirmed account."** `[flag: palace_account = public]`
   ↳ The press office takes the shorter account. The clerks keep the names and contact numbers with the cancelled appointments.
3. **"I want the review first."** `[flag: palace_account = review]`
   ↳ The official notes that the press reply is pending. The diary office gives callers the number for rebooking.

→ review

## review | After the Afternoon

⚙️ The review takes place that evening. Its statements cover what can be confirmed and what the visitors and staff need to know. Amanda speaks only while she still serves. Restoring the Guard is +1 FORCE.

> `[if: !flag.jaguars_defunded]` **Captain of the Guard:** "My office has given the review its account. One of the staff asked me whether the afternoon visitors had all been told. I'll take him a copy of the new diary when it's ready."

> `[if: flag.jaguars_defunded]` **Chief of the detail:** "The federal police have filed their account. A woman from the afternoon meeting left her papers here. I've asked the diary office to call her so she knows we have them."

> `[if: flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` **Amanda Troes:** "I was getting copies when it happened. I counted everyone twice, Lara. I kept coming up one short until I remembered I was on the list." `[room: amanda]`

> **Darian Kesht:** "The review isn't ready to name anyone. You were able to come back to your desk today. I can't promise the same if there is another incident." `[room: kesht]`

> `[if: flag.protection_reinforced]` **Darian Kesht:** "They’ve confirmed when the extra staff you approved came on duty. They’re still piecing together what happened today."

1. **"Keep the current arrangement."** `→ END`
   ↳ > **Darian Kesht:** "I'll put that in the review. The diary office can start giving the cancelled meetings new dates."
2. **"Reinforce the detail."** `[show if: !flag.protection_reinforced]` `[cost: 4 FC]` `[flag: protection_reinforced = true]` `→ END`
   ↳ > **Darian Kesht:** "I'll send the approval through and give the diary office the date it can confirm the postponed meetings."
3. **"Restore the Guard."** `[show if: flag.jaguars_defunded && !flag.jaguars_restored]` `[cost: 6 FC]` `[flag: jaguars_restored = true]` `[voss loyalty +1]` `[armed_forces opinion +1]` `[approval -1 @ ibicui]` `[+1 FORCE]` `→ END`
   ↳ > **Chief of the detail:** "I'll record the restoration. The responsible office can tell the staff when the change takes effect."
