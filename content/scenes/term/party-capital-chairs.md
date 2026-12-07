---
id: party-capital-chairs
title: "The Chairs Trembolo Brought"
kind: briefing
location: capital
required: false
when: "seats.cp >= 2"
background: president-office
portraits: [vando, belzens]
chapter: 5
turn: 3
---

⚙️ The Capital Party at mid-term (representation and economy-market dossiers; draft 2 section D: regated to `seats.cp >= 2`, two faces, Lucas Belzens in the room in both, first writer of his standing after the table at 4.1). Vando Trembolo leads the bench and speaks for the farm states; Lucas Belzens leads the party and speaks for the city and its firms. They do not want the same things, and both came. Chapter question: what will you build or sell for the long run? The Capital Party's answer is the one Lara did not choose, and here it is said to her face a year before the campaign.
⚙️ Two faces. (1) The rural wing (the approved scene): open when the tobacco bill or the agricultural measure divided the bench (`cp_agriculture_dispute`, `tobacco_draft_action == 'seek_support'`). Vando brought three chairs and asked for a fourth; Lucas takes it. `cp_agriculture_response` = full_bench / signed_proposal / government_position decides whether the wing stays in the party (engine, chapter 6: src/game/term-story.ts). (2) The party's line: on every other route. Vando counts what Tapira got (`tapira_bailout`, `planting_order`), Lucas says what his party will run on, read from the record (`tax_reformed`, `arrears`, `debt_second`, her economic direction). Then, in both faces, Lucas asks for one thing himself.
⚙️ Lucas's ask writes `rival.lucas.charge` (the charge he repeats in person at the forum, 8.2: none / taxes / arrears) and moves `popularity.cp`. With payments overdue he asks her to publish the list of unpaid suppliers; otherwise he asks for a pledge of no new taxes before the election. Conceding takes the charge from him and gives his voters something; refusing hands it to him; putting it off leaves what the table at 4.1 wrote. Compass: the tax pledge -1 ECON; publishing the list -1 STRUCT. Lucas is a future playable president: he is correct, quick and not unfriendly, and nothing here says anything about his life (personal detail: author and ChatGPT).

## opening

> `[if: flag.planting_wait]` **Vando Trembolo:** "Madam President, the cutters in Tapira asked me if they should come back to the hall. I told them to wait for a call from your office. I have no date to give them yet."

`[if: flag.cp_agriculture_dispute || flag.tobacco_draft_action == 'seek_support']` `→ wing`

→ line

## wing

Vando Trembolo arrives with two members of his bench. He has asked for a fourth chair. An aide brings one in, but nobody sits in it.

> **Vando Trembolo:** "One of our colleagues said she would come if the party leadership agreed to let her discuss the proposal. She called from the stairs. She's gone back to their office."

He gives you a copy of the statements his group has sent to the leadership. The first concerns an agricultural measure. The second concerns who will speak for the bench at the next negotiation.

> `[if: flag.tobacco_draft_action == 'seek_support']` **Vando Trembolo:** "When Sollis circulated her draft, our leadership agreed to discuss the advertising rules. We asked for the growers to be heard on the proposed levy. They told us to leave that out of the talks."

> **Lara Vento:** "Are you asking me to decide the measure, or to speak to the party?"

> **Vando Trembolo:** "The measure is yours to decide. We need to know what it says before we decide what we tell the party."

> `[if: (flag.fff_cp_offer || flag.fff_bill_position == 'submitted') && seats.fff > 0] [flag: fff_cp_offer = true]` **Vando Trembolo:** "They've offered to put our proposal before their conference. They want us to stand on their programme."

1. **"I'll discuss the measure with the full bench."** `[flag: cp_agriculture_response = full_bench]`
   ↳ Trembolo asks for the text the leadership will see.
2. **"Bring me a proposal your group can actually support."** `[flag: cp_agriculture_response = signed_proposal]`
   ↳ Trembolo agrees to return with signatures or a tally.
