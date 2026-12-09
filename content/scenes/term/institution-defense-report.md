---
id: institution-defense-report
title: The Equipment Register
kind: briefing
location: capital
required: false
when: "flag.first_budget_signed && done.p1-defense-jaguars"
background: president-office
portraits: [voss, cazal, independent_defense]
openingCast: [voss]
defense_office: true
chapter: 4
turn: 1
---

⚙️ Voss's report, in three parts: the equipment the first budget bought, the officers' first warning, and the detail at the Residence. Voss wants a president who hears the barracks from him and not from a newspaper; he opposes any intervention and says so. Earlier decisions answered for, by him: the Guard at 1.2 (`jaguars_defunded` / `jaguars_kept`), the first budget (`budget.defense`, `initiative.border_staff`, `initiative.ballistics_institute`), the families' petition at 3.3 (`files_petition == 1`: she received Rosa herself). Chapter question: which rules will you change, and for whom? Here the people asking "for whom" wear uniforms.
⚙️ The warning is a seed only (draft 2 B). `command_assured` is a -1 term of the one barracks meter that chapter 6 builds; this scene writes the flag, not the meter, and it does not satisfy the coup's warning gate (`barracks_warned`, written at 6.2). `command_warning` = heard / assured / met / refused records the answer for the barracks warning scene and the epilogue. Note for the meter's builder: an assurance of money (`command_warning == 'assured'`) that the 5.1 allocation does not honour (`budget.defense` still `cut`) should lose its -1. Compass: promising the chiefs their line +1 FORCE; telling them the budget stands -1 FORCE; listening, or only hearing Voss, moves nothing. `protection_reinforced` is read by the survival counter (armed-forces dossier, C3).

## opening

The Defense minister brings the notebook he used in the courtyard. He opens it beside a sheet the workshops sent to the ministry.

> `[if: flag.initiative.border_staff]` **Aldric Voss:** "The posts have sent their staffing requests. I asked the quartermaster for the depot receipts so we can tell them which purchases are already here."

> `[if: !flag.initiative.border_staff]` **Aldric Voss:** "The workshops have sent the repair dates they can still meet. I'd like the posts to have those before they make plans around the old dates."

> `[if: flag.initiative.ballistics_institute]` **Aldric Voss:** "The Institute has a separate list. Its first students need a host and instructors before it can send an opening date."

`[flag: met.independent_defense = true]` Quartermaster Davi Rios keeps the ministry's equipment register and checks it against depot receipts. He brings it over with one hand under the spine, where the green cloth has split, and holds it open at the right month for the minister. `[room: independent_defense]`

> `[if: flag.budget.defense == 'cut']` **Davi Rios:** "The reduced Defense total is in the register. Next to each repair we had to postpone, I've written the workshop and the office that's waiting for it."

> `[if: flag.budget.defense != 'cut']` **Davi Rios:** "I've matched the deliveries to the depot receipts. There are three entries I'm still checking. They're marked in pencil until the depots answer."

> `[if: flag.jaguars_defunded]` **Davi Rios:** "The Guard transfer is on its own sheet. It shows which old orders were cancelled and which offices received the equipment already on hand."

The minister points to a pencilled entry at the bottom of the page. Rios shows him the depot's copy. The delivery date was moved after the two men signed. The minister takes a pencil and amends his own book.

1. **"Give me the confirmed deliveries and the repairs still outstanding."** `[flag: defense_report_action = equipment]`
   ↳ Rios marks the receipts he can reconcile. The minister asks him to leave the workshop estimates with a separate list of the repairs that have yet to be accepted.
2. **"Ask the Institute to confirm a host and instructors."** `[show if: flag.initiative.ballistics_institute]` `[flag: defense_report_action = institute]`
   ↳ The minister gives Rios the Institute's page. He asks for the host's confirmation and a list showing which instructors have accepted.
3. **"Keep the current orders and report any confirmed change."** `[flag: defense_report_action = current]`
   ↳ Rios leaves the workshop orders as they stand and makes a note to send the ministry each date the depots correct.

## officers | Off the Register

`[if: !(flag.jaguars_defunded || flag.budget.defense == 'cut' || opinion.armed_forces < 0 || flag.files_petition == 1)]` `→ quiet`

⚙️ The first officers' warning. Must convey: nobody has threatened anyone; officers are asking who still speaks for them; Voss tells her before anyone else does. One line per cause, each an earlier decision. Tone: formal, uneasy. The first answer only hears him.

