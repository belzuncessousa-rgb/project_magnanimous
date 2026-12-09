---
id: party-capital-chairs
title: "The Chairs Trembolo Brought"
kind: briefing
location: capital
required: false
when: "seats.cp >= 2"
background: president-office
portraits: [vando, belzens]
openingCast: [vando]
chapter: 5
turn: 3
---

⚙️ The Capital Party at mid-term (representation and economy-market dossiers; draft 2 section D: regated to `seats.cp >= 2`, two faces, Lucas Belzens in the room in both, first writer of his standing after the table at 4.1). Vando Trembolo leads the bench and speaks for the farm states; Lucas Belzens leads the party and speaks for the city and its firms. They do not want the same things, and both came. Chapter question: what will you build or sell for the long run? The Capital Party's answer is the one Lara did not choose, and here it is said to her face a year before the campaign.
⚙️ Two faces. (1) The rural wing (the approved scene): open when the tobacco bill or the agricultural measure divided the bench (`cp_agriculture_dispute`, `tobacco_draft_action == 'seek_support'`). Vando brought three chairs and asked for a fourth; Lucas takes it. `cp_agriculture_response` = full_bench / signed_proposal / government_position decides whether the wing stays in the party (engine, chapter 6: src/game/term-story.ts). (2) The party's line: on every other route. Vando counts what Tapira got (`tapira_bailout`, `planting_order`), Lucas says what his party will run on, read from the record (`tax_reformed`, `arrears`, `debt_second`, her economic direction). Then, in both faces, Lucas asks for one thing himself.
⚙️ Lucas's ask writes `rival.lucas.charge` (the charge he repeats in person at the forum, 8.2: none / taxes / arrears) and moves `popularity.cp`. With payments overdue he asks her to publish the list of unpaid suppliers; otherwise he asks for a pledge of no new taxes before the election. Conceding takes the charge from him and gives his voters something; refusing hands it to him; putting it off leaves what the table at 4.1 wrote. Compass: the tax pledge -1 ECON; publishing the list -1 STRUCT. The wheel opens an optional question. Only following it up brings the workshop back at the forum.

## opening

> `[if: flag.planting_wait]` **Vando Trembolo:** "Madam President, the cutters in Tapira asked me if they should come back to the hall. I told them to wait for a call from your office. I have no date to give them yet."

`[if: flag.cp_agriculture_dispute || flag.tobacco_draft_action == 'seek_support']` `→ wing`

→ line

## wing

Vando Trembolo and two members of his bench take the three chairs opposite your desk. An aide brings in the extra chair Trembolo asked for. He pulls it up beside his own.

> **Vando Trembolo:** "One of our colleagues said she would come if the leadership put the proposal on its agenda. She called from the stairs. She's gone back to the party office to wait for an answer."

Trembolo gives you the two letters his group sent to the leadership. One asks to be heard on the measures affecting growers. The other asks the party to agree who will speak for the bench when it next meets the government.

> `[if: flag.tobacco_draft_action == 'seek_support']` **Vando Trembolo:** "When Sollis circulated her draft, our leadership agreed to discuss the advertising rules. We asked for the growers to be heard on the proposed levy. They told us to leave that out of the talks."

> **Lara Vento:** "Are you asking me to decide the measure, or to speak to the party?"

> **Vando Trembolo:** "I want to know which text our growers will have to work under. Then I need to know if my group can come back to discuss it with the rest of the bench here."

> `[if: (flag.fff_cp_offer || flag.fff_bill_position == 'submitted') && seats.fff > 0] [flag: fff_cp_offer = true]` **Vando Trembolo:** "Faith and Family offered to put our proposal before their conference. They'd want us to stand on their programme if we went with them. The people who came with me want to see what this party can still do first."

1. **"I'll discuss the measure with the full bench."** `[flag: cp_agriculture_response = full_bench]`
   ↳ Trembolo asks for enough copies of the text for every member to read the same terms before the meeting.
