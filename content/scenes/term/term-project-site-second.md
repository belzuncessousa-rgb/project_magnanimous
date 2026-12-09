---
id: term-project-site-second
title: The Second Site
kind: briefing
location: capital
token: project
required: true
scheduled: true
order: 2
when: "(flag.great_project2 == 2 || flag.great_project2 == 3 || flag.great_project2 == 4 || flag.great_project2 == 6) && !flag.project2_awarded && !flag.project2_held"
portraits: [marne, kaval, works, independent_planning]
openingCast: [marne]
background: construction-site
chapter: 6
turn: 1
---

⚙️ One visit before the second signature (great-projects dossier C; merged plan 6.1; draft 2 D: the site visit opens the round-two award scene, one visit with Marne). It plays right after the forecast and before `term-award-2-x`, which is on the map the same turn. One branch per round-two project. The mine and the river network have their site visits already (`region-taua-second-scope`, `region-ibira-landing`), so this scene does not appear for them. Marne wants to build and has brought the people who will live with the thing: local power in the room, consent negotiated, not decreed. Art: placeholder background.
⚙️ Earlier decisions answered for: the second selection of 5.3 (`great_project2`); for the hub, the Strawberry agreement of 3.3 (`strawberry_research`, `strawberry_protected`), Veldmoor's places and academy (`veldmoor_exchange`, `veldmoor_terms`) and a mine chosen in either round (`project.1`); for the railway and the sanitation works, whether the same question was already answered in round one (`rail_route`, `contractor`).
⚙️ Decisions, one per branch, each with a neutral first option. Hub: `hub_partner` = university / strawberry / veldmoor (who runs the labs; Strawberry-led is the private road, -1 ECON; Veldmoor ties the hub to a foreign partner, -1 IDEN), and when a mine exists the ore question, `hub_ore_share` = export / reserved (combination 1+2: the mine feeds the hub; the bonus itself is passive in the engine). Water: `water_keys` = municipal / state / estates (who holds the cistern keys; the estates are the fast, corrupt road). Railway first chosen in round two: `rail_route` as at the round-one site. Sanitation first chosen in round two: `contractor` as at the round-one contract table (it sets the pace of the works). Who answers later: the award page of this turn; `term-project-works-second` (6.3), where the same people come back with a problem; the hub's first intake at 7.1 (`term-hub-intake`); Mognagna at the election.

## opening

Marne has asked for one morning before you sign anything.

> **Tobias Marne:** "I’ve got the order ready for you. Can we take a look at the site together before you sign?"

`[flag: met.independent_planning = true]` Site engineer Iara Melo kneels on one corner of the survey to hold it flat. Three people have drawn on it in different inks. She has written their names in the margin. `[room: independent_planning]`

> **Iara Melo:** "I took a clean copy out to each group. People say different things to an engineer on her own. I've put the changes on one sheet so everybody can see them before we price anything."

Marne lets the engineer do the explaining.

`[if: flag.great_project2 == 2]` `→ campus`

`[if: flag.great_project2 == 3]` `→ water`

`[if: flag.great_project2 == 4]` `→ rail`

→ sanitation

## campus | Atiaiaba, the Campus

The rector of the university in Tekoku meets you behind the physics building. Helena Kaval walks over from the edge of the car park, where the survey team has marked the footprint of the proposed wing. `[room: kaval works]`

> `[if: flag.hub_partner == 'university']` **Helena Kaval:** "You asked the university to run the laboratories. The rector has brought a proposed intake and a list of firms that could take students on placement."

> `[if: flag.hub_partner == 'strawberry']` **Helena Kaval:** "You chose Strawberry to run the laboratories. The rector and I still have to agree with the company on when students can use the benches."

> `[if: flag.hub_partner == 'veldmoor']` **Helena Kaval:** "You chose to work with Veldmoor. The rector has space on the plan for their visiting staff. We're still working out who can teach here and for how long."

`[if: flag.hub_partner]` `→ campus-ore`

> **Helena Kaval:** "The university can run the laboratories. It would have to recruit the staff, which takes time. The rector would set the programme and arrange placements with firms that take our students."

`[if: (flag.strawberry_research || flag.strawberry_protected) && flag.strawberry_status != 'relocated']` Martin Works unrolls a floor plan over the rector's copy and points to a row of benches set aside for testing.

