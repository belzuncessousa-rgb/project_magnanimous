---
id: party-fff-donations
title: "The Donations Clause"
kind: briefing
location: capital
token: congress
required: false
when: "seats.ca > 0 && seats.fff > 0"
background: congress-office
portraits: [telves, muul, fontes]
chapter: 5
turn: 3
---

⚙️ The Civic Alliance against the Faith and Family Front, with the government asked to choose (religion dossier N2; merged plan, draft 2 section D: 5.3). The Alliance files a clause that treats large donations to churches as taxable income and makes every congregation keep a public register of them. Roan Telves leads the Alliance and wants clean books everywhere; he announced this clause when he named his price for the constitutional package (`party-ca-terms`, 3.3). Pastor Kerner Muul leads the Front's bench and says what it does to the Wednesday meal halls. Alexander Fontes says what it brings in, in money. Chapter question: what will you build or sell for the long run? Here: whether the state looks into the churches' accounts, for good. Tone: a Senate committee room; procedural, close quarters, three people who will meet again.
⚙️ Earlier decisions answered for: the Alliance's terms at 3.3 (`ca_terms`), the Holy Father's visit (`holy_visit`: Muul counts a state visit as the government having chosen a church already), the parish kitchens and the centre grant (`communion_kitchens`, `fff_deal`), the vigil if it has happened (`vigil_response`, `muul_bridge`).
⚙️ The decision writes `church_donations_position` (senate / backed / register / withdrawn). Backing it or leaving it to the Senate sends bill `church_donations` to the floor (content/bills.json; `vote.church_donations` = passed / watered / failed, read by the vigil meter `faith_unrest`); "registers only" writes `church_donations_scope = register` and no tax; asking the Alliance to withdraw it for the Front's votes writes `fff_deal = donations`. An unplayed scene is `church_donations_position = 'unanswered'` and the clause is not called (src/game/chapter-five.ts). Who answers later: the Esplanade (`term-crisis-vigil`), Pastor Baal at 6.2 (`party-fff-baal`), the endorsement at 8.2, the corruption arc (the registers make Baal's accounts visible), the epilogue (the register on the hall door). Compass, by what Lara tries to do: backing the clause -2 RELIG and +1 STRUCT; registers only -1 RELIG and +1 STRUCT; withdrawing it for the Front +1 RELIG and -1 STRUCT; leaving it to the Senate moves nothing. Deferred: the free favour from the Front on the next bill (`fff_deal = donations` is written; the vote screen does not read it yet).

## opening

Roan Telves has the Civic Alliance's clause in front of him. He has folded the page at the paragraph about tax. Pastor Kerner Muul sits across the committee table with his copy and a meal hall's accounts. Fontes waits until you have both pages before giving you the Treasury estimate.

> `[if: flag.constitution.religion == 'communion']` **Kerner Muul:** "When the Archbishop takes a collection at the opening of the Senate, does he put it in the same book?"

> `[if: flag.constitution.religion == 'tabernacle']` **Kerner Muul:** "The clerk pays our travel to the Senate service. Does your bill count the fare as a gift?"

> `[if: flag.constitution.religion == 'tabernacle']` **Alexander Fontes:** "Keep the ticket. It's an expense."

> `[if: flag.constitution.religion == 'communion']` **Roan Telves:** "He does. I had the clerk check that sentence twice."

> `[if: flag.constitution.religion == 'secular']` **Roan Telves:** "We settled the question of the state church in the constitution. We left the tax return for today."

> **Roan Telves:** "Every congregation would keep a public register of its large donations. The second paragraph taxes gifts above the stated amount as income. I told your Chief of Staff we would file this separately when we came to see you about the constitution."

Muul opens the hall's accounts and points to a row of payments for food and gas.

> **Kerner Muul:** "That kitchen feeds three hundred people on a Wednesday. Four or five gifts keep it going through the year. If we have to set money aside for the tax, I expect we can serve two hundred. I'd like to know which office will feed the rest."

