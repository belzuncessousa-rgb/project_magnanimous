---
id: term-campaign-ibicui
title: "Vila Tamarin — Regional Meeting"
kind: briefing
location: ibicui
required: false
scheduled: true
when: "flag.campaign_active && !flag.withdrawn && !flag.campaign_stopped && flag.campaign_count < 3"
background: president-office
portraits: []
chapter: 8
turn: 2
---

## opening

Someone has set folding chairs along the school corridor at Vila Tamarin. At the door, a woman lends her pen to each person signing the attendance sheet. Someone has added a column headed *Street*.

> `[if: !flag.sanitation_first_service && flag.celia_savings == 3]` **Resident:** "I've nearly paid off my share of the pipe your mother bought. I still pay for the tank. Which office do I take the two receipts to?"

> `[if: !flag.sanitation_first_service && flag.celia_savings != 3]` **Resident:** "The tank lorry comes on Wednesdays. My husband loses half a shift waiting for it. Has anybody put our street on an order yet?"

> `[if: flag.sanitation_first_service && flag.project.6 != 'operating']` **Resident:** "The site office has the order pinned to its window. The tank driver says nobody has told him when to stop coming. Who tells us when it's safe to connect?"

> `[if: flag.sanitation_first_service == 'lower_blocks' && (flag.project.6 == 'operating')]` **Resident:** "My sister in the lower blocks got her connection card. We're still on the tanks up here. Who can put the upper lane on the next order?"

> `[if: flag.sanitation_first_service == 'upper_lane' && (flag.project.6 == 'operating')]` **Resident:** "We got our connection cards on the upper lane. My neighbour looks after her father down in the lower blocks. He still needs a date."

> `[if: flag.marco_route_result == 'later_bus']` **Port worker:** "I can catch the last bus after clocking out now. The notice says it runs through the end of your term. Who decides what happens next?"

> `[if: flag.marco_route_result == 'current_bus']` **Port worker:** "The notice saves me a walk to the stop. I still have to ask someone to drive me home."

> `[if: flag.ibicui_port_rota == 'settled' && flag.ibicui_port_notice == 'payroll']` **Port worker:** "I brought the notice from the gate. See that date beside Sunday? Now when a shift is missing from a slip, we've got something to show payroll."