3. **"The government's position stands."** `[flag: cp_agriculture_response = government_position]`
   ↳ > **Vando Trembolo:** "Then I'll tell them we have an answer. They can decide who they want speaking for them next week."

## chair

⚙️ The leadership arrives after all: Lucas Belzens takes the fourth chair. He has heard the answer from the corridor. One line to Vando, then his own business with the President.

The door opens again. Lucas Belzens comes in alone and sits in the fourth chair.

> **Lucas Belzens:** "The leadership agreed to discuss it, Vando. I came to say so myself, a little late. Madam President, since I am here, I have one matter of my own."

→ ask

## line

⚙️ Face without the dispute: the two of them together, by appointment. Vando first, on what the farm states got this year. Then Lucas, on what the party will say about the economy, by the record. Information only until the ask.

Vando Trembolo has brought three chairs' worth of senators and left two of them in the corridor. Lucas Belzens sits beside him. They did not arrive together.

> `[if: flag.tapira_bailout == 'plain']` **Vando Trembolo:** "Tapira's growers had their season carried by the Treasury. I said in the Senate who decided it. I am saying it here as well."

> `[if: flag.tapira_bailout == 'crews_first']` **Vando Trembolo:** "The growers got their season, and the cutters were paid before them. My members did not enjoy the order. They took the money."

> `[if: flag.tapira_bailout == 'refused']` **Vando Trembolo:** "Tapira's growers were sent to their banks in a drought. Eleven small farms have changed hands since. I have the names if you want them."

> `[if: flag.tapira_bailout == 'unanswered' || (!flag.tapira_bailout && !flag.planting_order && !flag.planting_wait)]` **Vando Trembolo:** "The growers' association asked the government for a meeting during the drought. It is still asking."

> `[if: flag.planting_order && !flag.tapira_bailout]` **Vando Trembolo:** "The planting measure reached the farms. It was the smaller thing we asked for. It arrived, which is more than I usually report."

⚙️ Added in review round 2 (B71, B17). Vando collects Tapira's price for ending the Senate impasse (`impasse_outcome == 8`, the 4.x crisis): one line, so that bargain has a person who comes back for it. And when the five-year rule on investment taxes was already given to the chambers (`business_pact`, 4.3), Lucas says he cannot charge her on taxes.

> `[if: flag.impasse_outcome == 8]` **Vando Trembolo:** "When the Senate was stuck you asked me what Tapira wanted, and I told you. I have come to see whether it is in this year's case. My growers ask me every week."

> `[if: flag.business_pact]` **Lucas Belzens:** "You have already given the chambers five years without a new tax on investment, in writing. I cannot charge you with what you signed, and I will not pretend to."

> `[if: flag.tax_reformed == 2]` **Lucas Belzens:** "You lowered the rates and simplified the code. My party would have done the same and will say so. We will also say who pays for the smaller state, since you have not."

> `[if: flag.tax_reformed == 1]` **Lucas Belzens:** "You raised the rates on the people who employ the rest. They are my voters, and they have stopped investing while they wait to see what you do next."

> `[if: flag.tax_reformed != 1 && flag.tax_reformed != 2]` **Lucas Belzens:** "Half a term, and the tax code is the one you inherited. My party will ask what the time was used for."

> `[if: flag.debt_second == 'repudiate' || flag.debt_second == 'suspend']` **Lucas Belzens:** "And the debt. Every firm in Katanaí that borrows abroad is paying this year for what your Treasury announced in February. I will not need to exaggerate it."

> `[if: flag.debt_second == 'zharan' || flag.debt_second == 'federation']` **Lucas Belzens:** "On the debt I will be fair. You found cheaper money. I will ask what was pledged for it, and I expect you have an answer."

→ ask

## ask | One Thing from Lucas

