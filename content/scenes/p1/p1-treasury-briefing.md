---
id: p1-treasury-briefing
title: The Debt
kind: briefing
location: capital
token: treasury
portraits: [fontes]
background: treasury-office
chapter: 1
turn: 2
scheduled: true
required: true
---

⚙️ The in-depth debt meeting Fontes asked for in the Blue Room. He explains: the debt to the Fund and its interest (~11% of revenue), unpaid bills left by the previous government, and the Corvel contract behind Luz's unfinished sanitation works. NO debt decision (that is chapter 2). Decided here: how the news is handled and what happens to the Corvel file. Optional follow-up questions are informational.

## opening

The Ministry of the Treasury is a grey office tower near the palace. Fontes' office is on the ninth floor. There are files on every chair except one, which he has cleared for you.

Fontes moves a stack of invoices off the corner of his desk. Underneath is a plan of the sanitation works, folded to the page that shows the streets above Katanaí.

> **Alexander Fontes:** "President Luz borrowed from the Fund eight years ago to lay those pipes. We've refinanced the loan twice. In every hundred we collect in taxes, about eleven now goes on interest."

> **Lara Vento:** "How much of that pays off the original loan?"

> **Alexander Fontes:** "None of the eleven. That's what it costs to carry the debt. The people who delivered these pipes are a different matter."

He takes the top invoice and turns it round so you can read the signature at the bottom. Somebody at the works accepted delivery. The box for the Treasury payment is empty.

> **Alexander Fontes:** "In its last eight months the government left bills like this out of the accounts. My staff found them last week. We owe the suppliers that money. It leaves us less to work with than we thought during the campaign."

> **Lara Vento:** "And if we send the builders back?"

> **Alexander Fontes:** "Corvel still holds the contract. The works stopped, but nobody cancelled it. If we want Corvel to finish the job, we either pay the prices in this annex or get them to agree to new ones. Our other course is to challenge the contract in court."

He leaves the annex open between you.

→ questions

## questions

⚙️ Optional follow-ups (information only).

1. **"Who else knows all this?"** `[once]` `→ questions`
   ↳ > **Alexander Fontes:** "The Fund knows the size of the debt; it's in their reports. The unpaid bills, only the last Treasury minister and my staff. The details of the Corvel contract, probably only me. They're in the annexes, and few people read those."
2. **"How bad are Corvel's prices?"** `[once]` `→ questions`
   ↳ > **Alexander Fontes:** "Annex nine lists the unit prices. A metre of sewer pipe was priced at about what a metre of railway costs. I'd estimate the works were overpriced by about forty percent."
3. **"What does the Fund expect from us?"** `[once]` `→ questions`
   ↳ > **Alexander Fontes:** "The Fund sends a review mission in March. They'll ask whether we intend to start paying back the principal, borrow more, or continue as we are. We'll have to decide that with the budget."
4. **"I understand. Let's talk about what we do now."** `→ telling`

## telling

⚙️ Two decisions in this office: who is told about the unpaid bills, and where the Corvel binder goes. Fontes guards the Treasury and dislikes surprises; he wants the figures trusted. Earlier decision answered for: none (he reads back the inherited accounts). Who answers for these: Anselm Royce at 2.1 (`p2-fund-mission`: the Fund already has most of the numbers), Pelan Avros at 1.3 (`p1-avros-bench`, who has heard someone is reading the contract), Marne at 3.1 (`p2-contractor`, the Corvel option), and Salgado's department if it is funded (`p3-crisis-avros`). Compass: none (how the news is handled informs; it is not yet a direction). Course: public = a line held; blaming the last government = an outcome forced; the binder kept closed = a rule bent. One voice beat at most: the binder's thought is silent when "nobody" already had its own.

> **Alexander Fontes:** "The first thing I can't decide for you: who do we tell about the unpaid bills and the real size of the problem, and how?"