⚙️ Added in the skeleton pass (draft 1, 8.2: the stops read the state's record; cartels, labour, files, education and personal dossiers): one line each from someone who lives with an earlier decision, and at most one option that claim earns. Unset flags say nothing.

> `[if: flag.bp_status == 'dismantled']` **Shopkeeper:** "Nobody has come for the Friday envelope since the trials."

> `[if: flag.bp_status == 'stronger' || flag.bp_status == 'accommodated']` **Shopkeeper:** "The same men still come on Fridays."

> `[if: flag.compact_enforced == 'both' || flag.compact_enforced == 'employers_first']` **Port worker:** "The contractor with the two payrolls paid his fine. I brought the slip. It is the first time I have seen one of those."

> `[if: flag.compact_enforced == 'waived']` **Port worker:** "The contractor with the two payrolls paid nothing. We read about it in the Voice. We had a signed paper and it made no difference."

> `[if: flag.minimum_wage == 'raised' || flag.minimum_wage == 'indexed']` **Port worker:** "The floor went up. My daughter's first payslip is higher than my first ten were."

⚙️ Engineered crisis 1 (state-economy specialist, 3 December): the port back in public hands, or given back, as the gate saw it. One line, only when the port authority was under an order (`orders.port`).

> `[if: flag.orders.port && flag.control.port_authority == 'state']` **Port worker:** "The gate is the authority's again since your order. Marco read the rota aloud at gate four the first morning. It was the same rota. The men wanted to hear whose name was under it."

> `[if: flag.orders.port && flag.orders_status == 'struck']` **Port worker:** "The operator's sign went back up at gate four after the vote. Marco stood and watched them hang it. We had the authority's rota for ninety days."

> `[if: flag.cv_price == 'warned']` **Resident:** "Marco is speaking tonight at the other hall. For the Vanguard's candidate. Half the kitchen went to hear him."

⚙️ The Movement's side on a Capital Party run (Claude, review round 2 T25; author's answer 11: the Popular Movement fields Pelan Avros, or its bench's new leader). Dorival Sena says whom the Confederation backs: the Movement's candidate, unless a port deal was signed (`port_settlement` = strike_deal / compact / indexed / sectoral) and Marco still trusts her (`marco_bond == 'held'`), in which case it prints no name. Marco, where he has not broken with her, says the same thing as a neighbour. They want her to hear it from them and not from a poster. No vote moves here.

> `[if: flag.candidate == 'cp' && !((flag.port_settlement == 'strike_deal' || flag.port_settlement == 'compact' || flag.port_settlement == 'indexed' || flag.port_settlement == 'sectoral') && flag.marco_bond == 'held')]` **Dorival Sena:** "The Confederation's posters carry the Movement's candidate this year. Forty years with one party, Madam President. You are the one who changed lists."

> `[if: flag.candidate == 'cp' && (flag.port_settlement == 'strike_deal' || flag.port_settlement == 'compact' || flag.port_settlement == 'indexed' || flag.port_settlement == 'sectoral') && flag.marco_bond == 'held']` **Dorival Sena:** "The Confederation prints no name this year. You signed at the port, and you are on Belzens's list. My members can read both."

> `[if: flag.candidate == 'cp' && flag.marco_bond != 'broken' && flag.cv_price != 'warned']` **Marco Prestes:** "I'll pour your coffee whatever list you're on, Lara. I won't hand out the Capital Party's paper on this hill. Don't ask me."

⚙️ Lessa answers for the note left without a reply (`lessa_unanswered`, written in the sitting that confirmed equal seats; representation and mechanics-pec reviews, round 2, B54). She is a senator for Ibicuí and stands at the back of the hall.

> `[if: flag.lessa_unanswered]` **Augusta Lessa:** "I sent your office the seat table with a note, and had no reply. Ibicuí still has twenty seats in a hundred. I came to hear what you tell this hall about that."

> `[if: flag.celia_died]` **Resident:** "We were sorry about your mother. She came to the kitchen on Fridays. Nobody has sat in her place."

> `[if: flag.treasury_kept == 'push']` **Resident:** "The winter team mended the clinic roof. They said the money came late in the term. It came."

⚙️ The stop reads the state's record (election rule R8; `record.col.ibicui` = rose / flat / fell is written by the engine at 8.1 and 8.2 from the change in living conditions here over the term). Where conditions fell, a resident says so before Lara speaks. Tone: tired, not hostile.

> `[if: flag.record.col.ibicui == 'fell']` **Resident:** "Things got harder here in these four years. People kept count."

⚙️ Three ways to speak, one rule. "Work people can use" needs an operating project here, as before. "What is still pending" is the honest answer: it counts a little everywhere and, where conditions fell, it limits the damage (`campaign.honest.ibicui`). "Promise what is coming next" is one option on screen with two outcomes: it lands only where conditions rose; anywhere else it is an unsupported boast and costs her (`campaign.boast.ibicui`, for the epilogue). The player learns which from the room's reply. No figures.

1. **"Talk about the work people can already use."** `[show if: flag.project.6 == 'operating']` `[flag: campaign_count += 1]` `[approval +7.5 @ ibicui]`
   ↳ > **Lara:** "The opening notice gives the first area in service. I’ll leave a copy here so you can check whether your address is covered."
2. **"Tell them what is still pending."** `[flag: campaign_count += 1]` `[approval +3 @ ibicui]` `[flag: campaign.honest.ibicui = true]` `[if: flag.record.col.ibicui == 'fell']` `[approval +3 @ ibicui]`
   ↳ `[if: !flag.sanitation_first_service]` > **Lara:** "We haven't signed an order for the first street here. Planning owes you that decision. Keep the tank booking."
   ↳ `[if: flag.sanitation_first_service && flag.project.6 != 'operating']` > **Lara:** "We've signed for the first streets. The utility still has to test those connections. Until you get its card with your address on it, keep the tank booking."
   ↳ `[if: flag.sanitation_first_service && flag.project.6 == 'operating']` > **Lara:** "The people holding connection cards can stop paying for the tank. The next streets still need an order from Planning. I haven't signed that one."
3. **"Hear their questions without making a promise."** `[flag: campaign_count += 1]` `[approval +1.5 @ ibicui]`
   ↳ > **Resident:** "Then let me give you the names of the people who have been calling."

4. **"Tell them who can renew the later bus."** `[show if: flag.marco_route_result == 'later_bus']` `[flag: campaign_count += 1]` `[approval +3 @ ibicui]`
   ↳ > **Lara:** "The district can renew the agreement. I'll give the kitchen the contact who has the signed timetable and the date it expires."
5. **"Put the streets still waiting on the public handover list."** `[show if: flag.sanitation_first_service && (flag.project.6 == 'operating')]` `[flag: campaign_count += 1]` `[approval +3 @ ibicui]` `[flag: sanitation_remaining_published = true]`
   ↳ > **Lara:** "Planning will publish which streets still need an order and who has their estimates."
6. **"Ask Marco to speak before you."** `[show if: flag.cv_price == 'signed' && flag.marco_bond != 'broken']` `[flag: campaign_count += 1]` `[approval +3 @ ibicui]` `[flag: marco_on_stage = true]`
   ↳ > **Marco Prestes:** "She signed what we asked. That is why I am on this platform."
7. **"Promise what is coming next."** `[show if: flag.record.col.ibicui == 'rose']` `[flag: campaign_count += 1]` `[approval +3 @ ibicui]`
   ↳ > **Resident:** "Some of what you promised last time arrived. We will hold you to the rest."
8. **"Promise what is coming next."** `[show if: flag.record.col.ibicui != 'rose']` `[flag: campaign_count += 1]` `[approval -3 @ ibicui]` `[flag: campaign.boast.ibicui = true]`
   ↳ > **Resident:** "We heard a promise four years ago. Nothing here got better. Why would this one be different?"
