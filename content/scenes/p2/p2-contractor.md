---
id: p2-contractor
title: Who Builds It
kind: briefing
location: capital
token: project
portraits: [marne, fontes]
background: planning-model-room
chapter: 3
turn: 1
scheduled: true
when: "flag.great_project > 0"
---

⚙️ First great-project follow-up (DECISIONS: contractor choice). Branches on great_project via one-option routing. Projects never fail; this choice changes cost, speed, corruption risk and foreign relations. Marne wants to build and knows the firms; Fontes wants accounts he can read. Earlier decisions answered for: the priority given at 1.3 and, for the sanitation works, where the Corvel binder went (`corvel_to_salgado`, `corvel_held`, `corvel_costed`). Who answers for the builder: the people on the site this same turn (`p2-site-taua`, `p2-site-rail`, `p2-site-tamarin`, which reads the contractor), Ambassador Pryce or the envoy Sadrah (`p2-pryce`, `p2-sadrah`), the signature page at 3.3 (the foreign concession exists only with a foreign partner on the works), and the incident at 4.1 (`p3-project-incident`). Pace (engine, src/game/term.ts): Kunasaian firms chosen directly start a turn sooner; an open tender is a turn slower; for the mine the Zharani partner is a turn sooner and the Arennian firm a turn slower, as the lines say. Compass: Kunasaian firms chosen directly +1 IDEN; the Arennian or the Zharani partner -1 IDEN; an open international tender -1 ECON. Course: paying Corvel's prices and the directly chosen firms are rules bent (the voice follows Corvel only); renegotiating annex nine is a line held.

## opening

Marne and Fontes meet you in the model room at the Ministry of Planning. The side table has been cleared of model buildings. In their place are the latest proposals and one sheet from the Treasury comparing the prices.

> **Tobias Marne:** "I'd like to know who we can start talking to about the work. The engineers are still checking the site. You'll see the first order for signature once they tell us what we can build there. We can settle who'll run it a little later."

1. **Hear the options** `[show if: flag.great_project == 1]` `→ mine`
2. **Hear the options** `[show if: flag.great_project == 4]` `→ rail`
3. **Hear the options** `[show if: flag.great_project == 6]` `→ sewer`

## mine | The Mine

Marne opens the Tauá folder at a map of the river. Someone has pencilled the width of the existing road at the point where it meets the landing.

> **Tobias Marne:** "The first work is the road and the landing. The firms from Tapira know that kind of job and can get a crew there quickly once we sign. They'd need specialist help when we get to the rare earths."

> **Tobias Marne:** "Halvard Minerals, the Arennian firm, would work with a state company and bring its own processing technology. The Zharani firm would also work with a state company. Its offer includes money for the road and the port, which would let us move faster once those works are cleared."

Fontes points to the amounts due before construction.

> **Alexander Fontes:** "Halvard is the one lenders know best. It takes longer to settle and we'd have to commit another 10.0 now to prepare the agreement. The Zharani offer brings in 10.0 now towards the preparatory work. They'll want a long agreement to buy the ore. The Tapira firms put us between the two on price, and with the direct appointment we'd need our own check on what each firm charges."

1. **"The national consortium."** `[flag: contractor = 1]` `[opp opinion +2]` `[marne loyalty +2]` `[+1 IDEN]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[flag: project_progress += 1]`
   ↳ > **Tobias Marne:** "I'll ask them to hold a crew. They say they can be on site within a month of a signed order."
   ↳ > **Alexander Fontes:** "Ask for separate accounts from each firm. I'll want to see them every month."
2. **"The state company with Halvard Minerals."** `[cost: 10 FC]` `[flag: contractor = 2]` `[federation relation +2]` `[zharan relation -1]` `[-1 IDEN]` `[flag: clean_extraction = true]`
   ↳ Fontes marks the 10.0 on his sheet.
   ↳ > **Tobias Marne:** "I'll tell Halvard to start drafting its part of the agreement. I want its proposal to say who will test the waste water and where the results go. Ambassador Pryce will want to hear we're talking."
3. **"The state company with the Zharani partner."** `[gain: 10 FC]` `[flag: contractor = 3]` `[zharan relation +2]` `[federation relation -2]` `[-1 IDEN]` `[flag: zharan_in_ibira = true]`
   ↳ > **Tobias Marne:** "I'll ask the Zharani firm to send its road schedule to our engineers. We'll need it when we know which land the order can cover."
   ↳ > **Alexander Fontes:** "I'll put the advance on the Treasury sheet and ask for the terms on the ore separately."

→ close

## rail | The Railway

Marne puts a ruler across the railway map where the proposed line leaves Tapira.

> **Tobias Marne:** "Four Kunasaian firms can do this kind of work. We could go to them directly, one section at a time. An international tender would take longer. The Zharani state firms would be hard to beat on price. We could also run a tender that requires local partners and workers. We'd need some time to write those terms."

> **Alexander Fontes:** "Direct contracts get us to a start sooner. We'd have fewer bids to show whether we're getting a fair price. The open tender lets us release 10.0 from what we set aside against the direct prices. With local requirements, I'd keep the current estimate until we see who bids."

1. **"Direct contracts with the Kunasaian firms."** `[flag: contractor = 1]` `[opp opinion +2]` `[marne loyalty +2]` `[+1 IDEN]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[flag: project_progress += 1]`
   ↳ > **Tobias Marne:** "I'll get schedules from all four. Their crews can be ready as soon as we have a signed order and a cleared site."
