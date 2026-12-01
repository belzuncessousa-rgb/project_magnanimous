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

The committee room has one long table. Roan Telves sits at the end nearest the door with the clause in front of him. Pastor Kerner Muul has taken the chair opposite and has not opened his copy.

> **Roan Telves:** "Madam President. Two paragraphs. A donation above a fixed sum to any church is income, and is taxed as income. Every congregation keeps a register of what it receives, open to inspection. I told your Chief of Staff two years ago that we would file it."

> **Kerner Muul:** "A hall that feeds three hundred people on a Wednesday lives on four or five large gifts a year. Tax those, and it feeds two hundred. That is all my speech."

> **Alexander Fontes:** "The Treasury would collect about 3.0 a year from it. I am asked to say that the figure is small and that it is not nothing."

> `[if: flag.holy_visit == 'state']` **Kerner Muul:** "The Republic received the Holy Father with a guard of honour. Now it wants to read my congregation's account book. My people will put those two things side by side."

> `[if: flag.muul_bridge]` **Kerner Muul:** "I came up to your office from the Esplanade and told them you had received me. I would like not to have been wrong."

> `[if: flag.vigil_response == 'cleared']` **Kerner Muul:** "You cleared the Esplanade. They went home and they remember. I will not tell you what a second night would look like."

> `[if: flag.ca_terms == 'merit']` **Roan Telves:** "You took our selection rule into the constitutional text. I do not hold that against this. They are the same idea: offices and money both leave a record."

→ decide

## decide

1. **"Leave it to the Senate. The government takes no position."** `[flag: church_donations_position = senate]` `[vote: church_donations]` `→ outcome`
2. **"The government backs the clause."** `[flag: church_donations_position = backed]` `[ca opinion +2]` `[fff opinion -2]` `[telves loyalty +1]` `[muul loyalty -2]` `[-2 RELIG]` `[+1 STRUCT]` `[vote: church_donations]` `→ outcome`
   ↳ > **Roan Telves:** "Then it goes to the floor with your bench behind it. I'll count mine tonight."
3. **"Registers, yes. No tax."** `[flag: church_donations_position = register]` `[flag: church_donations_scope = register]` `[ca opinion +1]` `[fff opinion -1]` `[-1 RELIG]` `[+1 STRUCT]` `→ END`
   ↳ > **Kerner Muul:** "A book on the door of every hall. My congregations can live with a book. Pastor Baal will not thank you for the reading."
4. **"Withdraw it, Senator. Pastor, I'll want your bench's votes this year."** `[cost: 1 IPI]` `[flag: church_donations_position = withdrawn]` `[flag: fff_deal = donations]` `[fff opinion +2]` `[muul loyalty +1]` `[ca opinion -2]` `[telves loyalty -1]` `[+1 RELIG]` `[-1 STRUCT]` `→ END`
   ↳ > **Roan Telves:** "I'll withdraw it because you ask, and file it again under the next president. I'd like that written down."

## outcome

⚙️ The floor's answer, in one line each from the man it concerns. A passed clause costs the government the Front's goodwill whoever backed it; a watered one (registers, a lower rate) a little; a failed one costs it the Alliance's patience if it had backed it.

> `[if: flag.vote.church_donations == 'passed'] [fff opinion -3]` **Kerner Muul:** "It carried. I will tell my congregations what the law now says, and who voted for it. The halls will say the rest on Wednesday."

> `[if: flag.vote.church_donations == 'watered'] [fff opinion -1]` **Kerner Muul:** "They kept the registers and halved the tax. I can call that a mercy from the pulpit. I am not sure I will."

> `[if: flag.vote.church_donations == 'failed']` **Roan Telves:** "It fell. The halls keep their books closed for another term. I'll note which benches closed them."

→ END
