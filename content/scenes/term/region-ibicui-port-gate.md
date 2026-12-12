---
id: region-ibicui-port-gate
title: "The Gate at Katanaí"
kind: briefing
location: katanai
token: strike
required: false
when: "(flag.strike_followup_due && turnIndex >= flag.strike_followup_due) || (!flag.crisis_strikes && done.p3-marco && ((chapter == 4 && turn >= 2) || (chapter == 5 && turn == 1)))"
background: port-gates
portraits: [sena, brandt, marco, salgado]
openingCast: []
---

⚙️ The port table (labour, economy-state and economy-market dossiers; merged plan 4.2, draft 2 D). One table at the port office of Katanaí with four faces, in this priority: after a strike (floating: the turn after `p3-crisis-strikes`, in any chapter) > the compact talks (the labour compact is funded and not yet registered) > the contract (a lever of 3.1 is holding the port and is about to run out) > the plain grievance (the Sunday shift). The non-strike faces are offered from 4.2 to 5.1. If the port stops after this table was already played, the engine reopens it for the strike face (src/game/chapter-four.ts).
⚙️ The same people each time, each wanting something of their own. Dorival Sena leads the Confederation and wants to be the one who signs. Lucia Brandt, Katanaí Industrial Federation, speaks for the operators who own the cranes and wants a cost she can predict. The workers' delegate (unnamed; name: author and ChatGPT) wants the Sunday shift and the night bus in writing. Marco Prestes stands with the delegates unless he was arrested (`marco_arrested`). Renata Salgado mediates for Labour when she was asked to (`port_talks`, or the compact). Chapter question: which rules will you change, and for whom? Here it is the rule for one port's wages, and each form of it has an owner.
⚙️ Earlier decisions answered for: what Lara did in Marco's kitchen at 3.1 (`strike_palliatives`: the housing or the meals end this season; `port_settlement == 'wage_floor'` and `port_concession_extension`: Brandt's members are paying the floor and counting the months; `port_talks`: Salgado's file; `marco_stance == 'refused'`), the labour compact funded at 2.3 (`initiative.labor_compact`), how the strike was ended (`strike_outcome` 1 package / 2 decree / 3 force / 4 unresolved; `marco_arrested`), and who directs the port (`port_appointed`, `port_director_moved`).
⚙️ One fact, one flag: `port_settlement` = strike_deal / compact / indexed / sectoral / wage_floor / plain / lapsed / held_out; unset together with `strike_unresolved` is the unresolved state. A signed form (strike_deal, compact, indexed, sectoral) holds the port for the term in the strike meter (content/crises.json); `plain` weighs against it; the operators' floor stops expiring once Lara holds them to it here (`port_wage_floor_until`). Also written: `port_table_face` (strike / compact / contract / plain), `compact_partner` (confederation / delegates), `compact_exemption`, `compact_paused`, `labor_compact` when registered here, `strike_amnesty`, `ibicui_port_rota` (for the rota scene at 5.1). Who answers later: the worker reading the rota at the gate (5.1), Salgado at the pay register (6.2), Marco in his kitchen (6.3), Ziara Keln at the record review (7.1), Brandt at the Katanaí terms (7.2), the Ibicuí campaign stop.
⚙️ Compass: the sectoral agreement backed by the Treasury +1 ECON and +1 WELF; raises tied to throughput move nothing (the middle form); "the existing agreement stands" and letting the decree lapse -1 WELF; seating the delegates +1 WELF; the contractors' exemption -1 ECON; registering the compact +1 WELF (as at the pay register); holding the line after the port was reopened +1 FORCE; dropping the charges -1 FORCE, keeping them +1 FORCE.

## opening

The port office looks down on the gate. The loading schedule is pinned to the wall. Someone has moved the papers aside to make room for your chair.

`[if: flag.port_accounts == 'joint']` The call sign for Sunday's relief tug is chalked beside the radio. A pilot copies it onto his cuff and goes back down to the quay.

> `[if: flag.port_appointed == 'acting' || !flag.port_appointed || flag.port_director_moved]` **Acting Director:** "My delegation covers the rota for this week. The board will have to sign anything permanent."