> `[if: (flag.strawberry_research || flag.strawberry_protected) && flag.strawberry_status != 'relocated']` **Martin Works:** "My engineers could staff these benches sooner. If we run the labs, we'll want time on them for our own product work. Let's put the university's hours on the same sheet."

> `[if: flag.veldmoor_terms == 'academy' || flag.veldmoor_terms == 'places' || flag.veldmoor_exchange == 'accepted']` **Helena Kaval:** "We can approach Veldmoor's academy about sharing staff and equipment. That gives our students access to researchers abroad, and the academy would have a say in the programme here."

1. **"The university runs it, with placements."** `[flag: hub_partner = university]` `→ campus-ore`
   ↳ > **Helena Kaval:** "I'll ask the rector to bring me an intake he can staff and a schedule of placements he can confirm."
2. **"Strawberry runs the laboratories."** `[show if: (flag.strawberry_research || flag.strawberry_protected) && flag.strawberry_status != 'relocated']` `[flag: hub_partner = strawberry]` `[-1 ECON]` `[works loyalty +2]` `[kaval loyalty -1]` `→ campus-ore`
   ↳ > **Martin Works:** "I'll have our engineers draw up a schedule with the rector before you sign the work order."
3. **"Bring Veldmoor's academy in as the partner."** `[show if: flag.veldmoor_terms == 'academy' || flag.veldmoor_terms == 'places' || flag.veldmoor_exchange == 'accepted']` `[flag: hub_partner = veldmoor]` `[-1 IDEN]` `[veldmoor relation +1]` `[federation relation -1]` `[works loyalty -1]` `→ campus-ore`
   ↳ > **Helena Kaval:** "I'll ask the academy what staff and equipment it can commit to this campus. We can settle the teaching programme with the rector once we have its answer."

## campus-ore

`[if: flag.project.1 == 'awarded' || flag.project.1 == 'operating' || flag.project1_awarded == 1 || flag.project3_awarded == 1]` `→ ore`

→ END

## ore | The Ore

> `[if: flag.project.1 == 'operating']` **Tobias Marne:** "Tauá is producing. We can set aside some of its output for the materials labs when they open."

> `[if: flag.project.1 != 'operating']` **Tobias Marne:** "We have an order for Tauá. While we plan this campus, we can decide where some of the ore will go once the mine starts producing."

> **Tobias Marne:** "The labs will need rare earths for their materials work. If we reserve a share for them at cost, we give up some export income. We can also sell the ore abroad and let the university buy what it needs on the market."

1. **"Sell it all. The hub buys on the market."** `[flag: hub_ore_share = export]`
   ↳ > **Tobias Marne:** "I'll leave the export plan as it is. The campus estimate should include what the lab will spend on materials."
2. **"Reserve a share for the hub."** `[flag: hub_ore_share = reserved]` `[+1 IDEN]` `[marne loyalty +1]`
   ↳ > **Tobias Marne:** "I'll put the reserved share in the mine's supply schedule and the campus estimate. The shipment can follow when the mine can supply it and the labs can take it."

→ END

## water | Mognagna, the Sertão

A district engineer has laid the map of the new cisterns on the bonnet of a truck. Two other people are waiting beside it: the agent of the largest estate in the district, and a woman from the well-keepers' association who has not been offered a chair.

> **Tobias Marne:** "We’ve agreed on where the pipes will go. We’re still arguing about who gets the keys."

> **District Engineer:** "The municipality can hold them. It will need a year to train people. The state utility can hold them from the first day. Or the estates can; the tanks stand on their land in four places out of six."

> **Well-keeper:** "When the estate holds the key, we get water on the day we vote and on the day we pick cotton."

1. **"The municipalities hold the keys."** `[flag: water_keys = municipal]` `→ END`
   ↳ > **District Engineer:** "A slower first year. I'll start the training with the people who keep the old wells."
2. **"The state utility holds them."** `[flag: water_keys = state]` `[+1 ECON]` `→ END`
   ↳ > **Tobias Marne:** "I’ll give the well-keepers the number in Katanaí. If a tap runs dry, they can go straight to the utility."
3. **"The estates hold them. They are there already."** `[flag: water_keys = estates]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[flag: voice += 1]` `[approval +2 @ mognagna]` `→ END`
   ↳ The agent thanks you before the engineer has folded the map. The woman from the association picks up her bag and goes.
   ↳ *It's the fastest way to get water into those tanks. The keys can be taken back later.*

