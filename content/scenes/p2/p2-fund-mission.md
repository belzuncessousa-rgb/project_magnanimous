---
id: p2-fund-mission
title: The Fund's Mission
kind: fixed
location: capital
token: treasury
portraits: [royce, fontes]
background: treasury-office
chapter: 2
turn: 1
scheduled: true
required: false
---

⚙️ Chapter 2 opens (chapter question: what will you pay to govern?). The Fund's review mission (Anselm Royce) meets Lara with Fontes before the budget. Informational, with pressure; one choice on the tone of the government's answer. Royce is courteous and reports to a board; Fontes wants a schedule he can sign. Earlier decision answered for: how the unpaid bills were handled at 1.2 (the Fund already had most of the numbers) and the note Lara gave Fontes about borrowing (`no_more_fund`). Who answers for the tone: Fontes at 2.3 (`term-debt`: the offer comes with conditions, `fund_conditions`, unless easier terms were asked here, and then it is half the size); Ambassador Pryce at 3.1 (`p2-pryce`); Royce's successors at the second debt decision (`term-debt-second`, planned, 5.1). Compass: "what is good for Kunasai first" +1 IDEN.

## opening

The Fund's review mission has spent a week at the Treasury. Alexander Fontes brings its head, Anselm Royce, to see you before the delegation leaves. Royce is an Arennian economist in his fifties. He greets you in Kunasaian and waits while his assistant puts a copy of the report in front of you.

> **Alexander Fontes:** "Mr Royce, could you start with what the mission found in the accounts?"

> **Anselm Royce:** "Of course. We checked the list of unpaid bills against the figures the Fund already had. Your staff helped us establish which bills the ministries expect to settle this year."

Royce opens the report at a table of interest payments and moves it within reach.

> **Anselm Royce:** "On these figures Kunasai can meet its debt payments. The interest already takes a large share of your receipts. If those receipts fall, you still have the same payment dates. My board wants to know whether you plan to reduce the balance, keep paying on the present schedule, or ask for further financing."

> `[if: flag.no_more_fund]` **Alexander Fontes:** "You asked me in January to prepare the figures without any new borrowing. That's the basis of the schedule I gave the mission."

> **Anselm Royce:** "If you request a new loan, the board will want to discuss what the government would commit to in exchange. We've left you our preliminary terms."

> **Anselm Royce:** "There's one point on which your minister and I still disagree. If a supplier delivers in March and you expect to pay him in June, I want the money set aside in March."

> **Alexander Fontes:** "Even if we have three months to inspect the delivery and dispute the invoice?"

> **Anselm Royce:** "That's how some of the last government's invoices went missing from this table."

Fontes turns back a page.

> **Alexander Fontes:** "Then let's show the disputed bills separately. I'll give you the date each one came in. I won't tell a ministry it's run out of money because a contractor sent the same bill twice."

→ questions

## questions

1. **"What conditions, exactly?"** `[once]` `→ questions`
   ↳ > **Anselm Royce:** "We would start with a ceiling on new spending and a list of state companies that could be sold. Your Treasury can bring us figures for a different proposal. The board decides which terms to approve."
2. **"And if we simply continue as we are?"** `[once]` `→ questions`
   ↳ > **Anselm Royce:** "You'll keep the existing agreement and the payments that come with it. At the next review we'll ask how much of your budget they're taking."
   ↳ > **Alexander Fontes:** "We'd still put the interest on the first page, before any new requests from the ministries."
3. **"Who decides at the Fund?"** `[once]` `→ questions`
   ↳ > **Anselm Royce:** "The mission makes a recommendation. The board decides, and its members' votes are weighted by their shares."
   ↳ > **Alexander Fontes:** "The Arennian Federation holds the largest share."
4. **"Thank you. I'll give you our position."** `→ answer`

## answer

1. **"We'll present a credible plan. Kunasai pays its debts."** `[federation relation +1]` `[fontes loyalty +1]` `[flag: fund_tone = 1]`
   ↳ > **Anselm Royce:** "I'll report that. If you send the plan when it's ready, I can attach the Treasury's figures to my report."
2. **"We'll decide what is good for Kunasai first. The Fund will be informed."** `[federation relation -1]` `[+1 IDEN]` `[flag: fund_tone = 2]`
   ↳ > **Anselm Royce:** "Of course. I'll tell the board to expect your answer after you've settled the government's priorities."
   ↳ Fontes writes it down while Royce closes the report.
3. **"We need easier terms. A longer schedule, without new conditions."** `[cost: 1 EPI]` `[flag: fund_tone = 3]` `[flag: fund_terms_eased = true]`
   ↳ Royce sets his pen across the open page.
   ↳ > **Anselm Royce:** "I can recommend a longer repayment schedule without new conditions. I may be able to make a case for it if the loan is smaller. I have to take that to the board before I can give you an answer."

## close

Fontes stays behind when the delegation leaves.

> **Alexander Fontes:** "I'll bring you the schedule we already owe on and any offer the board makes. Treasury enters the money when we draw it. Until then I'll keep the loan off the allocation pages."

1. **"Then we'll choose."** `[flag: seen_fund_mission = true]`

→ END
