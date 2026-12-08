---
id: p2-site-tamarin
title: The Works on the Hill
kind: conditional
location: katanai
token: project
when: "flag.great_project == 6"
portraits: [marne, fontes]
background: construction-site
chapter: 3
turn: 1
scheduled: true
---

⚙️ Staged sanitation oversight. Contractor flag records strategy, not proof a contract is signed. Branches describe current negotiation/provisional state unless verified signed. No spending or construction automatically bypasses legal restrictions. Preserve site_audit/site_visits/seen_site_visit; effects deferred. Marne wants the crews back; Fontes wants the figures reviewed first; the inspecting engineer answers for what was actually built. Earlier decisions answered for: the Corvel option taken at the Ministry this turn (`contractor`: the scene has a face for each), and the promise made in Celia's kitchen at 1.3 (`promised_mother_street`, `mother_street_guaranteed`: "the street I mentioned"). Who answers for these: the signature page at 3.3 (`term-award-1-6`: Tamarin's upper lane can be the first order only if the estimate was asked for here); Marco and Celia on the hill (`p2-celia` at 3.2: whether the pipe is moving); the strike meter (`site_visits` lowers it: people see someone come back). No compass here: oversight informs. Asking for her mother's street to go first is left untagged on the course; the order itself is signed at 3.3.

## arrival

The treatment plant stands near the waterfront outside Katanaí. The concrete tanks are in place. Along the wall of the pump house, lengths of pipe lie under a tarpaulin weighted down with bricks.

Marne meets you at the gate with Fontes. A woman in work boots leads you over to a folding table in the shade. Marne introduces her as the engineer in charge of checking what the old crews built. She spreads out the site plan and takes a tape measure out of her pocket to hold one corner down.

> **Tobias Marne:** "I'd like to get a crew back here as soon as we can. First I want you to see what we'd be asking them to finish."

> **Inspecting Engineer:** "We checked the concrete before we came out to look at the streets. The tanks we tested held. There's still a gap between the pump house and the main line. You can see the end of the pipe from here."

She points to a capped pipe beside the fence. Fontes sets the Treasury's estimate down next to the plan.

> **Alexander Fontes:** "The old figures assumed we'd be picking up the work where the crews left off. Let's go through what we know now."

→ status

## status

1. **Review the existing-contract approach.** `[show if: flag.contractor == 1]` `→ existing`
2. **Review the renegotiation.** `[show if: flag.contractor == 2]` `→ renegotiation`
3. **Review the proposed change of contractor.** `[show if: flag.contractor == 3]` `→ termination`
4. **Review the current position.** `[show if: !(flag.contractor >= 1)]` `→ pending`

## existing

> **Tobias Marne:** "Corvel sent us a proposal to bring its crews back under the existing terms. They've also sent a bill for replacing equipment that spent years in storage."

> **Alexander Fontes:** "A claim, at this point. The contract says who was supposed to look after the equipment. I'll check that against the inspection before I tell you which costs we owe."

The engineer sets the delivery inventory beside the claim.

> **Inspecting Engineer:** "I can show you which of these items were already on site when work stopped."

→ questions

## renegotiation

> **Alexander Fontes:** "Corvel has come down on some of the prices in annex nine. They're still quoting the original rate for several of the big items at the plant. I asked them to show me what that rate includes."

> **Tobias Marne:** "In the meantime, can we give them a list of what we actually need?"

> **Inspecting Engineer:** "For the plant, yes. Give me the results of the street survey before you ask them for a price on the connections."

→ questions

## termination

> **Alexander Fontes:** "Justice is reviewing the grounds for ending the agreement. Corvel has already warned us it will contest termination. Before anyone new takes the site, we need to know what the lawyers can clear."

Marne looks over at the pump house.

> **Tobias Marne:** "We can get the tender documents ready. I'd like them to say which equipment a new crew can use and which they'll be expected to bring."

> **Inspecting Engineer:** "I'll keep a copy of the inspection record for Justice. Some of that equipment is still in Corvel's inventory."

→ questions

## pending

> **Alexander Fontes:** "The existing contract is still in force. We haven't decided how to handle the rest of the work. A revised estimate would give us something to compare with Corvel's prices."

> **Tobias Marne:** "Let's have the engineer finish the survey, then. We'll need that whichever way we go."

→ questions

## questions

1. **"What additional work has the inspection identified?"** `[once]` `→ assessment`
2. **"Can we improve service for some households before the whole project is complete?"** `[once]` `→ partial`
3. **"How are the neighbourhoods being kept informed?"** `[once]` `→ residents`
4. **"Has the report covered the street I mentioned?"** `[show if: flag.promised_mother_street]` `[once]` `→ family`
5. **"Let's decide how to follow up."** `→ decision`

## assessment

The engineer lays two photographs on the plan. One shows the inside of the pump house. The other shows the bolts that hold a motor to its base. There is rust on the threads.

> **Inspecting Engineer:** "We found water in that motor housing. The workshop can open it and tell us if it can be repaired. On the hill, we still have to test the buried sections before we count them as usable."

> **Tobias Marne:** "How much of the pipe would you have to dig up for that?"

> **Inspecting Engineer:** "We can reach most of it through the inspection covers. There's one stretch where the drawings disagree with what's in the street. We'll start there."

Fontes looks down the list of equipment.

> **Alexander Fontes:** "Put the repair and replacement prices on separate lines. I'd like to see the workshop's findings before we price a new motor."