1. **Sit down** `[show if: flag.crisis_strikes]` `[flag: port_table_face = strike]` `→ strike`
2. **Sit down** `[show if: !flag.crisis_strikes && flag.initiative.labor_compact && !flag.labor_compact]` `[flag: port_table_face = compact]` `→ compact`
3. **Sit down** `[show if: !flag.crisis_strikes && !(flag.initiative.labor_compact && !flag.labor_compact) && (flag.strike_palliatives || flag.port_settlement == 'wage_floor' || flag.port_talks)]` `[flag: port_table_face = contract]` `→ contract`
4. **Sit down** `[show if: !flag.crisis_strikes && !(flag.initiative.labor_compact && !flag.labor_compact) && !(flag.strike_palliatives || flag.port_settlement == 'wage_floor' || flag.port_talks)]` `[flag: port_table_face = plain]` `→ grievance`

## strike | After the Strike

⚙️ The strike's middle, a turn after the crisis. One opening per way it ended. Tired, procedural, people counting hours. The decisions close it: a signed agreement (`strike_deal`), the decree left to lapse (`lapsed`), the demands folded into the compact talks (`compact`), or the line held (`held_out`, which leaves an unresolved strike unresolved). Then the charges, if Marco was arrested.

> `[if: flag.strike_outcome == 1 && flag.vote.strike_package != 'watered']` **Dorival Sena:** "The Senate's package is on the pay slips. The housing list is posted at the gate. What we do not have is a port agreement with those figures in it. Next year's director could take them out." `[room: sena]`

> `[if: flag.strike_outcome == 1 && flag.vote.strike_package == 'watered']` **Dorival Sena:** "The bus money got through. So did the housing list. The crews brought their pay slips because the Senate took the supplement out. They want to know what the port itself will sign." `[room: sena]`

> `[if: flag.strike_outcome == 2]` **Dorival Sena:** "Your decree is paying the supplement. It is good for ninety days and we are past sixty. On the ninety-first the old scale comes back, unless something is signed." `[room: sena]`

> `[if: flag.strike_outcome == 3]` **Lucia Brandt:** "The port has worked every shift since the police opened the gate. Nobody speaks to the director. Forty-one files are with the prosecutor." `[room: brandt]`

> `[if: flag.strike_outcome == 3]` **Delegate:** "We're back loading ships. None of us has had a word with the director since."

> `[if: flag.strike_outcome == 4 || !flag.strike_outcome]` **Lucia Brandt:** "Half the cranes are working. Two lines have moved their calls to another port. Mr. Sena is negotiating, and the men outside say he does not speak for them." `[room: brandt]`

> `[if: flag.marco_stance == 'refused']` **Delegate:** "In May you told Marco the government could not buy every strike off. He came back and told us exactly what you said. Has anything changed since then?"

> `[if: !flag.marco_arrested || flag.marco_released]` **Marco Prestes:** "They will sign what they can read, Lara. Put the Sunday shift and the night bus in it, in numbers." `[room: marco]`

1. **"Put the settlement into the port's agreement. Both sides sign it here."** `[show if: flag.strike_outcome == 1 || flag.strike_outcome == 4 || !flag.strike_outcome]` `[flag: port_settlement = strike_deal]` `[flag: strike_unresolved = false]` `[flag: ibicui_port_rota = pending]` `[unions opinion_rv +1]` `[business opinion_rv -1]` `[household +4 @ ibicui]` `→ charges`
   ↳ The delegate reads the hours and the scale twice. Sena signs first. Brandt signs for the operators and asks for her copy.
2. **"Replace the decree with a signed agreement. The Treasury covers the difference this year."** `[show if: flag.strike_outcome == 2]` `[cost: 6 FC]` `[flag: port_settlement = strike_deal]` `[flag: ibicui_port_rota = pending]` `[unions opinion_rv +1]` `[business opinion_rv -1]` `→ charges`
   ↳ > **Lucia Brandt:** "6.0 from the Treasury this year, and from my members after that. I'll sign. I'll also remember who asked." `[room: brandt]`
