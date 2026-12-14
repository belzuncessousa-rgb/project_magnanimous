---
id: term-rival-ticket
title: "The Other Ticket"
kind: briefing
location: capital
required: true
chief_of_staff: true
chapter: 8
turn: 3
order: 0
when: "flag.campaign_petition && flag.candidate && !flag.withdrawn && !flag.election_winner && !flag.runoff"
background: president-office
portraits: [mertens, kesht, salgado, livia, keln, daur, vando]
---

## opening

Two weeks before the first ballot, Mertens brings the latest returns from the district offices. He has folded one page back.

> **Caio Mertens:** "That column is meant to be a forecast of our vote. They appear to have counted every civil servant and everybody married to one."

> **Lara Vento:** "Put the husbands and wives back where they were. How do we look?"

> `[if: flag.record.runoff_rival == 'solano']` **Caio Mertens:** "Solano's the one I'd expect to see in the second round."

> `[if: flag.record.runoff_rival == 'lucas']` **Caio Mertens:** "Lucas has the best chance of keeping you from a majority."

> `[if: flag.candidate == 'cp']` **Caio Mertens:** "Lucas is on your ticket. The Movement is fighting for the very people you used to bring to the polls."

> **Caio Mertens:** "I wouldn't stake my job on any of it."

He has also brought back the district officers' envelope. This time there's a reply form inside.

> `[if: flag.political_service == 'vanguard']` **Caio Mertens:** "Keln refused to bring this in. The people you gave the appointments to went round her."

> `[if: flag.political_service == 'presidency']` **Caio Mertens:** "Your district secretaries think this falls under their agreement with you. I told them you'd promised jobs."

> **Darian Kesht:** "They're asking you to authorise the murder of a presidential candidate."

> `[if: flag.valadares_order == 'refused']` **Lara Vento:** "I already answered that question when they asked it about Valadares."

> **Darian Kesht:** "I'm asking you to turn them over to Justice. Another name would go on the ballot. The Senate would still be sitting on Monday."

→ answer

## answer

1. **"No. We're going to the polls with the names on that sheet."** `[flag: rival_order = refused]` `→ END`
2. **"Send the proposal to Justice. I'm closing the office."** `[flag: rival_order = referred]` `[flag: service_closed = true]` `[flag: path_hold += 1]` `→ END`
   ↳ > **Darian Kesht:** "I'll stay for the handover. Your secretary can give the staff their letters this afternoon."
3. **"I'll make my decision if there's a second round."** `[flag: rival_order = wait]` `→ END`
   ↳ > **Caio Mertens:** "You may be the one who doesn't qualify."
4. **"I want to discuss Lucas Belzens."** `[show if: flag.candidate != 'cp' && flag.running_mate != 'lucas']` `→ lucas`
5. **"I want to discuss Edvar Solano."** `→ solano`

## lucas

> `[if: flag.bond.lucas >= 2 && !flag.lucas_breach]` **Caio Mertens:** "Last Thursday I sat next to him while he rang you. He spent the first ten minutes asking about your family."

> `[if: flag.lucas_breach]` **Caio Mertens:** "He told me he'd never take your word again. He still came to the forum."

> **Darian Kesht:** "Trembolo leads the Capital bench. He'd ask for the nomination. The family still has friends in every district of Tapira."

1. **"Leave Lucas alone. Let's go back to the sheet."** `→ answer`
2. **"I authorise the killing of Lucas Belzens."** `[flag: rival_order = lucas]` `[flag: rival_round = first]` `[flag: path_harden += 3]` `[kesht loyalty -4]` `[+2 FORCE]` `→ return`

## solano

> `[if: flag.nf_channel == 'open' || flag.nf_channel == 'tekoku']` **Caio Mertens:** "Daur was the one who arranged your first meeting. He knows exactly what you asked the Front for."

> `[if: flag.solano_uncle && !flag.solano_breach]` **Caio Mertens:** "Have you spoken to him since you did that favour for his family?"

> **Darian Kesht:** "Daur founded the Front. Solano won votes outside Tekoku that Daur never could. In Atiaiaba it's the other way round."