The Defense minister waits until the quartermaster has left. He closes the register and keeps his hand on it. `[room: -independent_defense]`

> **Aldric Voss:** "Officers have been asking who still speaks for them. So far they've brought that question to my office. I wanted you to hear it here."

> `[if: flag.jaguars_defunded]` **Aldric Voss:** "The Guard was disbanded on your order. Its officers have gone back to the army. When the service chiefs ask about it, they want to know who will hear them before the government changes another institution."

> `[if: flag.budget.defense == 'cut']` **Aldric Voss:** "The Defense total was cut in the first budget. The service chiefs have asked when they can bring the deferred repairs back to Treasury."

> `[if: flag.files_petition == 1]` **Aldric Voss:** "You received the families yourself. Some officers who remember the transition want to know what that means for the agreements they signed."

> **Aldric Voss:** "I tell them they can bring their concerns to the ministry and I'll put them before you. The decisions are yours. Some have asked to speak to you themselves."

1. **"Thank you. Keep me informed."** `[flag: command_warning = heard]`
   ↳ > **Aldric Voss:** "I will. I wanted it said in this room first."
2. **"Tell the chiefs their line is restored at the next allocation."** `[flag: command_assured = true]` `[flag: command_warning = assured]` `[armed_forces opinion +2]` `[voss loyalty +1]` `[+1 FORCE]`
   ↳ > **Aldric Voss:** "I'll tell the chiefs what you've promised. They'll look for the total on the next signed allocation."
3. **"Invite the chiefs to lunch. I'll listen to them myself."** `[cost: 1 PT]` `[flag: command_assured = true]` `[flag: command_warning = met]` `[armed_forces opinion +1]`
   ↳ > **Aldric Voss:** "I'll ask them to come. I can give them the topics we've just discussed so they know what you're willing to hear."
   ↳ At lunch, General Ernesto Cazal comes in service dress, without decorations. The Chief of Army Staff waits for the others to take their seats before he addresses you. `[room: cazal]`
   ↳ > **Ernesto Cazal:** "Thank you for inviting us, Madam President. The last time a decision like this was taken, some of my officers first heard about it in the papers. I'd appreciate a call."
4. **"The budget stands. Officers do not ask the Republic who speaks for them."** `[flag: command_warning = refused]` `[flag: path_hold += 1]` `[-1 FORCE]`
   ↳ > **Aldric Voss:** "I'll tell them the budget stands and remind them where they're to send their requests."

→ guard

## quiet

⚙️ No cause of discontent on this route: one line, so the player knows the barracks were asked about.

> **Aldric Voss:** "The barracks are quiet, Madam President. I say so because I asked. General Cazal commands them, and he gave me the answer himself."

→ guard

## guard | The Detail

`[if: !flag.cartels_provoked]` `→ close`

⚙️ The first palace warning (armed-forces dossier, C4). Only for a president who provoked the cartels (`cartels_provoked`: the public arrests at 2.1 or a hard line at 3.3). The officer who commands the detail reports a pattern near the Residence. The answer is read by the survival counter if the palace chain ever fires (chapter 5 on).

`[if: !flag.jaguars_defunded && flag.jaguars_trimmed]` The Guard Captain is in plain service dress. The armour and the halberds went into store on your order in the first week; the officers are the same.

> `[if: !flag.jaguars_defunded]` **Guard Captain:** "The same car is mentioned in more than one report. I've sent the reports to Defense. I'd like approval to increase the staffing on the Residence detail."

> `[if: flag.jaguars_trimmed && !flag.jaguars_defunded]` **Guard Captain:** "My staff are the same officers you saw at the inauguration. We changed their dress for ceremonial duties. The Residence is still our responsibility."

> `[if: flag.jaguars_defunded]` **Federal Police Chief:** "The same car is mentioned in more than one report. The federal police have the Residence detail now. I've sent the reports to Defense and would like approval to increase the staffing."

> **Aldric Voss:** "The additional staff would cost 4.0 for the year."

1. **"Keep the current arrangement. Tell Kesht's office what you saw."**
   ↳ The officer leaves the staffing request with Defense and takes the reports to Kesht's office.
2. **"Reinforce the detail."** `[cost: 4 FC]` `[flag: protection_reinforced = true]`
   ↳ > **Aldric Voss:** "I'll send the approved request and the budget figure to the office responsible for the detail."

## close

> `[if: capacity.armed_forces >= 75]` **Aldric Voss:** "Have you seen how often General Cazal makes the papers these days? He keeps bringing in the cuttings."

→ END
