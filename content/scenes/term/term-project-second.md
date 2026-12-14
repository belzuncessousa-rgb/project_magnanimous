---
id: term-project-second
title: "The Second Selection"
kind: briefing
location: capital
required: true
scheduled: true
order: 90
background: president-office
portraits: [marne, fontes, kaval, brandt]
openingCast: [marne, fontes]
chapter: 5
turn: 3
---

⚙️ The second Great Project (great-projects dossier B; merged plan 5.3, draft 2 section D): the chapter's main decision, in the same model room as the first selection, a year and a half later. Chapter question: what will you build or sell for the long run? Order of the scene: the pitches (one short beat per project still open, with its price from Fontes), then the priority, then who pays for it. Tobias Marne wants to build and has a favourite he does not name. Alexander Fontes guards the balance and says what each choice does to it. Helena Kaval comes in for the hub. Lucia Brandt of the Katanaí Industrial Federation is not in the room; her letter is, and Fontes reads it.
⚙️ Earlier decisions answered for: the first project (it is off the table, and Marne says in one line how it stands: `project1_awarded`, `project1_operating`, `project1_held`), the mid-term balance kept or spent (`midterm_budget_reserved`), the way to owe chosen at 5.1 (`debt_second`), the research partnership with Strawberry and the foreign technology (`strawberry_research`, `strawberry_trade_review`, `tech_partner`, `veldmoor_exchange`: whether the hub can be offered at all; Marne explains when it cannot. The inquiry reduces brain drain but cannot supply a partner on its own (_STATUS, December revision)), the tone taken with both powers (`pryce_bargain`, `zharan_port`: whether both still offer money).
⚙️ Flags. `great_project2` = 1 to 6, or 0 (the approved options and wording; read by the 6.1 site visit and award scenes). `hub_partner` = strawberry / university / veldmoor when the hub is chosen and Lara names who runs it here; left unset it is asked on the site at 6.1 (`term-project-site-second`). `project2_financing` = domestic / private / federation / zharan / both, with `private_coinvestment` and `project2_advance` (the partner's money arrives now and is returned at 7.1 if no work order was signed: src/game/chapter-five.ts). Prices quoted are the award prices in force (TUNING.control.project.price; a test compares them): the dossier's round-two repricing (river 72, water 48) waits for the joint tuning pass. A second order in the same round is not chosen here: it is offered at the works meeting of 6.3 while the Treasury still holds its whole price (`term-project-works-second`, `project4_awarded`); a project already ordered as the extra of round one (`project3_awarded`) is off this table. Review round 2: the Veldmoor partnership needs an accepted offer (B25), and both powers together are refused only when a relation has cooled (B38). Who answers later: the site visit and the award at 6.1, the works at 6.3, Lucia Brandt at 7.2 (`term-katanai-terms`), the creditor's visit at 7.1, the delivery at 7.3. Compass: private co-investment -1 ECON; one power's money -1 IDEN; the domestic option and both powers together are unmarked.

## opening

> `[if: flag.frontier_order == 'pasture' && flag.tapira_trial_recorded]` **Tobias Marne:** "Tapira's first returns are in. The growers are carrying more cattle on the same pasture. They've asked for better freight rates on the railway."

> `[if: flag.frontier_order == 'leases']` **Tobias Marne:** "The cattle road is in use. Allow for more work on the banks if you choose the river network."

> `[if: flag.frontier_order == 'corridor']` **Tobias Marne:** "The pilots want to know about the river network. A regular service would make the falls a good deal easier to reach. They still have to clear the route for passengers."

> `[if: flag.outfall_turns]` **Alexander Fontes:** "Ibicuí is paying for night tests at the intake. If you finish the sanitation works we can put that district on the main line."

> `[if: flag.well_short]` **Tobias Marne:** "Mognagna's four towns are in the first section of the water plan. They can share a permanent supply once it's open."

Marne spreads the appraisals across the table. Fontes leaves the payment schedule beside them.

Fontes lifts one of the appraisals by a corner. There's a second sheet underneath, in Marne's handwriting.

> **Alexander Fontes:** "I like this page better. The other one says how long the job takes. This one says how long the people beside it will have to live with a hole in the road."

> **Tobias Marne:** "It's in pencil for a reason, Alexander. If there's a place on here you want a closer look at, Madam President, I'll take you myself. Which of these do you want us to take on next? We’ll still need to agree on a price, access to the site and who’s paying before the crews can start."

> `[if: flag.project1_operating]` **Tobias Marne:** "Now that the first project’s up and running, I’ve sent the model back to the engineers."

> `[if: flag.project1_awarded && !flag.project1_operating]` **Tobias Marne:** "I’m still sending engineers out to the first site most mornings. If you go ahead today, they’ll have to divide their time between the two jobs."

> `[if: flag.fiscal_estimate_instruction == 'transfer_review']` **Alexander Fontes:** "I checked the transfer against the signed schedules. The other lines belong to commitments already in force. The balance can go to a new award under this review. It can't be moved out of those commitments."

> `[if: flag.project1_held && flag.project_financing_followup == 'smaller_quote' && flag.zharan_financing_project == 4]` **Alexander Fontes:** "If you reopen the railway, we'll bring the domestic estimate and the bank's signed offer for the smaller equipment order."

> `[if: flag.project1_held && flag.project_financing_followup == 'smaller_quote' && flag.zharan_financing_project != 4]` **Alexander Fontes:** "The lender's smaller quote never reached signature. If you reopen the appraisal, we'll bring the domestic estimate."

> `[if: flag.project1_held && flag.project_financing_followup != 'smaller_quote']` **Alexander Fontes:** "The earlier work order stayed unsigned. You can put that appraisal back on the list without paying for any work we didn't order."

> `[if: flag.midterm_budget_reserved]` **Alexander Fontes:** "You kept the mid-term balance for this. It is still there."

> `[if: flag.debt_second == 'repudiate' || flag.debt_second == 'suspend']` **Alexander Fontes:** "After what we told the Fund in February, nobody abroad lends against these models at an ordinary rate. We’ll have to put up the money ourselves."

> `[if: flag.debt_second != 'repudiate' && flag.debt_second != 'suspend' && fiscal.lenders_closed]` **Alexander Fontes:** "The interest already takes more of our receipts than any lender will accept. Nobody abroad adds to our balance this year. We’ll have to put up the money ourselves."

> `[if: flag.project1_awarded != 2 && flag.project3_awarded != 2 && !flag.initiative.higher_ed && !(flag.strawberry_research || flag.tech_partner || flag.veldmoor_exchange == 'accepted')]` **Tobias Marne:** "There is no model for the technology hub. We would need a higher education programme to train its students and a partner to help staff the labs or take placements."

> `[if: flag.project1_awarded != 2 && flag.project3_awarded != 2 && flag.initiative.higher_ed && !(flag.strawberry_research || flag.tech_partner || flag.veldmoor_exchange == 'accepted')]` **Tobias Marne:** "The higher education programme can train students for a hub. We still need a partner for the labs or placements before I can put the hub on this table."

> `[if: flag.project1_awarded != 2 && flag.project3_awarded != 2 && !flag.initiative.higher_ed && (flag.strawberry_research || flag.tech_partner || flag.veldmoor_exchange == 'accepted')]` **Tobias Marne:** "There is already someone we can approach about working with the hub. The higher education programme it would draw students from still needs funding, so the appraisal is on hold."

⚙️ The appraisals: one pair of lines for each project still on the table, read out before the list (revision, December 2026: they were six questions inside the list, which then showed eleven options at once; nothing was decided by asking). The price quoted is the award price in force for a state company.

> `[if: flag.project1_awarded != 1 && flag.project3_awarded != 1]` **Tobias Marne:** "Tauá, in the upper Ibira. The ore is there and the world wants it. The cartels control the road. We haven’t even spoken to the people who own the land up there yet."

> `[if: flag.project1_awarded != 1 && flag.project3_awarded != 1]` **Alexander Fontes:** "65.0 as a state company. It is the one model on this table that pays the Treasury back."

> `[if: flag.project1_awarded != 2 && flag.project3_awarded != 2 && flag.initiative.higher_ed && (flag.strawberry_research || flag.tech_partner || flag.veldmoor_exchange == 'accepted')]` **Helena Kaval:** "A campus wing in Atiaiaba would give us room to teach materials science in the same labs where the university does its research. We can use the higher education programme to build up the intake. I want graduates to be able to do lab work and find an industry placement while they're still here. Too many of them leave to get that experience." `[room: kaval]`

> `[if: flag.project1_awarded != 2 && flag.project3_awarded != 2 && flag.initiative.higher_ed && (flag.strawberry_research || flag.tech_partner || flag.veldmoor_exchange == 'accepted')]` **Alexander Fontes:** "50.0 as a state company. The estimate gives us little direct revenue. Most of the return would come from the work those graduates go on to do."

> `[if: flag.project1_awarded != 3 && flag.project3_awarded != 3]` **Tobias Marne:** "Cisterns in the sertão and a desalination plant on the Mognagna coast. It reaches part of the dry area. The trucks keep running for the rest. The villages want to know who’ll be allowed to let them draw water."

> `[if: flag.project1_awarded != 3 && flag.project3_awarded != 3]` **Alexander Fontes:** "43.0 as a state company. It costs to run and it returns nothing I can count."

> `[if: flag.project1_awarded != 4 && flag.project3_awarded != 4]` **Tobias Marne:** "Tapira to the port at Katanaí. The junction can open before the full line. It moves what the farms grow, and anything else we choose to put on it."

> `[if: flag.project1_awarded != 4 && flag.project3_awarded != 4]` **Alexander Fontes:** "68.0 as a state company. The most expensive model here. It earns from the first full season."

> `[if: flag.project1_awarded != 5 && flag.project3_awarded != 5]` **Tobias Marne:** "Landings and a regular boat service on the Ibira, down to Tekoku. Slow to build. It touches four states. It is also the river the Red Tree uses."

> `[if: flag.project1_awarded != 5 && flag.project3_awarded != 5]` **Alexander Fontes:** "40.0 as a state company. The landings each need their own agreement, and none of those is in my figure."

> `[if: flag.project1_awarded != 6 && flag.project3_awarded != 6]` **Tobias Marne:** "The housing and sanitation works President Luz began in the Katanaí periphery and left half dug. The streets are surveyed. People there have been promised it twice."

> `[if: flag.project1_awarded != 6 && flag.project3_awarded != 6]` **Alexander Fontes:** "36.0 as a state company. That’s the lowest estimate here. We’d recover very little of it in fees."
→ room

## room

⚙️ The priority: one choice, the approved options. A project awarded in round one is not on the table. "Leave the capital uncommitted" is the refusal route and ends the scene.

1. **"Develop the rare earths in Ibira."** `[show if: flag.project1_awarded != 1 && flag.project3_awarded != 1]` `[flag: great_project2 = 1]` `→ finance`
   ↳ > **Tobias Marne:** "The survey can tell us where the work could begin. It can’t tell us what the communities will agree to."
2. **"Open a technology and university hub."** `[show if: flag.project1_awarded != 2 && flag.project3_awarded != 2 && flag.initiative.higher_ed && (flag.strawberry_research || flag.tech_partner || flag.veldmoor_exchange == 'accepted')]` `[flag: great_project2 = 2]` `→ hub-partner`
   ↳ > **Tobias Marne:** "Then I'll keep the Atiaiaba estimate out. Let's hear who could run the labs before we take it to Treasury."
3. **"Expand the Mognagna water system."** `[show if: flag.project1_awarded != 3 && flag.project3_awarded != 3]` `[flag: great_project2 = 3]` `→ finance`
   ↳ > **Tobias Marne:** "The first works would reach only part of the area. The current relief deliveries have to continue."
4. **"Develop the national railway."** `[show if: flag.project1_awarded != 4 && flag.project3_awarded != 4]` `[flag: great_project2 = 4]` `→ finance`
   ↳ > **Tobias Marne:** "The junction can come into use ahead of the full line. We still need a route the local offices can act on."
5. **"Develop the Ibira river network."** `[show if: flag.project1_awarded != 5 && flag.project3_awarded != 5]` `[flag: great_project2 = 5]` `→ finance`
   ↳ > **Tobias Marne:** "The landings and a regular boat service need separate agreements."
6. **"Finish the housing and sanitation works."** `[show if: flag.project1_awarded != 6 && flag.project3_awarded != 6]` `[flag: great_project2 = 6]` `→ finance`
   ↳ > **Tobias Marne:** "The survey lists the streets that can be connected first. The contract still has to cover that work."
7. **"Leave the capital uncommitted."** `[flag: great_project2 = 0]` `→ END`
   ↳ > **Alexander Fontes:** "I’ll keep the estimates. No one can order work against them."

## hub-partner | Who Runs the Hub

Kaval turns the campus appraisal to a plan of the proposed laboratories. `[room: kaval]`

> **Helena Kaval:** "The university can run them and arrange placements with firms. It would set the courses and recruit the laboratory staff. That will take time. You can choose a host now or ask us to show you the campus first."

> `[if: flag.strawberry_research || flag.strawberry_protected]` **Helena Kaval:** "Strawberry could bring in engineers sooner. If the company runs the laboratories, we'll need an agreement on how much time it sets aside for students and how much it keeps for its own work."

> `[if: flag.veldmoor_exchange == 'accepted' || flag.veldmoor_terms == 'academy' || flag.veldmoor_terms == 'places']` **Helena Kaval:** "Through Veldmoor's academy we could bring in visiting staff and share access to equipment. The university would share decisions about research and teaching with the academy."

1. **"I'll decide that on the campus."** `→ finance`
   ↳ Kaval leaves the line for the laboratory host blank.
2. **"Strawberry runs the laboratories."** `[show if: flag.strawberry_research || flag.strawberry_protected]` `[flag: hub_partner = strawberry]` `[-1 ECON]` `[works loyalty +2]` `[kaval loyalty -1]` `→ finance`
   ↳ > **Helena Kaval:** "I'll ask Martin Works what staff he can provide. He'll need to put the university's access to the labs in writing."
3. **"The public university runs it, with industry placements."** `[flag: hub_partner = university]` `[kaval loyalty +2]` `→ finance`
   ↳ > **Helena Kaval:** "I'll ask the rector what it would take to staff the first intake and which firms can take students."
4. **"A science partnership with Veldmoor."** `[show if: flag.veldmoor_exchange == 'accepted' || flag.veldmoor_terms == 'academy' || flag.veldmoor_terms == 'places']` `[flag: hub_partner = veldmoor]` `[-1 IDEN]` `[veldmoor relation +1]` `[federation relation -1]` `[works loyalty -1]` `→ finance`
   ↳ > **Helena Kaval:** "I'll ask the academy and the rector to draw up a teaching and research plan for Atiaiaba. The agreement will have to say who decides what gets taught."

## finance | Who Pays

⚙️ Financing the priority just chosen (economy-market S4 `party-business-council`; great-powers-debt `power-two-offers` with its risk). Four sources. Domestic: the Treasury pays the award price at 6.1 and owes nobody. Private co-investment: Lucia Brandt's Industrial Federation puts 20.0 on the table now and expects an operator's seat when the project opens (`private_coinvestment`; she answers at 7.2). One power: 15.0 now from the Arennian Federation or from Zharan, and the other takes it badly. Both powers on separate work: 25.0, at the price of influence abroad, and only while both relations are good. If Lara bargained with Pryce and gave Zharan the berth and one of them has since cooled, both foreign offers are withdrawn ("you are shopping us") and Fontes says so. The money arrives today; it is returned if no work order is signed by the last year.

> **Alexander Fontes:** "Then the other page: who pays. The award is in the autumn. Money promised today is money I can count against it."

> **Alexander Fontes:** "Lucia Brandt has written for the Katanaí Industrial Federation. Its members will put in 20.0 now. In return they want one of theirs to operate it when it opens. She signs the letter herself."

> `[if: flag.pryce_bargain && flag.zharan_port == 'berth' && (relation.federation < 3 || relation.zharan < 3)]` **Alexander Fontes:** "Both embassies told me this week, separately, that they have no offer for this project. The Arennian one used the word 'shopping'. So did the other."

> `[if: !(flag.zharan_financing_closed && (flag.great_project2 == 1 || flag.great_project2 == 5)) && !(flag.pryce_bargain && flag.zharan_port == 'berth' && (relation.federation < 3 || relation.zharan < 3)) && (relation.federation >= 3 || relation.zharan >= 3)]` **Alexander Fontes:** "Abroad, each power that is still speaking to us will put in 15.0 if it is the only one. Each will say why the other should not."

> `[if: flag.zharan_financing_closed && (flag.great_project2 == 1 || flag.great_project2 == 5)]` **Alexander Fontes:** "Pryce’s loan rules out Zharani firms in Ibira. Their bank offered to send its own equipment and people. I sent that page back when I saw where the work would be."

> `[if: flag.zharan_financing_closed && flag.great_project2 == 4 && relation.zharan >= 3]` **Tobias Marne:** "The loading yard is inland. Sadrah’s people can work there. The port section stays with our own crews under the Federation loan."

1. **"Keep it domestic. The Treasury pays."** `[flag: project2_financing = domestic]` `→ END`
   ↳ > **Alexander Fontes:** "I’ll set aside the full amount, then."
2. **"Accept Lucia Brandt's co-investment."** `[gain: 20 FC]` `[flag: project2_financing = private]` `[flag: private_coinvestment = true]` `[flag: project2_advance = 20]` `[business opinion +2]` `[unions opinion -1]` `[cv opinion -1]` `[-1 ECON]` `→ END`
   ↳ > **Alexander Fontes:** "I'll answer her today. She will want the operator named in the work order, and she will read the work order."
3. **"Take the Arennian Federation's money."** `[show if: relation.federation >= 3 && !(flag.pryce_bargain && flag.zharan_port == 'berth' && (relation.federation < 3 || relation.zharan < 3))]` `[gain: 15 FC]` `[flag: project2_financing = federation]` `[flag: project2_advance = 15]` `[federation relation +1]` `[zharan relation -1]` `[nf opinion -1]` `[-1 IDEN]` `→ END`
   ↳ > **Alexander Fontes:** "Their bank, their approved suppliers. I'll have the list by Friday."
4. **"Take Zharan's money."** `[show if: !(flag.zharan_financing_closed && (flag.great_project2 == 1 || flag.great_project2 == 5)) && relation.zharan >= 3 && !(flag.pryce_bargain && flag.zharan_port == 'berth' && (relation.federation < 3 || relation.zharan < 3))]` `[gain: 15 FC]` `[flag: project2_financing = zharan]` `[flag: project2_advance = 15]` `[zharan relation +1]` `[federation relation -1]` `[nf opinion -1]` `[-1 IDEN]` `→ END`
   ↳ > **Alexander Fontes:** "Their bank, their equipment. Sadrah will want to see the site."
5. **"Both powers, each on separate work."** `[show if: !(flag.zharan_financing_closed && (flag.great_project2 == 1 || flag.great_project2 == 5)) && relation.federation >= 3 && relation.zharan >= 3]` `[cost: 1 EPI]` `[gain: 25 FC]` `[flag: project2_financing = both]` `[flag: project2_advance = 25]` `[marne loyalty +1]` `→ END`
   ↳ > **Alexander Fontes:** "That’s the cheapest offer. I’ll need someone in my office just to keep up with the letters from those two banks."
