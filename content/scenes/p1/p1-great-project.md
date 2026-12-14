---
id: p1-great-project
title: "The First Great Project"
kind: briefing
location: capital
required: true
scheduled: true
background: blue-room
portraits: [livia, marne, fontes, mertens]
chapter: 1
turn: 3
---

⚙️ The one decision of chapter 1 that costs real money later, and the answer to "who will you be?" in works. A priority, not an order: the price, the contractor and who runs it come at 3.1 and 3.3. Marne wants to build; Fontes wants a payment schedule he can keep. Each reply says what the choice changes for people: the mine and the railway are about output, the sanitation works about how people live. Earlier decision answered for: the three pitches at Planning. Who answers for this one: Marne and Fontes at 3.1 (`p2-contractor`); Iracema Tuyú (`p2-site-taua`), the Tapira producers (`p2-site-rail`) or the Tamarin residents (`p2-site-tamarin`) at 3.1; Marco in his kitchen ("the pipe is still where it was", `p2-celia`, `p3-marco`); the signature page at 3.3. Compass: none here. A priority is not yet a direction: who owns the works moves ECON at the award (3.3). The sanitation works would be +1 WELF; it is left unmarked for now because one point on this choice moves the first budget vote and the constitutional counts, which were calibrated without it (see `_COMPASS-COVERAGE.md`). The engine keeps `project.<id>` = selected / held / awarded / operating in step with this flag (src/game/course.ts). Not built: the optional second order of the great-projects dossier (`great_project3`); it needs the award slots generalised in the engine first.

## opening

The Blue Room is much quieter than it was during your first cabinet meeting. Five chairs have been arranged at one end of the table, and the staff have left three project summaries at your place.

Livia is standing beside a small display board.

> **Livia Harvan:** "We've received the updated proposals from Planning and Treasury. Tobias has a team ready to start on the drawings. We've got enough people for one job at a time."

Fontes opens his folder.

> **Alexander Fontes:** "I would recommend establishing a priority today. We can examine whether there is room for additional investment once the full budget is prepared."

Marne nods.

> **Tobias Marne:** "That will allow us to begin the detailed work on the proposal you select."

A blue pencil line runs through the margins of three of the drawings. You put the sheets together. It's the same river.

> **Lara Vento:** "Is this the one they were writing about in the paper? The low reading at Atiaiaba?"

> **Tobias Marne:** "That was the Arvane. This is the Ibira. Follow it up from Tekoku and you pass the mills in Ibicuí, the farms in Tapira and then our site at Tauá."

> **Lara Vento:** "Who's got the figures for the whole length of it?"

> **Tobias Marne:** "I can get you five very good sets of figures. The dates won't match."

Fontes has left the signature box on his payment schedule empty.

Mertens takes his seat.

> **Caio Mertens:** "And give me something to discuss with the senators."

He looks over Marne's shoulder at the board.

> **Caio Mertens:** "Tobias, if I go to Tapira and tell them the railway will get their grain to the port more cheaply, when can I say they'll see the difference?"

> **Tobias Marne:** "As soon as we open the first stretch. We can use the existing junction."

> **Alexander Fontes:** "Which farmers are you talking about?"

Marne gets up and traces a short section of the route with his finger.

> **Tobias Marne:** "Anyone who can get a load here by road."

> **Alexander Fontes:** "That's what I thought. The growers further inland could be paying the same haulage bill for years. They'd be paying their share of the railway from the first day."

> "Have you allowed for that in the figures you've given me?"

> **Alexander Fontes:** "In mine, yes. Tobias has a different estimate of how far a lorry can get in a morning."

> **Tobias Marne:** "I had a driver take me out there last month. Alexander's still using the times from before they resurfaced the road."

Fontes leans across to look at the junction.

> **Alexander Fontes:** "Let me have those times, then. I'll run it again."

→ counsel

## counsel

1. **"Alexander, what can Treasury expect back?"** `[once]` `→ finance`
2. **"Tobias, where could we begin work first?"** `[once]` `→ delivery`
3. **"Livia, what are the wider consequences?"** `[once]` `→ politics`
4. **"Caio, what should I expect from Congress?"** `[once]` `→ congress`
5. **"Could we undertake more than one?"** `[once]` `→ additional`
6. **"I'm ready to select a priority."** `→ choice`

## finance

Fontes gives you his copy of the estimates. Two columns run down the page, one for Treasury receipts and one for what it will cost to keep each project operating.