3. **"Let the decree lapse. The port's old terms stand."** `[show if: flag.strike_outcome == 2]` `[flag: port_settlement = lapsed]` `[flag: ibicui_port_rota = existing]` `[unions opinion_rv -2]` `[cv opinion_rv -1]` `[marco loyalty -1]` `[business opinion_rv +1]` `[-1 WELF]` `→ charges`
   ↳ > **Dorival Sena:** "Then on the ninety-first day I have nothing to show them. You should know what that does to the man who told them to wait." `[room: sena]`
4. **"Fold their demands into the compact talks. The delegates sit beside the Confederation."** `[show if: flag.initiative.labor_compact && !flag.labor_compact]` `[flag: port_settlement = compact]` `[flag: compact_partner = delegates]` `[flag: strike_unresolved = false]` `[flag: ibicui_port_rota = temporary]` `[unions opinion_rv +1]` `[cv opinion_rv +1]` `[+1 WELF]` `→ charges`
   ↳ > **Renata Salgado:** "The port goes into the draft and the delegates get a place at the table. The temporary rota can go on the wall while we settle the registration." `[room: salgado]`
5. **"The port is open and it stays open. There is nothing more to sign."** `[show if: flag.strike_outcome == 3 || flag.strike_outcome == 4]` `[flag: port_settlement = held_out]` `[flag: ibicui_port_rota = existing]` `[business opinion +1]` `[unions opinion -1]` `[+1 FORCE]` `→ charges`
   ↳ > **Lucia Brandt:** "My members will be relieved. I would not call it settled." `[room: brandt]`

## charges

`[if: !flag.marco_arrested || flag.marco_released]` `→ close`

⚙️ Only after the port was reopened by force and the forty-one were kept (`marco_released` at the crisis already withdrew the charges and wrote the amnesty; review round 2 B48). Marco is not in the room: he is one of the forty-one. Salgado, who signs the prosecutor's budget, says what dropping the charges costs her. `strike_amnesty` is read in Marco's kitchen (6.3) and by the Vanguard at the record review.

> **Delegate:** "Forty-one of ours are charged with obstructing a road. Marco Prestes is one of them. Nothing gets signed in good faith while that stands."

> **Renata Salgado:** "I can ask the prosecutor to review the charges for withdrawal. The request goes into the case file with the decision the prosecutor makes." `[room: salgado]`

1. **"The charges stand. A court decides them, not this table."** `[flag: strike_amnesty = false]` `[marco loyalty -1]` `[+1 FORCE]`
   ↳ > **Delegate:** "Then we will see you at the hearings."
2. **"Minister, ask the prosecutor to withdraw them."** `[flag: strike_amnesty = true]` `[flag: marco_released = true]` `[salgado loyalty -1]` `[unions opinion +1]` `[cv opinion +1]` `[marco loyalty +2]` `[-1 FORCE]`
   ↳ > **Renata Salgado:** "I'll make the call today. I would like it recorded that you asked." `[room: salgado]`
   ↳ That evening the prosecutor files the withdrawal. Marco's name is on the list of releases sent to the families.

→ close

## compact | The Compact's Table

⚙️ The compact's middle (labour dossier, `term-compact-table`): both first texts on one table. The question is which wing of labour the government makes official. Sena wants the Confederation to sign alone. The delegate wants the port and the night buses in the text. Brandt wants small contractors exempt for a year. Then whether to register it now, with the port in it, or let the talks run to the pay register (6.2), or pause them.

> **Renata Salgado:** "Both drafts give the workers a roster notice and a pay record they can check. The port delegates also want the Sunday shift and the night buses written in. The employers have both copies for review." `[room: salgado]`

> **Dorival Sena:** "The Confederation has signed for the workers of this state for forty years. We can settle it here today if you'll accept my signature." `[room: sena]`

> **Delegate:** "It holds for the people in his office. Ask the gate who they sent."

> `[if: flag.strike_palliatives]` **Delegate:** "The housing and the buses you paid for in May end this season. That is why we are in a hurry."