1. **"The public. This week, in plain language."** `[fontes loyalty +2]` `[flag: hole_public = true]` `[approval -3 @ all]` `[media opinion +1]` `[flag: path_hold += 1]`
   ↳ > **Alexander Fontes:** "Good. The markets will be unhappy for a few days. After that they'll trust our figures more."
2. **"Nobody, until we have a plan to present with it."** `[fontes loyalty -1]` `[flag: hole_quiet = true]` `[flag: voice += 1]`
   ↳ > **Alexander Fontes:** "I can keep it inside this building for a while. Not for long. The Fund already has most of the numbers, and journalists read the Fund's reports."
   ↳ *A few weeks, then the whole truth with a plan attached. That is better for everyone.*
3. **"Tell it, and make clear it was the last government's doing."** `[cp opinion -2]` `[approval +2 @ ibicui, mognagna]` `[fontes loyalty +1]` `[flag: hole_castelar = true]` `[flag: path_harden += 1]`
   ↳ > **Alexander Fontes:** "It's true, so I can say it. The Capital Party will remember that we said it."
4. **"That's an order, Alexander. Figure it out."** `[fontes loyalty -1]` `[flag: alexander_ordered = true]`
   ↳ He takes off his glasses and looks at you for a moment.
   ↳ > **Alexander Fontes:** "Very well, Madam President. I'll put that in the minutes, word for word."

⚙️ Option 4 is the hook for the achievement "That's an order from your commander — tell Alexander to figure it out" (flag alexander_ordered).

## corvel

He puts a thick binder on the desk. The label on the spine reads *Great Sanitation Works — Corvel — Annexes 1–14*.

> **Alexander Fontes:** "This is the Corvel contract. President Luz signed it. If you want to finish those works one day, this is what you'd be dealing with. What should I do with it?"

1. **"Send it to Renata Salgado at Justice."** `[salgado loyalty +1]` `[pm opinion -1]` `[flag: corvel_to_salgado = true]` `[flag: path_hold += 1]`
   ↳ > **Alexander Fontes:** "She'll look for who wrote those prices. Some of those people are still in your party. You should know that before you send it."
   ↳ > "Send it."
2. **"Keep it here for now. Nobody opens it until we've passed a budget."** `[flag: corvel_held = true]` `[flag: voice += 1]` `[flag: path_corrupt += 1]`
   ↳ He puts the binder on the shelf behind his desk.
   ↳ `[if: !flag.hole_quiet]` *You need the PM's votes for the budget. After that, the contract can go wherever it has to go.*
3. **"Work out what it would cost to finish the works at fair prices."** `[fontes loyalty +1]` `[flag: corvel_costed = true]`
   ↳ > **Alexander Fontes:** "Less than you'd think. Half the pipes are already in the ground. If we could renegotiate the prices, it would be the cheapest of the large projects. I'll prepare the figures for Tobias."

## march

> **Alexander Fontes:** "Last thing. The Fund's mission arrives in March, led by a man called Anselm Royce. Before then I'll prepare the three options for you on paper: paying down the principal, borrowing more, or continuing as we are."

> "What would you do?"

> **Alexander Fontes:** "I'd pay back a little. It doesn't change much in the short term, but the Fund pays attention to it."

1. **"Prepare all three options. We'll decide with the budget."** `[flag: fontes_hole_known = true]` `[flag: seen_treasury_briefing = true]`
   ↳ > **Alexander Fontes:** "You'll have them in February."
2. **"I don't want to borrow more. Note that."** `[fontes loyalty +1]` `[-1 WELF]` `[flag: fontes_hole_known = true]` `[flag: no_more_fund = true]` `[flag: seen_treasury_briefing = true]`
   ↳ > **Alexander Fontes:** "Noted. I'll still prepare the option, so you can see what you're turning down."
3. **"I want room for a great project first. The Fund can wait."** `[fontes loyalty -2]` `[+1 ECON]` `[flag: fontes_hole_known = true]` `[flag: projects_first = true]` `[flag: seen_treasury_briefing = true]`
   ↳ > **Alexander Fontes:** "The Fund doesn't usually wait. But I'll look for room."

→ END