1. **"Leave Solano alone. Let's go back to the sheet."** `→ answer`
2. **"I authorise the killing of Edvar Solano."** `[flag: rival_order = solano]` `[flag: rival_round = first]` `[flag: path_harden += 3]` `[kesht loyalty -4]` `[+2 FORCE]` `→ return`


## return | The New Ticket

`[if: flag.rival_order == 'lucas']` `→ capital`

`[flag: rival_dead = solano]` The commission adjourns for three days after the murder of Edvar Solano. The National Front nominates its founder, Senator Henrick Daur, by a show of hands.

> `[if: flag.solano_uncle && !flag.solano_breach]` **Livia Harvan:** "His sister rang. She wanted to know if you'd received the letter about their uncle. I said I'd ask you."

> `[if: flag.bond.solano >= 2 && !flag.solano_uncle && !flag.solano_breach]` **Livia Harvan:** "Solano's office has sent back the copy of the agreement you gave him. He'd written his home number on the cover."

> `[if: flag.nf_line == 'south']` **Caio Mertens:** "Daur took the train to Atiaiaba and read them his old speech about the South. He had the square full before the party had printed a poster."

> `[if: flag.nf_line != 'south']` **Caio Mertens:** "The first thing Daur did was cancel the tour. He wants every governor to come to Tekoku."

> `[if: flag.fff_endorses == 'solano']` **Caio Mertens:** "Muul is already calling the pastors. Half of them say the promise they made was to Edvar."

> **Henrick Daur:** "Our party will contest this election. We'll be asking the Senate for a public hearing. I'd like your answer before I finish this press conference."

→ response

## capital

`[flag: rival_dead = lucas]` The commission adjourns for three days after the murder of Lucas Belzens. The Capital Party chooses its Senate leader, Vando Trembolo, to take his place.

> `[if: flag.lucas_workshop == 'daughter' || flag.lucas_return == 'apology']` **Livia Harvan:** "His daughter is coming home from Arenza. The family would like the party to leave her off the programme."

> `[if: flag.bond.lucas >= 2 && !flag.lucas_breach]` **Caio Mertens:** "I spent a good part of last year wondering whether he'd end up standing beside you."

> `[if: flag.farm_title == 'transfer' && flag.farm_registered]` **Caio Mertens:** "The landowners in Tapira are paying for Trembolo's first rally. They're taking him round the same farms where we issued the titles."

> `[if: flag.record.economy_outcome == 'contraction']` **Caio Mertens:** "Trembolo's brought out the accounts of a dozen firms whose orders dried up this year. Every business association in the country wants him to come and speak."

> **Caio Mertens:** "He's kept the party finance people. Three of Lucas's city organisers have gone home. I wouldn't count on their voters following him."

The switchboard puts the new candidate through.

> **Vando Trembolo:** "I have to give a statement in ten minutes. Can I tell them you'll appear at a public hearing into the President's political office?"

→ response

## response

1. **"Yes. Close the office. I'll give evidence in person."** `[flag: succession_response = inquiry]` `[flag: service_closed = true]` `[flag: service_public = true]` `[flag: path_hold += 1]` `→ inquiry`
2. **"The office stays. I'll answer the Senate after the election."** `[flag: succession_response = defy]` `[flag: service_public = true]` `[flag: path_harden += 1]` `→ defy`

## inquiry

> **Renata Salgado:** "The clerk wants the original appointment orders. The hearing will go ahead whoever wins."

> `[if: flag.political_service == 'vanguard']` **Ziara Keln:** "They've called an extraordinary conference. I'll have to explain why the appointments I guaranteed have just been cancelled."

> `[if: flag.political_service == 'presidency']` **Caio Mertens:** "I'll ring the governors. They've had district offices waiting months to do their own hiring again."

→ END

## defy

> **Caio Mertens:** "They've got signatures from both opposition benches. They're going to read your answer at every meeting from now until polling day."

> **Darian Kesht:** "The Senate has called me as a witness. I'll attend."

→ END