2. **"Bring me a proposal your group can actually support."** `[flag: cp_agriculture_response = signed_proposal]`
   ↳ Trembolo turns over his copy of the letter and asks his colleagues who can speak to the members who stayed away. He says he'll bring you back the names of those willing to sign.
3. **"The government's position stands."** `[flag: cp_agriculture_response = government_position]`
   ↳ > **Vando Trembolo:** "Then I'll tell them we have an answer. They can decide who they want speaking for them next week."

## chair

⚙️ The leadership arrives after all: Lucas Belzens takes the fourth chair. He has heard the answer from the corridor. One line to Vando, then his own business with the President.

The door opens again. Lucas Belzens comes in alone and sits in the fourth chair. `[room: belzens]`

> **Lucas Belzens:** "I've told the executive we should hear it, Vando. I'll ask them to put it on the agenda. Madam President, while I'm here, there's something I'd like to ask for myself."

→ ask

## line

⚙️ Face without the dispute: the two of them together, by appointment. Vando first, on what the farm states got this year. Then Lucas, on what the party will say about the economy, by the record. Information only until the ask.

Trembolo tells the aide the other two senators will wait outside. When Lucas Belzens arrives, he takes the chair beside Trembolo and waits while he finishes with the farm figures. `[room: belzens]`

> `[if: flag.tapira_bailout == 'plain']` **Vando Trembolo:** "Treasury got our growers through the season. I thanked you on the floor of the Senate. I wanted to thank you in person, too."

> `[if: flag.tapira_bailout == 'crews_first']` **Vando Trembolo:** "My growers were furious when they heard the cutters had been paid first. I don't recall anyone sending their cheque back, though."

> `[if: flag.tapira_bailout == 'refused']` **Vando Trembolo:** "Tapira's growers were sent to their banks in a drought. Eleven small farms have changed hands since. I have the names if you want them."

> `[if: flag.tapira_bailout == 'unanswered' || (!flag.tapira_bailout && !flag.planting_order && !flag.planting_wait)]` **Vando Trembolo:** "The growers' association asked the government for a meeting during the drought. It is still asking."

> `[if: flag.planting_order && !flag.tapira_bailout]` **Vando Trembolo:** "The planting measure reached the farms. It was the smaller thing we asked for. It arrived, which is more than I usually report."

⚙️ Added in review round 2 (B71, B17). Vando collects Tapira's price for ending the Senate impasse (`impasse_outcome == 8`, the 4.x crisis): one line, so that bargain has a person who comes back for it. And when the five-year rule on investment taxes was already given to the chambers (`business_pact`, 4.3), Lucas says he cannot charge her on taxes.

> `[if: flag.impasse_outcome == 8]` **Vando Trembolo:** "When the Senate was stuck you asked what Tapira wanted. We sent you our request for a hearing on the agriculture schedule and what the states keep. The growers ask me every week whether there's a date for it."

> `[if: flag.business_pact]` **Lucas Belzens:** "The chambers have your promise in writing on investment taxes. I won't tell them you're planning to tax their next investment. They'll still ask what will happen to the rest of their bills."

> `[if: flag.tax_reformed == 2]` **Lucas Belzens:** "You lowered the rates and simplified the code. My party would have done the same and will say so. We will also say who pays for the smaller state, since you have not."

> `[if: flag.tax_reformed == 1]` **Lucas Belzens:** "You raised the business rates. Two firms from my district put their orders on hold after the vote. They'll ask me what comes next when I speak to them."

> `[if: flag.tax_reformed != 1 && flag.tax_reformed != 2]` **Lucas Belzens:** "It's been two years, Lara. What do I tell people when they ask why they're still paying exactly the same taxes?"

> `[if: flag.debt_second == 'repudiate' || flag.debt_second == 'suspend']` **Lucas Belzens:** "Since the Treasury's debt announcement, firms in Katanaí have told me their lenders abroad want higher rates. I'll ask the Treasury which of those costs it counted before it made the announcement."

