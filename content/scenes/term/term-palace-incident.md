---
id: term-palace-incident
title: The Afternoon Schedule
kind: crisis
location: capital
required: true
order: -20
background: president-office
portraits: [amanda, kesht]
---

⚙️ First link of the palace chain (content/crises.json `palace_incident`): an attempt on the President inside the palace. It is gated on the cartels (an open war or public arrests, while they are still strong) and on a weak government. The first attempt is always survived (survival counter, src/game/security.ts; the armed-forces dossier owns the rule), so this scene is the event warning for the fatal one: the review that follows says plainly that the next attempt may not fail. No detail of violence; the scene is told through the cancelled afternoon. Earlier decisions answered for: the arrests at 2.1 or the war (`cartels_provoked`, `cartel_war`), the Guard at 1.2 (`jaguars_defunded`), the detail reinforced or not at 4.1 (`protection_reinforced`).
⚙️ Two sections. The account (`palace_account` = private / public / review): read by the second report, by the Ledger and by the epilogue. Then the guard review (armed-forces dossier N3, hosted here by its review, repair 1): reinforce the detail, restore the Guard if it was disbanded, or change nothing. Who answers later: `term-palace-return` (the second attempt, chapter 6 or later), the memorial if it comes to that.

⚙️ Author's ruling, 2 December 2026: the attempt has a second source. With Intelligence cut and order low in the capital's state it is an ordinary person who got too close, not the cartels (content/crises.json `palace_incident`). The lines below name nobody and serve both; the prose pass may give Kesht a line for each (`flag.budget.intelligence == 'cut'` and no arrests or war is the ordinary person).

## opening

The afternoon meeting is cancelled. From the adjoining room you can hear someone asking each member of staff in turn whether everyone has been accounted for.

An official sets the incident report beside the cancelled schedule. There is a shorter version for release.

> **Official:** "The offices have asked which meetings they should put back on the diary. We can send an update once you've seen these."

1. **"Thank the staff for me. Keep the account private for now."** `[flag: palace_account = private]`
2. **"Release the confirmed account."** `[flag: palace_account = public]`
3. **"I want the review first."** `[flag: palace_account = review]`

→ review

## review | After the Afternoon

⚙️ The guard review, the same evening, in the Residence garden. The captain of the Guard speaks if the Jaguars still exist (kept or trimmed at 1.2); the chief of the federal police detail if they were disbanded. Amanda is there because she was in the corridor. Darian Kesht says, without naming anyone, where the attempt came from, and gives the warning: the people who tried this will try again, and the detail as it stands will not stop a second attempt for certain. Must convey: who stopped it, and that Lara can change the odds tonight. Money explicit; no other figures. Compass: restoring the Guard +1 FORCE.

> `[if: !flag.jaguars_defunded]` **Captain of the Guard:** "Two of mine were at the east door, Madam President. They did what they are drilled to do. One of them is in the infirmary and asks whether the afternoon meeting went ahead."

> `[if: flag.jaguars_defunded]` **Chief of the detail:** "The federal police detail held the corridor, Madam President. We are fewer than the Guard was, and we do not know the building as they did. I would rather say that tonight than later."

> **Amanda Troes:** "I was at the photocopier. I counted the staff twice. I'd like not to do that again."

> **Darian Kesht:** "I can't give you a name and I will not guess one in front of the staff. I can tell you they are patient and that they will come back. As the detail stands tonight, I can't promise you the second time ends like the first."

> `[if: flag.protection_reinforced]` **Darian Kesht:** "The extra officers you approved in the winter were on the east door. That is why I am giving this report and not reading one."

1. **"Keep the current arrangement."** `→ END`
   ↳ > **Darian Kesht:** "Then nothing changes on the doors. I will keep my two officers near you for as long as I can spare them."
2. **"Reinforce the detail."** `[show if: !flag.protection_reinforced]` `[cost: 4 FC]` `[flag: protection_reinforced = true]` `→ END`
   ↳ > **Darian Kesht:** "Twelve more officers, in rotation, from tomorrow. You will stop noticing them within a week."
3. **"Restore the Guard."** `[show if: flag.jaguars_defunded && !flag.jaguars_restored]` `[cost: 6 FC]` `[flag: jaguars_restored = true]` `[voss loyalty +1]` `[armed_forces opinion +1]` `[approval -1 @ ibicui]` `[+1 FORCE]` `→ END`
   ↳ > **Chief of the detail:** "I'll hand the doors back to them when they are mustered. Most of them never left the city."
