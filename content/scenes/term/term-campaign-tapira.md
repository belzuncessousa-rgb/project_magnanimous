---
id: term-campaign-tapira
title: "Tapira — Regional Meeting"
kind: briefing
location: tapira
required: false
scheduled: true
when: "flag.campaign_active && !flag.withdrawn && !flag.campaign_stopped && flag.campaign_count < 3"
background: president-office
portraits: []
chapter: 8
turn: 2
---

## opening

An evening shift comes in together and stands by the back wall. One woman has brought the timetable she uses to get home from the port.

> **Resident:** "Everyone who spoke last time talked about the route. I want to know which connection we can actually use."

> `[if: (flag.project.4 == 'operating') && flag.rail_award_alignment == 'tapira']` **Producer:** "The new yard has the same charges posted by both gates. Is it your office or the state that takes a complaint if the operator ignores them?"

> `[if: (flag.project.4 == 'operating') && flag.rail_award_alignment == 'engineers']` **Producer:** "We can use the old yard again. The trucks from our village still have to take the long road to get there."

> `[if: flag.great_project == 4 && flag.project1_held && flag.project2_awarded != 4]` **Producer:** "Planning gave us two maps. The lorries are still leaving from the same place."

⚙️ Added in the skeleton pass (draft 1, 8.2: the stops read the state's record; cartels, labour, files, education and personal dossiers): one line each from someone who lives with an earlier decision, and at most one option that claim earns. Unset flags say nothing.

⚙️ The seat schedule comes back (mechanics-pec review, round 2, B53): one line that answers the governor's question from the sitting that passed the text (`constitution.seats_applied`, `transfer_safeguard`; equalization protects the payments as well).

> `[if: flag.constitution.seats_applied == 'population' && (flag.transfer_safeguard || flag.constitution.finance == 'equalization')]` **Producer:** "Tapira lost nine senators and kept its road money. Governor Trembolo says you wrote that into the regulations yourself."

> `[if: flag.constitution.seats_applied == 'population' && !flag.transfer_safeguard && flag.constitution.finance != 'equalization']` **Producer:** "Tapira lost nine senators, and the road money went after them. Governor Trembolo asked you who decides it now. We found out."

⚙️ The road to the farm districts promised to the Capital Party bench (`side.cp.farms`, `party-benches-rooms`, 4.1), kept or broken at 6.2.

> `[if: flag.side_kept.cp.farms]` **Producer:** "The road to the farm districts is graded as far as our turning. Senator Trembolo says he asked for it. I came to see who signed it."

> `[if: flag.side_broken.cp.farms]` **Producer:** "Senator Trembolo says a road was promised to us for his bench's votes. We are still on the long road."

> `[if: flag.fff_endorses == 'solano']` **Resident:** "The pastor read Solano's name on Wednesday. Some of us are here anyway. We would like to know why he did."

> `[if: flag.fff_endorsement_announced]` **Resident:** "The pastor read your name on Wednesday, and the part about the meal centres. People asked which street."

> `[if: flag.arenza_freeze == 'bargained']` **Producer:** "You let Arenzan cattle in to get your charter. My herd is worth less this month than last. I came to say it to your face."

⚙️ The drought's crews at the stop (Claude, review round 2 B49, T24): one cutter answers for `tapira_bailout` (5.2).

> `[if: flag.tapira_bailout == 'crews_first']` **Cane cutter:** "In the drought you paid the crews before the growers. I kept the slip. I have never been first on a list before."

> `[if: flag.tapira_bailout == 'plain']` **Cane cutter:** "In the drought the Treasury paid the growers' season. Our back pay was not in it. I came to ask if it is in anything."

> `[if: flag.tapira_bailout == 'refused']` **Cane cutter:** "In the drought the farm I cut for went to the bank. The bank does not hire cutters."

⚙️ The stop reads the state's record (election rule R8; `record.col.tapira` = rose / flat / fell is written by the engine at 8.1 and 8.2 from the change in living conditions here over the term). Where conditions fell, a resident says so before Lara speaks. Tone: tired, not hostile.

> `[if: flag.record.col.tapira == 'fell']` **Producer:** "Things got harder here in these four years. People kept count."

⚙️ Three ways to speak, one rule. "Work people can use" needs an operating project here, as before. "What is still pending" is the honest answer: it counts a little everywhere and, where conditions fell, it limits the damage (`campaign.honest.tapira`). "Promise what is coming next" is one option on screen with two outcomes: it lands only where conditions rose; anywhere else it is an unsupported boast and costs her (`campaign.boast.tapira`, for the epilogue). The player learns which from the room's reply. No figures.

1. **"Talk about the work people can already use."** `[show if: flag.project.4 == 'operating']` `[flag: campaign_count += 1]` `[approval +7.5 @ tapira]`
   ↳ > **Lara:** "The opening notice lists the stops in service and the office that handles access complaints. I'll leave a copy with the hall."
2. **"Tell them what is still pending."** `[flag: campaign_count += 1]` `[approval +3 @ tapira]` `[flag: campaign.honest.tapira = true]` `[if: flag.record.col.tapira == 'fell']` `[approval +3 @ tapira]`
   ↳ > **Lara:** "The last notice gives the office that owes you an answer. I can give you that office’s name. I can’t give you a date it hasn’t signed."
3. **"Hear their questions without making a promise."** `[flag: campaign_count += 1]` `[approval +1.5 @ tapira]`
   ↳ > **Resident:** "Then let me give you the names of the people who have been calling."
4. **"Promise what is coming next."** `[show if: flag.record.col.tapira == 'rose']` `[flag: campaign_count += 1]` `[approval +3 @ tapira]`
   ↳ > **Producer:** "Some of what you promised last time arrived. We will hold you to the rest."
5. **"Promise what is coming next."** `[show if: flag.record.col.tapira != 'rose']` `[flag: campaign_count += 1]` `[approval -3 @ tapira]` `[flag: campaign.boast.tapira = true]`
   ↳ > **Producer:** "We heard a promise four years ago. Nothing here got better. Why would this one be different?"