## rail | The Junction

Marne opens two plans on a table by the freight scales. The engineers' line runs into the existing yard. Tapira's alternative passes the warehouses, including the two that belong to Governor Trembolo's family.

`[if: flag.rail_route]` `→ rail-settled`

> **Tobias Marne:** "We still need a route to assess before I can bring you the full alignment. The engineers' line uses the old yard. Tapira's line is longer, but it cuts the trip from the farms by the warehouses."

Iara Melo puts an operator's draft schedule beside the plans.

> **Iara Melo:** "The cooperative asked to see the loading charge before it decides what it can afford to send by rail. I'd ask the operator for equal charges for the same load, whether it comes from a family warehouse or a hired truck."

1. **"Use the engineers' alignment."** `[flag: rail_route = 1]` `→ END`
   ↳ > **Tobias Marne:** "I'll have the engineers price their line and confirm what space the existing yard has. We'll bring the assessed route back before it goes into a work order."
2. **"Take Tapira's alternative, subject to the assessment."** `[flag: rail_route = 2]` `[cp opinion +1]` `→ END`
   ↳ > **Tobias Marne:** "I'll have them assess the extra eleven kilometres and ask the operator for a common schedule of charges and access. The state proposal still has to clear that review."
3. **"Hold the consultations and compare them first."** `[flag: rail_route = 3]` `[-1 STRUCT]` `→ END`
   ↳ > **Tobias Marne:** "I'll ask the mayors and the people who haul from the farms to compare both routes. The first order can cover the yard alone while we hear from them."

## rail-settled

> `[if: flag.rail_route == 1]` **Tobias Marne:** "You took the engineers' line forward for assessment. Here's the connection into the existing yard. We can keep pricing that section for the order."

> `[if: flag.rail_route == 2]` **Tobias Marne:** "You asked us to assess Tapira's alternative. Here are the two Trembolo warehouses beside the proposed yard. I'll bring the access terms and the schedule of charges with the assessment."

> `[if: flag.rail_route == 3]` **Tobias Marne:** "You asked us to compare the routes at hearings before we settle the alignment. Both are still on the map. We can bring the yard alone to signature."

→ END

## sanitation | Vila Tamarin, the Lower Blocks

The survey team has marked the lower blocks with the numbers used on its plans. At one door a woman is wiping away a mark with a wet cloth. She asks Iara if the crew needs to get into her kitchen. Iara checks the plan and shows her the pipe in the lane.

`[if: flag.great_project == 6 && flag.contractor]` `→ sanitation-settled`

> **Tobias Marne:** "We can get these blocks onto the first section. Corvel still holds the old contract. Its prices are in annex nine. We can try to lower them, accept them, or seek to end the contract and tender the rest."

Iara writes the lane's number beside the survey mark on her sheet.

> **Iara Melo:** "I'll tell the residents which streets we'd connect first. I'll give them a start date once there's a signed work order."

1. **"Renegotiate annex nine before the order."** `[flag: contractor = 2]` `→ END`
   ↳ > **Tobias Marne:** "I'll go back to Corvel on the rates. Give the contract office time to get the revised prices in writing."
2. **"Pay their prices. These streets have waited long enough."** `[cost: 6 FC]` `[flag: contractor = 1]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[approval +1 @ ibicui]` `→ END`
   ↳ > **Tobias Marne:** "I'll record the 6.0 difference. We can put Corvel's rates in the draft. They'll need the signed order before they send a crew."
3. **"Cancel and tender what is left."** `[flag: contractor = 3]` `[approval -1 @ ibicui]` `→ END`
   ↳ > **Tobias Marne:** "I'll have the contract office check what we can put out to tender. I'll tell the survey team to hold off giving the streets a date."

## sanitation-settled

> `[if: flag.contractor == 1]` **Tobias Marne:** "You chose to proceed at Corvel's rates. These are the blocks the survey would connect first. I'll check that the draft covers them before it comes to you."

> `[if: flag.contractor == 2]` **Tobias Marne:** "You asked us to renegotiate annex nine. These are the blocks I've asked the contract office to price under the revised terms."

> `[if: flag.contractor == 3]` **Tobias Marne:** "You chose to end Corvel's contract and seek tenders. These are the blocks I'd put in the first package once the contract office clears it."

> **Iara Melo:** "The survey marks are for this plan. I'll tell the households when there's a signed order and we can give them a date."

→ END