1. **"The Confederation signs for the workers."** `[flag: compact_partner = confederation]` `[pm opinion +1]` `[cv opinion -1]` `→ exemption`
   ↳ > **Dorival Sena:** "Thank you. I'll bring the port with me. It may take a while." `[room: sena]`
2. **"Seat the port delegates beside the Confederation."** `[flag: compact_partner = delegates]` `[cv opinion +1]` `[unions opinion +1]` `[business opinion -1]` `[+1 WELF]` `→ exemption`
   ↳ > **Delegate:** "Then the port and the buses are in the text. We'll read every line of it."
3. **"Pause the talks. Justice files both drafts."** `[flag: compact_paused = true]` `[unions opinion -1]` `[business opinion +1]` `[salgado loyalty -1]` `→ close`
   ↳ > **Renata Salgado:** "I'll file both drafts. Nobody at this table will believe they are coming back." `[room: salgado]`

## exemption

> **Lucia Brandt:** "My larger members can keep the new pay record from next month. The small contractors cannot. Give them a year, and the Federation signs." `[room: brandt]`

1. **"No exemption. The same record for every contractor."** `[flag: compact_exemption = false]` `→ register`
   ↳ > **Lucia Brandt:** "Then some of them will sign late and some will close. I'll tell you which." `[room: brandt]`
2. **"Give the small contractors their year."** `[flag: compact_exemption = true]` `[business opinion +1]` `[unions opinion -1]` `[-1 ECON]` `→ register`
   ↳ > **Lucia Brandt:** "A year. I'll hold them to it." `[room: brandt]`

## register

⚙️ Registration is an option here. Registering now writes `labor_compact = true` (the pay register scene of 6.2 is then not needed) and `port_settlement = compact`. Letting the talks run keeps the compact's place in the calendar and still puts the port in the text when the delegates are seated.

> **Renata Salgado:** "With these answers I can register a text this month. Or the talks run on until the payrolls are ready, and we register then." `[room: salgado]`

1. **"Let the talks run. Register when the payrolls are ready."** `[if: flag.compact_partner == 'delegates']` `[flag: port_settlement = compact]` `[flag: ibicui_port_rota = temporary]` `→ close`
   ↳ > **Renata Salgado:** "I'll keep the Wednesday session. We'll circulate the draft and leave the registration date blank." `[room: salgado]`
2. **"Register it now, with the port in the text."** `[flag: labor_compact = true]` `[flag: port_settlement = compact]` `[flag: ibicui_port_rota = pending]` `[cv opinion_rv +1]` `[cp opinion_rv -1]` `[business opinion_rv -1]` `[+1 WELF]` `→ close`
   ↳ The Justice minister sends the inspectorate the effective date and the list of contractors covered. The port terms go to both parties in the registered copy.

## contract | The Port Contract

⚙️ The contract face (economy-state, `econ-port-contract`; economy-market, the concession). A lever of 3.1 is holding the port and runs out this season: the housing or the meals, the operators' floor, or the talks Salgado opened. This is the second lever. The first answer is the middle form (raises tied to what the port moves); when the operators' floor exists, holding them to it comes first. The sectoral agreement needs the port authority to be the state's (`port_authority_sold` hides it).

> `[if: flag.strike_palliatives == 'housing']` **Delegate:** "When the season ends we lose the housing and the bus. We'll have to pay for both out of the same wages we were getting in May."

> `[if: flag.strike_palliatives == 'meals']` **Delegate:** "The kitchens fed us through the winter. The Treasury's money for them ends this season. The wage is the same."

> `[if: flag.port_settlement == 'wage_floor']` **Lucia Brandt:** "My members have paid the floor and run the shift bus since May, for five more years of the concession. They agreed to try it. They would like to know if it is the rule or an experiment." `[room: brandt]`

> `[if: flag.port_talks]` **Renata Salgado:** "The talks you asked me to open have a text now. It needs someone to choose between two clauses." `[room: salgado]`