2. **"An open international tender."** `[gain: 10 FC]` `[flag: contractor = 3]` `[zharan relation +1]` `[unions opinion -1]` `[marne loyalty -1]` `[-1 ECON]`
   ↳ Marne taps the part of the schedule reserved for bids.
   ↳ > **Tobias Marne:** "We'll have to allow for the tender before we can name a start date. I'll tell the unions which bidders we expect to see."
   ↳ > **Alexander Fontes:** "I'll release the 10.0 in the meantime."
3. **"The mixed model."** `[flag: contractor = 2]` `[unions opinion +1]` `[fontes loyalty +1]`
   ↳ > **Tobias Marne:** "Give us three months to write the requirements. I'll ask the unions and the local firms what they would need to take on a section with a partner."

→ close

## sewer | The Sanitation Works

Fontes sets the Corvel binder between you and Marne. A tab marks annex nine, where the prices for the unfinished work are listed.

> **Alexander Fontes:** "Corvel still holds the contract. We can negotiate the prices for the work that remains, pay what's listed here, or seek to end the agreement and put the rest out to tender."

> `[if: flag.corvel_to_salgado]` **Alexander Fontes:** "Justice took a copy when you sent the binder over. They're checking how the prices were set and what grounds the government has to end the contract. They haven't advised us to send a termination notice yet."

> `[if: flag.corvel_held]` **Alexander Fontes:** "We kept the binder at Treasury until the budget passed. I brought it back out for this meeting. Corvel is still quoting the prices it gave us then."

> `[if: flag.corvel_costed]` **Alexander Fontes:** "Here's the comparison you asked for. Corvel's price for laying some of the remaining pipe is well above what other public works have paid. We can take those invoices to the negotiations."

> **Alexander Fontes:** "Renegotiation could take months. Staying on the existing prices takes another 10.0 from us now. If we move to end the contract, Corvel says it will go to court. We could lose a year waiting to bring in another firm."

> **Tobias Marne:** "Corvel called twice to ask whether to keep a crew free. They say two weeks to bring it back once they have a signed order. Before I give them a date, the engineers have to check what the crew can use and which streets the order can cover."

1. **"Renegotiate. Every price in annex nine."** `[flag: contractor = 2]` `[fontes loyalty +2]` `[mertens loyalty -1]` `[flag: path_hold += 1]`
   ↳ Fontes takes the price schedule out of the binder.
   ↳ > **Alexander Fontes:** "I'll take this to Corvel myself. I'll ask them to separate what they still have to supply from what we already paid them to put on site."
2. **"Pay their prices. People have waited eight years."** `[cost: 10 FC]` `[flag: contractor = 1]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[flag: project_progress += 1]` `[approval +2 @ ibicui]` `[flag: voice += 1]`
   ↳ > **Tobias Marne:** "I'll tell Corvel to hold the crew. They can give us a schedule once they see the survey."
   ↳ > **Alexander Fontes:** "I'll book the extra 10.0 against the existing prices. Any new claim still needs a review."
   ↳ `[if: flag.voice_tone == 'tentative']` *People on the hill have heard enough about the contract.*
   ↳ `[if: flag.voice_tone == 'fluent']` *Argue about the prices and the schedule slips again.*
   ↳ `[if: flag.voice_tone == 'bored']` *Their price, then.*
   ↳ `[if: flag.voice_tone == 'hold']` *Eight years of waiting, and you paid annex nine as written.*
   ↳ `[if: flag.voice_tone == 'harden']` *Pay what they ask. Get the crew back up the hill.*
3. **"Cancel the contract and tender the rest."** `[flag: contractor = 3]` `[salgado loyalty +1]` `[approval -2 @ ibicui]` `[flag: corvel_lawsuit = true]`
   ↳ Fontes closes the binder with the tab still showing.
   ↳ > **Alexander Fontes:** "I'll ask Renata to prepare the notice. We need her advice on what can continue if Corvel files in court."
   ↳ > **Tobias Marne:** "I'll start the tender papers. The site office can still tell us what condition the old work is in."

`[if: flag.contractor == 3]` `→ tender`

→ close

## tender | The Uncontested Work

> **Tobias Marne:** "Corvel can dispute the half-built mains. Nobody disputes that the street trenches still have to be dug. I can put that part out on its own if Treasury will certify a price for it."

> `[if: flag.corvel_costed]` **Alexander Fontes:** "I can certify that today. The comparison you had me do lists the trench prices separately."

> `[if: !flag.corvel_costed]` **Alexander Fontes:** "I can take a surveyor off the ministry estimates to certify that lot this week. Otherwise we wait for the whole tender."

1. **"Keep the works in a single tender."** `→ close`
   ↳ Marne puts the trench schedule back with the disputed mains.
2. **"Use the certified prices. Tender the trenches separately."** `[show if: flag.corvel_costed]` `[flag: corvel_separate_lot = true]` `→ close`
   ↳ Marne gives the site office the trench schedule. Corvel's claim on the old mains stays with Justice.
3. **"Take the surveyor off estimates and tender the trenches separately."** `[show if: !flag.corvel_costed]` `[cost: 1 PT]` `[flag: corvel_separate_lot = true]` `→ close`
   ↳ Fontes moves the estimates meeting. The surveyor and Marne take the trench schedule downstairs.

## close

Marne makes a note on the cover of the file and sets it aside for the works office. Fontes takes the price sheet with him.

1. **Thank them** `[flag: seen_contractor = true]`

→ END