> **Alexander Fontes:** "On the tax as drafted, the Treasury estimates about 3.0 a year. A public register by itself would leave the amount due unchanged."

> `[if: flag.holy_visit == 'state']` **Kerner Muul:** "You invited the Holy Father as a guest of the Republic. My people will ask why their hall has the Treasury's attention this week."

> `[if: flag.fff_deal == 'open_rules']` **Kerner Muul:** "At the centre you asked for the same rules for anyone applying for municipal money. I'll still take that to my people. The donations on this page came out of their own pockets."

> `[if: flag.muul_bridge]` **Kerner Muul:** "When I came back from your office that night, I told the people on the Esplanade you'd listened to us. They'll ask me about that on Wednesday."

> `[if: flag.vigil_response == 'cleared']` **Kerner Muul:** "You cleared the Esplanade. People still talk about that night. I don't know what they'd do if somebody called them back there."

> `[if: flag.ca_terms == 'merit']` **Roan Telves:** "When we discussed appointments, we talked about who could see the results. Here I want the donors and the congregations to know which gifts will appear in the register, and who can read it."

→ decide

## decide

1. **"Leave it to the Senate. The government takes no position."** `[flag: church_donations_position = senate]` `[vote: church_donations]` `→ outcome`
   ↳ Fontes leaves the estimate with the committee papers. Telves takes the bill to the floor under the Alliance's name.
2. **"The government backs the clause."** `[flag: church_donations_position = backed]` `[ca opinion +2]` `[fff opinion -2]` `[telves loyalty +1]` `[muul loyalty -2]` `[-2 RELIG]` `[+1 STRUCT]` `[vote: church_donations]` `→ outcome`
   ↳ > **Roan Telves:** "I'll let the clerk know the government is backing both paragraphs. Then I'll ask how many of our senators can be there for the vote."
3. **"Registers, yes. No tax."** `[flag: church_donations_position = register]` `[flag: church_donations_scope = register]` `[ca opinion +1]` `[fff opinion -1]` `[-1 RELIG]` `[+1 STRUCT]` `→ END`
   ↳ Telves turns to the first paragraph. The tax bill stays with his papers.
   ↳ > **Kerner Muul:** "My congregations can put out a book. Pastor Baal will want to see what the notice says before any of the halls send their first return."
4. **"Withdraw it, Senator. Pastor, I'll want your bench's votes this year."** `[cost: 1 IPI]` `[flag: church_donations_position = withdrawn]` `[flag: fff_deal = donations]` `[fff opinion +2]` `[muul loyalty +1]` `[ca opinion -2]` `[telves loyalty -1]` `[+1 RELIG]` `[-1 STRUCT]` `→ END`
   ↳ > **Roan Telves:** "I'll tell the clerk to withdraw it. I'd like the committee to record who asked."
   ↳ > **Kerner Muul:** "I'll take your request for support to the bench. They'll want to see the bills you need them for."

## outcome

⚙️ The floor's answer, in one line each from the man it concerns. A passed clause costs the government the Front's goodwill whoever backed it; a watered one (registers, a lower rate) a little; a failed one costs it the Alliance's patience if it had backed it.

> `[if: flag.vote.church_donations == 'passed'] [fff opinion -3]` **Kerner Muul:** "It carried. I'll get the full text to the halls so they can see what they'll have to declare and pay. I'll tell them how the benches voted."

> `[if: flag.vote.church_donations == 'watered'] [fff opinion -1]` **Kerner Muul:** "They kept the registers and halved the tax. I'll have the halls check the new rate before they tell volunteers what they can afford to serve."

> `[if: flag.vote.church_donations == 'failed']` **Roan Telves:** "It fell. The reporting rules and the tax both stay as they are. I'll ask the clerk for the division list before I tell my bench what comes next."

→ END