> **Dorival Sena:** "There are two ways to write it. The operators want the raises tied to tonnage. The Confederation wants a scale for the whole port, with the Treasury standing behind the port authority's share." `[room: sena]`

1. **"The floor becomes the rule. The operators keep paying it for the length of the concession."** `[show if: flag.port_settlement == 'wage_floor']` `[flag: port_wage_floor_until = 999]` `[flag: ibicui_port_rota = pending]` `→ close`
   ↳ > **Lucia Brandt:** "For the length of the concession. I'll tell them it was always going to be." `[room: brandt]`
2. **"Tie the raises to what the port moves."** `[flag: port_settlement = indexed]` `[flag: ibicui_port_rota = pending]` `[unions opinion_rv +1]` `→ close`
   ↳ > **Lucia Brandt:** "Then a good year pays them and a bad year does not ruin us. I can sign that." `[room: brandt]`
   ↳ > **Delegate:** "We'll sign it. We would have liked a number."
3. **"A scale for the whole port. The Treasury stands behind the authority's share."** `[show if: !flag.port_authority_sold]` `[cost: 12 FC]` `[flag: port_settlement = sectoral]` `[flag: ibicui_port_rota = pending]` `[unions opinion_rv +2]` `[business opinion_rv -2]` `[household +4 @ ibicui]` `[+1 ECON]` `[+1 WELF]` `→ close`
   ↳ > **Dorival Sena:** "A scale, signed by the state. That I can take to the gate today." `[room: sena]`
   ↳ > **Lucia Brandt:** "12.0 from the Treasury, and my members pay the same scale without the Treasury behind them." `[room: brandt]`
4. **"The existing agreement stands. The port has its contract."** `[flag: port_settlement = plain]` `[flag: ibicui_port_rota = existing]` `[unions opinion_rv -1]` `[business opinion_rv +1]` `[-1 WELF]` `→ close`
   ↳ > **Delegate:** "All right. When the men ask me what we got out of meeting you I'll have to tell them nothing's changed."

## grievance | The Sunday Shift

⚙️ The plain grievance: no strike, no compact, no lever. The approved table of the earlier draft, with its three answers. The temporary schedule settles nothing and leaves `port_settlement` unset.

The port office has brought the loading schedule. The workers' delegate has a copy of the proposed shift agreement.

> **Delegate:** “The Sunday shift is still on the schedule. Half the names on it worked last Sunday.”

> **Director:** “We have two ships waiting. If we postpone the shift, I'd like us to agree who calls their agents.”

1. **"Agree a temporary schedule while Labour mediates."** `[flag: ibicui_port_rota = temporary]` `→ close`
   ↳ The delegate checks the hours and pay. Both sides sign the Sunday schedule and give Labour a copy.
2. **"Run the port under the existing agreement."** `[flag: ibicui_port_rota = existing]` `[flag: port_settlement = plain]` `[unions opinion_rv -1]` `[business opinion_rv +1]` `[-1 WELF]` `→ close`
   ↳ The director asks the operators to report departures and any changes before the next shift.
3. **"Offer a permanent settlement within the port's budget."** `[show if: (flag.port_appointed == 'merit' || flag.port_appointed == 'opp') && !flag.port_director_moved && !flag.port_authority_sold]` `[flag: ibicui_port_rota = pending]` `[flag: port_settlement = sectoral]` `[unions opinion_rv +1]` `[+1 WELF]` `→ close`
   ↳ The delegate takes the terms to the members before the port makes its announcement.

## close

> `[if: flag.port_settlement == 'strike_deal' || flag.port_settlement == 'indexed' || flag.port_settlement == 'sectoral' || (flag.port_settlement == 'compact' && flag.labor_compact)]` **Delegate:** "The members vote on it Thursday. They will ask when the rate shows on the slip."

> `[if: flag.compact_paused || flag.port_settlement == 'plain' || flag.port_settlement == 'lapsed' || flag.port_settlement == 'held_out']` **Dorival Sena:** "I'll tell them what was decided. I'd rather you were not at the gate when I do." `[room: sena]`

1. **Go down to the gate**

→ END