⚙️ Lucas asks for one concrete thing, in person, and says plainly that he will use the answer. Two versions by the Treasury's state. Conceding: `rival.lucas.charge = none`, his voters hear he got it (`popularity.cp` down one for him as an opponent with less to say; the Capital Party's opinion of her up). Refusing: the charge is his (`taxes` or `arrears`), `popularity.cp` up. Putting it off: nothing is written here.

> `[if: flag.arrears > 0]` **Lucas Belzens:** "The Treasury owes its suppliers and has not paid them. Publish the list: who is owed, how much, since when. If you publish it, I have nothing to reveal. If you do not, I will find it and read it out."

> `[if: !(flag.arrears > 0)]` **Lucas Belzens:** "Tell the firms of this country that there will be no new taxes before the election. One sentence, in public. If you say it, I cannot campaign on their fear. If you do not, I will."

1. **"You'll have my answer in the campaign."** `→ last-word`
   ↳ > **Lucas Belzens:** "Then I will ask again where more people are listening. Thank you for the chair."
2. **"Publish the list. Every supplier, every date."** `[show if: flag.arrears > 0]` `[flag: rival.lucas.charge = none]` `[flag: arrears_published = true]` `[cp capacity_rv -4]` `[cp opinion +1]` `[business opinion +1]` `[fontes loyalty -1]` `[-1 STRUCT]` `→ last-word`
   ↳ > **Lucas Belzens:** "Good. I will say you did it before I asked twice. I will also read the total."
3. **"The Treasury's books are not your campaign leaflet."** `[show if: flag.arrears > 0]` `[flag: rival.lucas.charge = arrears]` `[cp capacity_rv +4]` `→ last-word`
   ↳ > **Lucas Belzens:** "Then you have told me what my first question at the forum is."
4. **"No new taxes before the election. I'll say it this week."** `[show if: !(flag.arrears > 0)]` `[flag: rival.lucas.charge = none]` `[flag: no_new_taxes_pledge = true]` `[cp capacity_rv -4]` `[cp opinion +1]` `[business opinion +2]` `[unions opinion -1]` `[-1 ECON]` `→ last-word`
   ↳ > **Lucas Belzens:** "Then I lose a speech and my voters gain a year. I can live with that. Vando, you heard it."
5. **"I won't tie the Treasury's hands for your campaign."** `[show if: !(flag.arrears > 0)]` `[flag: rival.lucas.charge = taxes]` `[cp capacity_rv +4]` `→ last-word`
   ↳ > **Lucas Belzens:** "Then I will tell them you were asked and declined. That is all I need to say."

## last-word | Before He Goes

⚙️ Lucas's ask for the ticket has an earlier beat (economy-market and representation reviews, round 2: T11, B18). Only for a president whose course his party can read as its own (the lower-and-simpler reform, the investment rule, or a Capital Party that already thinks well of her); everyone else leaves by the door. He does not offer the ticket: he says where a chair stands if her own party ever closes its door, which is what happens at 8.1 to a market president. Her answer moves `bond.lucas`, which the nomination, the forum and the epilogue read; it moves no vote. NEUTRAL SKELETON: politics only, nothing about Lucas's private life (author's decision D10; personal detail: author and ChatGPT).

`[if: !(flag.tax_reformed == 2 || flag.business_pact || opinion.cp >= 2)]` `→ END`

Lucas Belzens stops at the door and lets Trembolo go ahead of him.

> **Lucas Belzens:** "One more thing, and it is not a charge. A year from now your delegates will read your record aloud. If they close their door on it, my party has a chair. I will say that once and not again."

1. **"I have a party, Senator."** `→ END`
   ↳ > **Lucas Belzens:** "So have I. Good afternoon, Madam President."
2. **"I'll remember who said it."** `[flag: bond.lucas += 1]` `[flag: lucas_chair_offered = true]` `→ END`
   ↳ > **Lucas Belzens:** "That is all I asked."