> **Alexander Fontes:** "We'd spend a good deal on the mine before we sold the first shipment. After that, it could earn the Treasury quite a bit. We'd be paying for the railway for years. Most of what we'd get back would come from taxes on the businesses along the line."

> **Alexander Fontes:** "Finishing the sanitation works would ordinarily be the least expensive of the three, because much of the infrastructure has already been built. The outstanding contractual terms will matter."

1. **"Which has the most predictable financial return?"**
   ↳ > **Alexander Fontes:** "I can give you a fairly good estimate of what a family saves once they're connected to the water supply. For the mine I'd have to guess what the ore will sell for, and for the railway, how much freight we'll carry."
2. **"Thank you."**

→ counsel

## delivery

> **Tobias Marne:** "I'd send an inspector out to the sanitation works tomorrow if we could settle the contract. We could also start on one section of the railway while we're still working out the rest of the route. The mine will take longer. We have surveys to do and agreements to reach before we can even start on the access roads."

1. **"Can we monitor the projects directly from the presidency?"**
   ↳ > **Tobias Marne:** "Certainly. My office can prepare progress reports and arrange visits when there are particular matters you want to review."
2. **"All right."**

→ counsel

## politics

Livia points to the three project locations.

> **Livia Harvan:** "The mineral development will attract international interest and require engagement with the communities in Ibira. The railway has a broad regional constituency, particularly among producers and businesses. The sanitation works will be important to a great many families in the cities."

> **Livia Harvan:** "The last of those is also associated with President Luz and our coalition's leading party. We should be prepared for questions about the previous contracts."

1. **"What would the indigenous communities expect from the government?"**
   ↳ > **Livia Harvan:** "We would need to speak with the affected communities. Their concerns may include land, environmental protection and the arrangements for sharing any local benefits."
2. **"Which regions would see the earliest improvements?"**
   ↳ > **Livia Harvan:** "Probably Ibicuí. There are streets in Katanaí where all that's left to do is connect the houses. It'll be a while before anyone can put a consignment on a train."
3. **"Understood."**

→ counsel

## congress

> **Caio Mertens:** "We'll need sufficient support for the budget. Most parties have members who would welcome at least one of these proposals, though they will want to see the details."

> **Caio Mertens:** "If we choose the railway, several senators will have suggestions about the route. If we choose the mine, there will be questions about the partners. And with sanitation, I expect the contracts to receive particular attention."

1. **"I won't make commitments to contractors in exchange for support."** `[show if: flag.patronage_redline]`
   ↳ He nods.
   ↳ > **Caio Mertens:** "I remember. I can talk to a senator about what his district needs without asking who he wants to build it."
2. **"We'll discuss congressional support when the budget is ready."**
   ↳ > **Caio Mertens:** "I'll prepare the ground in the meantime."
3. **"Thank you."**

→ counsel

## additional

Fontes glances at Marne.

> **Alexander Fontes:** "Possibly. How much are you prepared to borrow? And what else would you be willing to give up in the budget?"

> **Tobias Marne:** "Let's have another look when the budget's ready. I'll have a few more proposals for you by then."

> **Alexander Fontes:** "I would prefer not to commit the same money twice."

→ counsel

## choice

1. **"Develop the rare earths in Ibira."** `[flag: great_project = 1]`
   ↳ > **Tobias Marne:** "I'll take the survey up to Ibira. I'd like the communities there to see the sites we're considering."
   ↳ > **Alexander Fontes:** "It is the one that can pay for itself. Until it opens, the people who see a difference live in Ibira."
2. **"Develop the national railway."** `[flag: great_project = 4]`
   ↳ > **Tobias Marne:** "The junction can come into use ahead of the full line. We still need a route the local offices can act on."
   ↳ > **Alexander Fontes:** "It pays back slowly and to many people. The producers along the line will notice first."
3. **"Finish the housing and sanitation works."** `[flag: great_project = 6]`
   ↳ > **Tobias Marne:** "The survey lists the streets that can be connected first. The contract still has to cover that work."
   ↳ > **Alexander Fontes:** "The families on the hills above Katanaí should see quite a saving on water. It'll hardly register in our output figures."
4. **"Leave the capital uncommitted."** `[flag: great_project = 0]`
   ↳ > **Alexander Fontes:** "I’ll keep the estimates. No one can order work against them."