> `[if: flag.debt_second == 'zharan' || flag.debt_second == 'federation']` **Lucas Belzens:** "You found cheaper financing for the debt. I'll ask the Treasury to publish what the new lender asked for in return."

→ ask

## ask | One Thing from Lucas

> `[if: flag.lucas_workshop && flag.arrears > 0]` **Vando Trembolo:** "Do we get the list of overdue bills?"

> `[if: flag.lucas_workshop && !(flag.arrears > 0)]` **Vando Trembolo:** "Can we tell them you'll give the tax pledge?"

⚙️ Lucas asks for one concrete thing, in person, and says plainly that he will use the answer. Two versions by the Treasury's state. Conceding: `rival.lucas.charge = none`, his voters hear he got it (`popularity.cp` down one for him as an opponent with less to say; the Capital Party's opinion of her up). Refusing: the charge is his (`taxes` or `arrears`), `popularity.cp` up. Putting it off: nothing is written here.

`[if: !flag.lucas_workshop]` A small brass wheel rolls off the order Lucas has brought. Trembolo stops it with his thumb.

> `[if: !flag.lucas_workshop && flag.lucas_dinner == 'curious']` **Lucas Belzens:** "From the fish market, under the clock that says twenty past eleven. They used to import these."

> `[if: !flag.lucas_workshop && flag.lucas_dinner == 'sharp']` **Lucas Belzens:** "I went back to the fish market after that dinner. The women who took me round had quite a list for my party. This was the only thing small enough to bring."

> `[if: !flag.lucas_workshop && flag.lucas_dinner != 'curious' && flag.lucas_dinner != 'sharp']` **Lucas Belzens:** "It's for an ice machine at the fish market. We used to wait six weeks for one of these. A shop in Katanaí made this one on Friday."

> `[if: !flag.lucas_workshop && flag.arrears > 0]` **Lucas Belzens:** "Suppliers with overdue bills have been coming to my office. I'd like Treasury to publish who is owed, how much and since when. If it publishes the list, that's what I'll take to those firms. If it doesn't, I'll ask for the figures in public."

> `[if: !flag.lucas_workshop && !(flag.arrears > 0)]` **Lucas Belzens:** "I'd like you to tell firms in public there will be no new taxes before the election. An assurance here stays between us. The people drawing up next year's orders need to be able to point to a statement."

1. **"You'll have my answer in the campaign."** `→ last-word`
   ↳ > **Lucas Belzens:** "I'll ask again during the campaign, then. You can give me your answer where everyone can hear it."
2. **"Publish the list. Every supplier, every date."** `[show if: flag.arrears > 0]` `[flag: rival.lucas.charge = none]` `[flag: arrears_published = true]` `[cp capacity_rv -4]` `[cp opinion +1]` `[business opinion +1]` `[fontes loyalty -1]` `[-1 STRUCT]` `→ last-word`
   ↳ > **Lucas Belzens:** "I'll tell the suppliers to look for the Treasury's list. Some of them will want to know how it decides who is paid first."
3. **"The Treasury's books are not your campaign leaflet."** `[show if: flag.arrears > 0]` `[flag: rival.lucas.charge = arrears]` `[cp capacity_rv +4]` `→ last-word`
   ↳ > **Lucas Belzens:** "Then I'll ask for the accounts at the forum. The firms that have spoken to me will be listening."
4. **"No new taxes before the election. I'll say it this week."** `[show if: !(flag.arrears > 0)]` `[flag: rival.lucas.charge = none]` `[flag: no_new_taxes_pledge = true]` `[cp capacity_rv -4]` `[cp opinion +1]` `[business opinion +2]` `[unions opinion -1]` `[-1 ECON]` `→ last-word`
   ↳ > **Lucas Belzens:** "I'll give the firms the date. They'll want to see the exact wording when it comes out."
