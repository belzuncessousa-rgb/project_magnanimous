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
portraits: [marne, kaval, works]
background: construction-site
chapter: 6
turn: 1
---

⚙️ One visit before the second signature (great-projects dossier C; merged plan 6.1; draft 2 D: the site visit opens the round-two award scene, one visit with Marne). It plays right after the forecast and before `term-award-2-x`, which is on the map the same turn. One branch per round-two project. The mine and the river network have their site visits already (`region-taua-second-scope`, `region-ibira-landing`), so this scene does not appear for them. Marne wants to build and has brought the people who will live with the thing: local power in the room, consent negotiated, not decreed. Art: placeholder background.
⚙️ Earlier decisions answered for: the second selection of 5.3 (`great_project2`); for the hub, the Strawberry agreement of 3.3 (`strawberry_research`, `strawberry_protected`), Veldmoor's places and academy (`veldmoor_exchange`, `veldmoor_terms`) and a mine chosen in either round (`project.1`); for the railway and the sanitation works, whether the same question was already answered in round one (`rail_route`, `contractor`).
⚙️ Decisions, one per branch, each with a neutral first option. Hub: `hub_partner` = university / strawberry / veldmoor (who runs the labs; Strawberry-led is the private road, -1 ECON; Veldmoor ties the hub to a foreign partner, -1 IDEN), and when a mine exists the ore question, `hub_ore_share` = export / reserved (combination 1+2: the mine feeds the hub; the bonus itself is passive in the engine). Water: `water_keys` = municipal / state / estates (who holds the cistern keys; the estates are the fast, corrupt road). Railway first chosen in round two: `rail_route` as at the round-one site. Sanitation first chosen in round two: `contractor` as at the round-one contract table (it sets the pace of the works). Who answers later: the award page of this turn; `term-project-works-second` (6.3), where the same people come back with a problem; the hub's first intake at 7.1 (`term-hub-intake`); Mognagna at the election.

## opening

Marne has asked for one morning before you sign anything.

> **Tobias Marne:** "The order is ready. I'd like you to see who it lands on before your name is under it."

⚙️ Competent and unaffiliated (author, 2 December 2026): the person Lara might want for Planning and Development whatever the parties ask. Slot `independent_planning` (content/characters.json, PLACEHOLDER — identity to be written by the author and ChatGPT). The moment writes `met.independent_planning`; the list for the run at 8.1 (`term-nomination`, beat `list`) offers the slot only when it is set. The lines carry the function only: this person had already dealt with the problem in front of her, and nobody praises them. A president who skipped this scene never met the person.
⚙️ IDEAS for `independent_planning` (suggestions for the author and ChatGPT, not decisions). (a) A site engineer of the works office, who answers for the first award and how it was run (`project1_awarded`, `control.project1`, `contractor`). (b) Mayor Aurelio Jatobá of Porto Jari, if he is to be more than a mayor. (c) Lucia Brandt (`brandt`), if she is not used as the Capital Party's name. Hesitation: Tobias Marne (`marne`) came from the OPP and his red line is an audit that names his contractors; an engineer in his chair reads every contract.

`[flag: met.independent_planning = true]` A site engineer is waiting with the survey under one arm.

> **A site engineer:** "The order lands on three groups of people, Madam President. I have walked the line with each of them. The drawings show where each objection falls, and what moving the line would cost."

Marne lets the engineer do the explaining.

`[if: flag.great_project2 == 2]` `→ campus`

`[if: flag.great_project2 == 3]` `→ water`

`[if: flag.great_project2 == 4]` `→ rail`

→ sanitation

## campus | Atiaiaba, the Campus

The university of Tekoku has cleared a car park behind its physics building. That is where the hub will stand. Helena Kaval walks the line of the future wall with the rector. A director from Strawberry has come with his own plan under his arm.

> **Helena Kaval:** "The question is who runs the laboratories. The university can, with placements in industry. It will be slower and it will be ours."

> `[if: (flag.strawberry_research || flag.strawberry_protected) && flag.strawberry_status != 'relocated']` **Martin Works:** "Give my engineers the labs and you have products in two years, not papers in five. The agreement we signed already puts my people in your lecture halls."

> `[if: flag.veldmoor_terms == 'academy' || flag.veldmoor_exchange == 'accepted']` **Helena Kaval:** "Veldmoor has offered its academy as a partner. Their name opens doors abroad. It also puts a foreign crest over the entrance."

1. **"The university runs it, with placements."** `[flag: hub_partner = university]` `→ campus-ore`
   ↳ > **Helena Kaval:** "Then the rector signs for the building and I answer for the intake."
2. **"Strawberry runs the laboratories."** `[show if: (flag.strawberry_research || flag.strawberry_protected) && flag.strawberry_status != 'relocated']` `[flag: hub_partner = strawberry]` `[-1 ECON]` `[works loyalty +2]` `[kaval loyalty -1]` `→ campus-ore`
   ↳ > **Martin Works:** "You won't regret the speed. The students will complain about the hours."