→ questions

## partial

The engineer turns the plan so the streets face you and runs a finger down the line that leads back to the plant.

> **Inspecting Engineer:** "We could open a section at a time. Every house in the first group would need a continuous line to the plant, and the plant has to be able to treat what comes down it. On some streets we'd need to finish the next block first."

> **Tobias Marne:** "Show us which groups of houses could be served on their own. We can take that to the work order."

> **Inspecting Engineer:** "I'll include the tests we'd have to pass before each group could start using the connection."

→ questions

## residents

Marne waves over a woman waiting by the gate. She lives in the lower blocks and has been collecting questions for her neighbourhood association. She opens a small notebook where several addresses are written beside telephone numbers.

> **Resident:** "The district office told us to watch the noticeboard. The date on it came and went. We kept the lane clear so the truck could get in. Can somebody tell us which streets still need an inspection?"

The engineer looks at the top address in the notebook.

> **Inspecting Engineer:** "That's one of the streets we still have to survey. I can tell the district where we're going next. A date for connecting the houses will take longer."

1. **"Publish an updated schedule once the milestones are verified."**
   ↳ > **Tobias Marne:** "I'll get that old notice taken down. As soon as we've checked the dates, we'll put up two lists, one for inspections and one for connections."
   ↳ > **Resident:** "Could you put a copy by the bus stop? More people go past there than past the office."
   ↳ Marne writes down the suggestion.
2. **"Arrange regular briefings with the neighbourhood associations."**
   ↳ > **Tobias Marne:** "I'll ask the municipalities to arrange them. I'll send someone who can explain the survey street by street."
   ↳ > **Resident:** "After six, if they can manage it. I can get most of my neighbours there after work."
3. **"Understood."**
   ↳ The woman tears a page out of the notebook and gives it to the engineer.
   ↳ > **Resident:** "Here's my number. Call me before you come up. The cover by number twelve is under somebody's doorstep now."

→ questions

## family

Marne asks the engineer to find the upper lane in Vila Tamarin. She follows the bend in the hill with the end of her pencil.

> **Inspecting Engineer:** "Your mother's lane is on the survey. The houses are still using the tanks. We need to check the line below them before we can say how much work it would take to connect them."

1. **"I made a commitment that the street would be connected."** `[show if: flag.mother_street_guaranteed]`
   ↳ > **Tobias Marne:** "I'll make sure you have an answer to give them after the survey. We'll be able to tell them what has to be done before we can give them a date."
   ↳ > **Inspecting Engineer:** "I'm due back up there. I'll ask the district office to come with me so they hear the same thing the residents do."
2. **"Make sure it is assessed alongside the other streets."**
   ↳ The engineer looks over the list of sites to check.
   ↳ > **Inspecting Engineer:** "It's on the same sheet as the next two streets down. We'll check the line under all three while we're there."
3. **"Bring me an estimate for putting Tamarin's upper lane into the first order."** `[flag: tamarin_first_phase_estimate = true]`
   ↳ > **Tobias Marne:** "I'll have both estimates ready when you see the work order. There's one street crew. If the upper lane goes first, the lower blocks will need a later order."
   ↳ The engineer pulls a fresh sheet from under the plan.
   ↳ > **Inspecting Engineer:** "I'll price the lane separately and show you how many houses each order would connect."

→ questions

## decision

Marne moves the tape measure aside and folds the plan back at the edge of the table.

> **Tobias Marne:** "We can finish the survey under the current plan. How would you like us to follow up?"

1. **"Commission an independent audit of the outstanding work and costs."** `[flag: site_audit = true]`
   ↳ Fontes takes back the Treasury copy of the estimate.
   ↳ > **Alexander Fontes:** "I'll arrange for a team outside the project to check the inspection against the invoices. I'd like them to start with the items we've already paid for."
   ↳ > **Inspecting Engineer:** "I'll leave the original site books here for them. The clerk has the keys."
2. **"Prepare an accelerated schedule and identify the additional funding it requires."** `[flag: site_acceleration_requested = true]`
   ↳ > **Tobias Marne:** "I'll see where more crews could save us time. I'd start by asking what can be done on the hill while the plant is being finished."
   ↳ > **Inspecting Engineer:** "I'll mark the tests that have to happen in sequence. Extra crews won't shorten those."
   ↳ > **Alexander Fontes:** "Give me the extra cost on a separate page. I'll show you where the money could come from before we ask you to approve it."
3. **"Arrange regular progress reports and opportunities for oversight visits."** `[flag: site_visits = true]`
   ↳ > **Tobias Marne:** "I'll set up a regular report and give your office the dates of the inspections. You can choose which ones you want to attend."
   ↳ > **Inspecting Engineer:** "Come up on a survey day if you can. We can stop where the old line ends and show you the houses that are still waiting."
4. **"Continue with the existing plan and notify me of significant changes."**
   ↳ Marne puts the survey sheet on top of the estimate.
   ↳ > **Tobias Marne:** "We'll keep the team on the survey. If they find anything that changes the scope or the cost of the order, I'll call your office."
   ↳ > **Alexander Fontes:** "I'll flag any change in what we owe under the contract."

## close

The engineer stays at the table to put the photographs back in order. At the gate, a site clerk signs for a delivery of sample bottles and carries the box inside.

1. **Leave the site.** `[flag: seen_site_visit = true]`

→ END