5. **"I won't tie the Treasury's hands for your campaign."** `[show if: !(flag.arrears > 0)]` `[flag: rival.lucas.charge = taxes]` `[flag: lucas_tax_pledge_refused = true]` `[cp capacity_rv +4]` `→ last-word`
   ↳ > **Lucas Belzens:** "I'll tell the firms I asked for a public pledge and you didn't give me one. Then I'll ask again at the forum."
6. **"What are they ordering, Lucas?"** `[show if: !flag.lucas_workshop]` `[once]` `→ workshop`

## workshop | The Second Order

> **Lucas Belzens:** "Three hundred wheels for a firm in Arenza. The first order was for thirty. There are two sisters running that shop, and until last year they did repairs out of the back of a van."

Trembolo turns the wheel over. There are two sets of initials stamped on the underside.

> **Lucas Belzens:** "My daughter sent me a photograph of one of their ice machines. She designs the cooling units that go inside them. My wife had to enlarge the photograph so I could read the plate."

> **Lara Vento:** "She lives there?"

> **Lucas Belzens:** "Six years now. When she went away I told her we'd be making our own machines by the time she finished her training. We were two years late. I've still got the first catalogue in my desk."

He unfolds the order and shows you the calculation in the margin.

> **Lucas Belzens:** "At that volume they'll need twelve more people. I've asked the bank to take the order itself as security for the loan. If they'll do it once, I can take the same terms round every workshop in the city."

1. **"Is there a job for your daughter among the twelve?"** `[flag: lucas_workshop = daughter]` `→ ask`
   ↳ He runs his finger down the figures again.
   ↳ > **Lucas Belzens:** "Eleven on the floor. One in dispatch. I did send her the announcement."
   ↳ > **Vando Trembolo:** "What did she say?"
   ↳ > **Lucas Belzens:** "She asked me to send a picture of the dog."
2. **"I'd have the public bank take those orders. Your friends can compete with it."** `[flag: lucas_workshop = public]` `→ ask`
   ↳ > **Lucas Belzens:** "If your bank gets there first, I'll send the sisters round myself. Will you let me see how many second orders come back for a third?"
3. **"Even your own daughter won't live in the country you're selling us."** `[flag: lucas_workshop = insult]` `[flag: lucas_breach = true]` `→ ask`
   ↳ Lucas holds out his hand for the wheel. Trembolo gives it back.
   ↳ > **Lucas Belzens:** "She rang me from Arenza because she knew how pleased I'd be."
   ↳ He puts the order away with the wheel.
   ↳ > **Lucas Belzens:** "Vando, would you stay for the President's answer? I'd like you to take it down."

## last-word | Before He Goes

⚙️ Lucas's ask for the ticket has an earlier beat (economy-market and representation reviews, round 2: T11, B18). Only for a president whose course his party can read as its own (the lower-and-simpler reform, the investment rule, or a Capital Party that already thinks well of her); everyone else leaves by the door. He does not offer the ticket: he says where a chair stands if her own party ever closes its door, which is what happens at 8.1 to a market president. Her answer moves `bond.lucas`, which the nomination, the forum and the epilogue read; it moves no vote. The workshop conversation can close the private channel without changing the offer.

`[if: !(flag.tax_reformed == 2 || flag.business_pact || opinion.cp >= 2)]` `→ END`

`[if: !flag.lucas_breach]` Lucas Belzens stops at the door and lets Trembolo go ahead of him.

`[if: flag.lucas_breach]` At the door Lucas asks Trembolo to wait. He makes the offer with his bench leader beside him.

> **Lucas Belzens:** "If your delegates turn you down at the convention, ring me before you decide what to do. I can get you a hearing at our conference. For now I'd like that to stay in this room."

1. **"I have a party, Senator."** `→ END`
   ↳ > **Lucas Belzens:** "So have I. Good afternoon, Madam President."
2. **"I'll remember who said it."** `[flag: bond.lucas += 1]` `[flag: lucas_chair_offered = true]` `→ END`
   ↳ > **Lucas Belzens:** "You know where to reach me."