3. **"Bring Veldmoor's academy in as the partner."** `[show if: flag.veldmoor_terms == 'academy' || flag.veldmoor_exchange == 'accepted']` `[flag: hub_partner = veldmoor]` `[-1 IDEN]` `[veldmoor relation +1]` `[works loyalty -1]` `→ campus-ore`
   ↳ > **Helena Kaval:** "I'll write to their rector. Strawberry will read about it before I have finished the letter."

## campus-ore

`[if: flag.project.1]` `→ ore`

→ END

## ore | The Ore

⚙️ Combination 1+2, as a decision. Shown when the rare-earth mine exists in any state (selected, held, awarded or operating, either round). Must convey: the hub's laboratories need the same ore the mine sells abroad; a reserved share makes the two projects one policy and costs export income. Tone: Marne pleased to have two of his projects in one sentence.

> **Tobias Marne:** "One more thing, since the mine in Ibira is ours as well. These laboratories will need rare earths. We can reserve a share of what the mine produces for them, at cost, or sell all of it abroad and let the hub buy on the market like anyone else."

1. **"Sell it all. The hub buys on the market."** `[flag: hub_ore_share = export]`
   ↳ > **Tobias Marne:** "Simple, then. Two projects, two ledgers."
2. **"Reserve a share for the hub."** `[flag: hub_ore_share = reserved]` `[+1 IDEN]` `[marne loyalty +1]`
   ↳ > **Tobias Marne:** "Then the ore comes down the river and stays in the country for once. I'll write it into both orders."

→ END

## water | Mognagna, the Sertão

A district engineer has laid the map of the new cisterns on the bonnet of a truck. Two other people are waiting beside it: the agent of the largest estate in the district, and a woman from the well-keepers' association who has not been offered a chair.

> **Tobias Marne:** "The pipes are the easy part. The question is who holds the keys to the cisterns once they are full."

> **District Engineer:** "The municipality can hold them. It will need a year to train people. The state utility can hold them from the first day. Or the estates can; the tanks stand on their land in four places out of six."

> **Well-keeper:** "When the estate holds the key, we get water on the day we vote and on the day we pick cotton."

1. **"The municipalities hold the keys."** `[flag: water_keys = municipal]` `→ END`
   ↳ > **District Engineer:** "A slower first year. I'll start the training with the people who keep the old wells."
2. **"The state utility holds them."** `[flag: water_keys = state]` `[+1 ECON]` `→ END`
   ↳ > **Tobias Marne:** "One office, one telephone number. Katanaí will be blamed for every dry tap, which is at least clear."
3. **"The estates hold them. They are there already."** `[flag: water_keys = estates]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[flag: voice += 1]` `[approval +2 @ mognagna]` `→ END`
   ↳ The agent thanks you before the engineer has folded the map. The woman from the association picks up her bag and goes.
   ↳ *It's the fastest way to get water into those tanks. The keys can be taken back later.*

## rail | The Junction

Marne has brought the two alignments to the freight yard: the engineers' line, and the one Tapira's government prefers, which passes its own silos.

`[if: flag.rail_route]` `→ rail-settled`

> **Tobias Marne:** "This was never decided, because the railway was not the first project. It has to be decided before the order."

1. **"Use the engineers' alignment."** `[flag: rail_route = 1]` `→ END`
   ↳ > **Tobias Marne:** "The shortest line. Tapira's governor will tell the newspapers he was not asked."
2. **"Take Tapira's alternative, subject to the assessment."** `[flag: rail_route = 2]` `[cp opinion +1]` `→ END`
   ↳ > **Tobias Marne:** "Eleven kilometres longer. The growers will load from their own gate."
3. **"Hold the consultations and compare them first."** `[flag: rail_route = 3]` `[-1 STRUCT]` `→ END`
   ↳ > **Tobias Marne:** "Then both stay on the table and the order names the yard only."

## rail-settled

> **Tobias Marne:** "You settled the alignment when we walked this yard the first time. I only wanted you to see that the stakes are still where we left them."

→ END

## sanitation | Vila Tamarin, the Lower Blocks

The survey team has painted numbers on the walls of the lower blocks. A woman is washing the number off her door as you arrive.

`[if: flag.contractor]` `→ sanitation-settled`

> **Tobias Marne:** "Corvel holds the old contract. Their prices are in annex nine and nobody has ever liked them. We can renegotiate, pay, or cancel and tender the rest."

1. **"Renegotiate annex nine before the order."** `[flag: contractor = 2]` `→ END`
   ↳ > **Tobias Marne:** "A month of lawyers. The pipes will not notice."
2. **"Pay their prices. These streets have waited long enough."** `[cost: 6 FC]` `[flag: contractor = 1]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[approval +1 @ ibicui]` `→ END`
   ↳ > **Tobias Marne:** "6.0 above the estimate, and they start on Monday."
3. **"Cancel and tender what is left."** `[flag: contractor = 3]` `[approval -1 @ ibicui]` `→ END`
   ↳ > **Tobias Marne:** "Cleaner. The woman at that door will hear that the works have stopped again."

## sanitation-settled

> **Tobias Marne:** "The builder is the one you chose for the first works. These are the streets the survey puts first."

→ END
