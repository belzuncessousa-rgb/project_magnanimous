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
chapter: 5
turn: 3
---

⚙️ The second Great Project (great-projects dossier B; merged plan 5.3, draft 2 section D): the chapter's main decision, in the same model room as the first selection, a year and a half later. Chapter question: what will you build or sell for the long run? Order of the scene: the pitches (one short beat per project still open, with its price from Fontes), then the priority, then who pays for it. Tobias Marne wants to build and has a favourite he does not name. Alexander Fontes guards the balance and says what each choice does to it. Helena Kaval comes in for the hub. Lucia Brandt of the Katanaí Industrial Federation is not in the room; her letter is, and Fontes reads it.
⚙️ Earlier decisions answered for: the first project (it is off the table, and Marne says in one line how it stands: `project1_awarded`, `project1_operating`, `project1_held`), the mid-term balance kept or spent (`midterm_budget_reserved`), the way to owe chosen at 5.1 (`debt_second`), the research partnership with Strawberry and the foreign technology (`strawberry_research`, `strawberry_trade_review`, `tech_partner`, `veldmoor_exchange`: whether the hub can be offered at all; Marne explains when it cannot. The inquiry into the dumping claim counts since the balance pass of 2 December, education review B23: it kept Strawberry at the table), the tone taken with both powers (`pryce_bargain`, `zharan_port`: whether both still offer money).
⚙️ Flags. `great_project2` = 1 to 6, or 0 (the approved options and wording; read by the 6.1 site visit and award scenes). `hub_partner` = strawberry / university / veldmoor when the hub is chosen and Lara names who runs it here; left unset it is asked on the site at 6.1 (`term-project-site-second`). `project2_financing` = domestic / private / federation / zharan / both, with `private_coinvestment` and `project2_advance` (the partner's money arrives now and is returned at 7.1 if no work order was signed: src/game/chapter-five.ts). Prices quoted are the award prices in force (TUNING.control.project.price; a test compares them): the dossier's round-two repricing (river 72, water 48) waits for the joint tuning pass. A second order in the same round is not chosen here: it is offered at the works meeting of 6.3 while the Treasury still holds its whole price (`term-project-works-second`, `project4_awarded`); a project already ordered as the extra of round one (`project3_awarded`) is off this table. Review round 2: the Veldmoor partnership needs an accepted offer (B25), and both powers together are refused only when a relation has cooled (B38). Who answers later: the site visit and the award at 6.1, the works at 6.3, Lucia Brandt at 7.2 (`term-katanai-terms`), the creditor's visit at 7.1, the delivery at 7.3. Compass: private co-investment -1 ECON; one power's money -1 IDEN; the domestic option and both powers together are unmarked.

## opening

Marne spreads the appraisals across the table. Fontes leaves the payment schedule beside them.

> **Tobias Marne:** "We can give an office a priority today. The work order comes when the price, access and financing are settled."

> `[if: flag.project1_operating]` **Tobias Marne:** "The first project is open and working. That is one model off this table for good."

> `[if: flag.project1_awarded && !flag.project1_operating]` **Tobias Marne:** "The first project is still under scaffolding. A second order means two sites and one works office."

> `[if: flag.fiscal_estimate_instruction == 'transfer_review']` **Alexander Fontes:** "I checked the transfer against the signed schedules. The other lines belong to commitments already in force. The balance can go to a new award under this review. It can't be moved out of those commitments."

> `[if: flag.project1_held && flag.project_financing_followup == 'smaller_quote' && flag.zharan_financing_project == 4]` **Alexander Fontes:** "If you reopen the railway, we'll bring the domestic estimate and the bank's signed offer for the smaller equipment order."

> `[if: flag.project1_held && flag.project_financing_followup == 'smaller_quote' && flag.zharan_financing_project != 4]` **Alexander Fontes:** "The lender's smaller quote never reached signature. If you reopen the appraisal, we'll bring the domestic estimate."

> `[if: flag.project1_held && flag.project_financing_followup != 'smaller_quote']` **Alexander Fontes:** "The earlier work order stayed unsigned. You can put that appraisal back on the list without paying for any work we didn't order."

> `[if: flag.midterm_budget_reserved]` **Alexander Fontes:** "You kept the mid-term balance for this. It is still there."

> `[if: flag.debt_second == 'repudiate' || flag.debt_second == 'suspend']` **Alexander Fontes:** "After what we told the Fund in February, nobody abroad lends against these models at an ordinary rate. Whatever you choose, assume it is paid from here."

> `[if: flag.debt_second != 'repudiate' && flag.debt_second != 'suspend' && fiscal.lenders_closed]` **Alexander Fontes:** "The interest already takes more of our receipts than any lender will accept. Nobody abroad adds to our balance this year. Whatever you choose, assume it is paid from here."

> `[if: !(flag.initiative.higher_ed && (flag.strawberry_research || flag.tech_partner || flag.veldmoor_exchange == 'accepted')) && flag.project1_awarded != 2 && flag.project3_awarded != 2]` **Tobias Marne:** "There is no model for the technology hub. It needs graduates and a partner to place them with, and we have not built either. I would rather say so than show you an empty building."

⚙️ The appraisals: one pair of lines for each project still on the table, read out before the list (revision, December 2026: they were six questions inside the list, which then showed eleven options at once; nothing was decided by asking). The price quoted is the award price in force for a state company.

> `[if: flag.project1_awarded != 1 && flag.project3_awarded != 1]` **Tobias Marne:** "Tauá, in the upper Ibira. The ore is there and the world wants it. The road is the cartels' road, and the hills belong to people who have not been asked."

> `[if: flag.project1_awarded != 1 && flag.project3_awarded != 1]` **Alexander Fontes:** "65.0 as a state company. It is the one model on this table that pays the Treasury back."

> `[if: flag.project1_awarded != 2 && flag.project3_awarded != 2 && flag.initiative.higher_ed && (flag.strawberry_research || flag.tech_partner || flag.veldmoor_exchange == 'accepted')]` **Helena Kaval:** "A campus wing in Atiaiaba, laboratories, and placements for every graduate. Today Veldra and Moreya take our best the month they finish. This is the only thing on the table that gives them a reason to stay."

> `[if: flag.project1_awarded != 2 && flag.project3_awarded != 2 && flag.initiative.higher_ed && (flag.strawberry_research || flag.tech_partner || flag.veldmoor_exchange == 'accepted')]` **Alexander Fontes:** "50.0 as a state company. It earns little. Minister Kaval will tell you that is not the point."

> `[if: flag.project1_awarded != 3 && flag.project3_awarded != 3]` **Tobias Marne:** "Cisterns in the sertão and a desalination plant on the Mognagna coast. It reaches part of the dry area. The trucks keep running for the rest. Whoever holds the keys to the cisterns holds the villages."

> `[if: flag.project1_awarded != 3 && flag.project3_awarded != 3]` **Alexander Fontes:** "43.0 as a state company. It costs to run and it returns nothing I can count."

> `[if: flag.project1_awarded != 4 && flag.project3_awarded != 4]` **Tobias Marne:** "Tapira to the port at Katanaí. The junction can open before the full line. It moves what the farms grow, and anything else we choose to put on it."

> `[if: flag.project1_awarded != 4 && flag.project3_awarded != 4]` **Alexander Fontes:** "68.0 as a state company. The most expensive model here. It earns from the first full season."

> `[if: flag.project1_awarded != 5 && flag.project3_awarded != 5]` **Tobias Marne:** "Landings and a regular boat service on the Ibira, down to Tekoku. Slow to build. It touches four states. It is also the river the Red Tree uses."

> `[if: flag.project1_awarded != 5 && flag.project3_awarded != 5]` **Alexander Fontes:** "40.0 as a state company. The landings each need their own agreement, and none of those is in my figure."

> `[if: flag.project1_awarded != 6 && flag.project3_awarded != 6]` **Tobias Marne:** "The housing and sanitation works President Luz began in the Katanaí periphery and left half dug. The streets are surveyed. People there have been promised it twice."

> `[if: flag.project1_awarded != 6 && flag.project3_awarded != 6]` **Alexander Fontes:** "36.0 as a state company. The cheapest. It earns almost nothing and nobody who lives there will care."
→ room

## room

⚙️ The priority: one choice, the approved options. A project awarded in round one is not on the table. "Leave the capital uncommitted" is the refusal route and ends the scene.

1. **"Develop the rare earths in Ibira."** `[show if: flag.project1_awarded != 1 && flag.project3_awarded != 1]` `[flag: great_project2 = 1]` `→ finance`
   ↳ > **Tobias Marne:** "The survey can tell us where the work could begin. It can’t tell us what the communities will agree to."
2. **"Open a technology and university hub."** `[show if: flag.project1_awarded != 2 && flag.project3_awarded != 2 && flag.initiative.higher_ed && (flag.strawberry_research || flag.tech_partner || flag.veldmoor_exchange == 'accepted')]` `[flag: great_project2 = 2]` `→ hub-partner`
   ↳ > **Tobias Marne:** "The host can take the first intake if the industry placements are confirmed."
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

⚙️ Asked only when the hub is the priority. Kaval lays out three hosts: Strawberry's own laboratories (fast; ties the company to the state), the public university with placements (slower; hers), a science partnership with Veldmoor (foreign credibility; the Veldran question in Tekoku, and friction with the Federation and with Strawberry). The first option leaves it for the site visit at 6.1, which asks the same question when `hub_partner` is unset. The hub's price follows the partner at the award.

> **Helena Kaval:** "Before you send it to the Treasury: somebody has to run the laboratories. I can give you three names, or you can see the campus first."

1. **"I'll decide that on the campus."** `→ finance`
2. **"Strawberry runs the laboratories."** `[show if: flag.strawberry_research || flag.strawberry_protected]` `[flag: hub_partner = strawberry]` `[works loyalty +2]` `[kaval loyalty -1]` `→ finance`
   ↳ > **Helena Kaval:** "Martin Works will have it open in a year. It will be his in everything but the deed."
3. **"The public university runs it, with industry placements."** `[flag: hub_partner = university]` `[kaval loyalty +2]` `→ finance`
   ↳ > **Helena Kaval:** "Slower, and ours. I'll take the rector the news myself."
4. **"A science partnership with Veldmoor."** `[show if: flag.veldmoor_exchange == 'accepted' || flag.veldmoor_terms == 'academy' || flag.veldmoor_terms == 'places']` `[flag: hub_partner = veldmoor]` `[veldmoor relation +1]` `[federation relation -1]` `[works loyalty -1]` `→ finance`
   ↳ > **Helena Kaval:** "Their professors, our students, in Atiaiaba. The Front will either cheer the Veldran flag on the door or call it a foreign campus. I can't tell you which."

## finance | Who Pays

⚙️ Financing the priority just chosen (economy-market S4 `party-business-council`; great-powers-debt `power-two-offers` with its risk). Four sources. Domestic: the Treasury pays the award price at 6.1 and owes nobody. Private co-investment: Lucia Brandt's Industrial Federation puts 20.0 on the table now and expects an operator's seat when the project opens (`private_coinvestment`; she answers at 7.2). One power: 15.0 now from the Arennian Federation or from Zharan, and the other takes it badly. Both powers on separate work: 25.0, at the price of influence abroad, and only while both relations are good. If Lara bargained with Pryce and gave Zharan the berth and one of them has since cooled, both foreign offers are withdrawn ("you are shopping us") and Fontes says so. The money arrives today; it is returned if no work order is signed by the last year.

> **Alexander Fontes:** "Then the other page: who pays. The award is in the autumn. Money promised today is money I can count against it."

> **Alexander Fontes:** "Lucia Brandt has written for the Katanaí Industrial Federation. Its members will put in 20.0 now. In return they want one of theirs to operate it when it opens. She signs the letter herself."

> `[if: flag.pryce_bargain && flag.zharan_port == 'berth' && (relation.federation < 3 || relation.zharan < 3)]` **Alexander Fontes:** "Both embassies told me this week, separately, that they have no offer for this project. The Arennian one used the word 'shopping'. So did the other."

> `[if: !(flag.pryce_bargain && flag.zharan_port == 'berth' && (relation.federation < 3 || relation.zharan < 3)) && (relation.federation >= 3 || relation.zharan >= 3)]` **Alexander Fontes:** "Abroad, each power that is still speaking to us will put in 15.0 if it is the only one. Each will say why the other should not."

1. **"Keep it domestic. The Treasury pays."** `[flag: project2_financing = domestic]` `→ END`
   ↳ > **Alexander Fontes:** "Then it is ours and so is the bill. I'll mark the balance."
2. **"Accept Lucia Brandt's co-investment."** `[gain: 20 FC]` `[flag: project2_financing = private]` `[flag: private_coinvestment = true]` `[flag: project2_advance = 20]` `[business opinion +2]` `[unions opinion -1]` `[cv opinion -1]` `[-1 ECON]` `→ END`
   ↳ > **Alexander Fontes:** "I'll answer her today. She will want the operator named in the work order, and she will read the work order."
3. **"Take the Arennian Federation's money."** `[show if: relation.federation >= 3 && !(flag.pryce_bargain && flag.zharan_port == 'berth' && (relation.federation < 3 || relation.zharan < 3))]` `[gain: 15 FC]` `[flag: project2_financing = federation]` `[flag: project2_advance = 15]` `[federation relation +1]` `[zharan relation -1]` `[nf opinion -1]` `[-1 IDEN]` `→ END`
   ↳ > **Alexander Fontes:** "Their bank, their approved suppliers. I'll have the list by Friday."
4. **"Take Zharan's money."** `[show if: relation.zharan >= 3 && !(flag.pryce_bargain && flag.zharan_port == 'berth' && (relation.federation < 3 || relation.zharan < 3))]` `[gain: 15 FC]` `[flag: project2_financing = zharan]` `[flag: project2_advance = 15]` `[zharan relation +1]` `[federation relation -1]` `[nf opinion -1]` `[-1 IDEN]` `→ END`
   ↳ > **Alexander Fontes:** "Their bank, their equipment. Sadrah will want to see the site."
5. **"Both powers, each on separate work."** `[show if: relation.federation >= 3 && relation.zharan >= 3]` `[cost: 1 EPI]` `[gain: 25 FC]` `[flag: project2_financing = both]` `[flag: project2_advance = 25]` `[marne loyalty +1]` `→ END`
   ↳ > **Alexander Fontes:** "Two banks on one site, each watching the other's invoices. It is the cheapest money here, and the most letters."
