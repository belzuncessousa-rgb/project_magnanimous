---
id: term-campaign-tekoku
title: "Tekoku — Regional Meeting"
kind: briefing
location: tekoku
required: false
scheduled: true
when: "flag.campaign_active && !flag.withdrawn && !flag.campaign_stopped && flag.campaign_count < 3 && !flag.tekoku_external_jurisdiction"
background: president-office
portraits: []
chapter: 8
turn: 2
---

## opening

The chair at the chamber of commerce lets the people from the university put their own question on the agenda. A municipal official asks to speak before they do.

> `[if: !flag.tekoku_federal_settlement_effective && flag.tekoku_assembly_return != 'contested']` **Resident:** "When an order reaches our office, whose signature should we look for?"

> `[if: flag.tekoku_federal_settlement_effective]` **Resident:** "The new registry took my application. My father still wants to know which office can replace his old pension card."

> `[if: flag.tekoku_assembly_return == 'contested']` **Resident:** "Both desks were open yesterday. They sent my daughter home twice for a different form each time."

> `[if: flag.tekoku_heritage_report == 'schools']` **Teacher:** "We have the dates for the next loans. Can the school use the same contact to arrange a visit?"

> `[if: flag.tekoku_heritage_report == 'next_edition']` **Organizer:** "We sent the cost of another festival. The groups are asking when they should hold their dates."

⚙️ Added in the skeleton pass (draft 1, 8.2: the stops read the state's record; cartels, labour, files, education and personal dossiers): one line each from someone who lives with an earlier decision, and at most one option that claim earns. Unset flags say nothing.

> `[if: flag.hub_intake == 'full']` **University lecturer:** "The hub's first class started on the day you said. I teach two of them. Our question is whether there is a second class."

> `[if: flag.hub_intake == 'reduced']` **University lecturer:** "The hub opened in our borrowed rooms with a smaller class. Our question is when the others on the list are called."

> `[if: flag.hub_intake == 'returnees']` **University lecturer:** "I went to Veldmoor on one of the twenty places. Now I teach in the afternoons at the hub. When one of my students asks about going abroad, I take them down the corridor to talk to somebody who stayed. They ought to hear both of us."

> `[if: flag.strawberry_status == 'leaving' || flag.strawberry_status == 'relocated']` **University lecturer:** "Strawberry is moving its engineers abroad. Our graduates are asking us where they should send their applications now."

> `[if: flag.strawberry_status == 'retained']` **University lecturer:** "Strawberry stayed. Our question is easier than it would have been: how many places next year."

⚙️ The registry queue of 5.2 (`term-tekoku`, rewritten as a lived scene on 2 December 2026): when Lara asked the Front's volunteers inside (`tekoku_intake == 'front'`) a resident says who was thanked for it.

⚙️ The border road promised to the Front for its votes on the constitutional text (`side.nf.road`, `party-benches-rooms`, 4.1), kept or broken at 6.2.

> `[if: flag.side_kept.nf.road]` **Resident:** "There are crews on the border road. The Front says it got us the road. The sign at the works says the federal government."

> `[if: flag.side_broken.nf.road]` **Resident:** "The Front says you promised a border road for its votes. I drove here on the old one."

> `[if: flag.tekoku_intake == 'existing']` **Resident:** "My father's pension notice finally gave the right address. He still took a chair with him on Tuesday. The queue goes round the corner."

> `[if: flag.tekoku_intake == true]` **Resident:** "My father took his birth certificate to the new counter. The woman there read the Veldran straight off. He'd been carrying it up and down that street for a month."

> `[if: flag.tekoku_intake == 'front']` **Resident:** "The Front's people filled in my father's form at the registry, at the table you let them bring inside. He got his pension card. He thanks them for it, and he says you were polite."

⚙️ `solano_restraint` is promised in the green room of the forum in this same turn (`term-forum`), so the line shows only when the forum came first and must not report the promise as already kept last week (nationalism specialist, 3 December): the bill for a rally still to come has changed.

> `[if: flag.solano_restraint]` **Municipal official:** "The Front has changed the bill for its rally here on Saturday. The speakers are local now. The ones who usually come from the capital have been taken off it."

> `[if: flag.constitution.finance == 'retention']` **Municipal official:** "The state keeps more of what it raises now. People here noticed. They would like to know that it stays so."

⚙️ The stop reads the state's record (election rule R8; `record.col.tekoku` = rose / flat / fell is written by the engine at 8.1 and 8.2 from the change in living conditions here over the term). Where conditions fell, a resident says so before Lara speaks. Tone: tired, not hostile.

> `[if: flag.record.col.tekoku == 'fell']` **Resident:** "Things got harder here in these four years. People kept count."

⚙️ Three ways to speak, one rule. "Work people can use" needs an operating project here, as before. "What is still pending" is the honest answer: it counts a little everywhere and, where conditions fell, it limits the damage (`campaign.honest.tekoku`). "Promise what is coming next" is one option on screen with two outcomes: it lands only where conditions rose; anywhere else it is an unsupported boast and costs her (`campaign.boast.tekoku`, for the epilogue). The player learns which from the room's reply. No figures.

1. **"Talk about the work people can already use."** `[show if: flag.project.2 == 'operating']` `[flag: campaign_count += 1]` `[approval +7.5 @ tekoku]`
   ↳ > **Lara:** "The opening notice gives the first area in service. I’ll leave a copy here so you can check whether your address is covered."
2. **"Tell them what is still pending."** `[flag: campaign_count += 1]` `[approval +3 @ tekoku]` `[flag: campaign.honest.tekoku = true]` `[if: flag.record.col.tekoku == 'fell']` `[approval +3 @ tekoku]`
   ↳ > **Lara:** "The last notice gives the office that owes you an answer. I can give you that office’s name. I can’t give you a date it hasn’t signed."
3. **"Hear their questions without making a promise."** `[flag: campaign_count += 1]` `[approval +1.5 @ tekoku]`
   ↳ > **Resident:** "Then let me give you the names of the people who have been calling."
4. **"Give people the instructions now in force."** `[show if: flag.tekoku_federal_settlement_effective && flag.tekoku_transition_circulated]` `[flag: campaign_count += 1]` `[approval +3 @ tekoku]`
   ↳ > **Lara:** "Bring a new registry application to the state counter. The federal pension office is still responsible for your father's card. The two addresses are on this notice."
5. **"Promise what is coming next."** `[show if: flag.record.col.tekoku == 'rose']` `[flag: campaign_count += 1]` `[approval +3 @ tekoku]`
   ↳ > **Resident:** "Some of what you promised last time arrived. We will hold you to the rest."
6. **"Promise what is coming next."** `[show if: flag.record.col.tekoku != 'rose']` `[flag: campaign_count += 1]` `[approval -3 @ tekoku]` `[flag: campaign.boast.tekoku = true]`
   ↳ > **Resident:** "We heard a promise four years ago. Nothing here got better. Why would this one be different?"
