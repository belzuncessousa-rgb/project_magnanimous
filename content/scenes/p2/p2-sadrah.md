---
id: p2-sadrah
title: The Zharani Envoy
kind: conditional
location: katanai
token: foreign
portraits: [sadrah, aroun]
background: port-office
chapter: 3
turn: 1
scheduled: true
---

⚙️ First foreign contact with Zharan (DECISIONS: Zharan envoy — investment in the chosen project). Zharan is a patient state superpower. Sadrah offers financing with conditions; accepting angers the Federation. Earlier decision answered for: the priority given at 1.3 (the offer is for that project) and the builder chosen this turn. Who answers for the answer (`zharan_financing`, `zharan_financing_studied`): Fontes on the signature page at 3.3 (the foreign concession and the equipment loan exist only with Zharan on the works); Sadrah at the berth (`power-sadrah-port`, planned, 4.3, which needs this meeting to have happened); Edvar Solano, who reads the memorandum back to Lara in Atiaiaba (`party-nf-solano`). Compass: the memorandum -1 IDEN, financing it at home +1 IDEN; "we'll study it" moves nothing.

## opening

The Zharani special envoy, Nima Sadrah, asked to meet you in Katanaí rather than in the capital. The meeting is in the port administration building, in a room overlooking the container terminals. Sadrah is in his fifties, softly spoken, in a plain dark suit. He has visited Kunasai many times over twenty years. Celeste Aroun is with you.

> **Nima Sadrah:** "Thank you, Madam President. I asked to meet here because ports are what my country understands best. Premier Kasrai sends his respect."

> **Nima Sadrah:** "Zharan would like to help finance your great project. Long loans, low interest, payment over twenty years. Our companies can also build, if you wish."

→ offer

## offer

1. **Hear the conditions** `[show if: flag.great_project == 1]` `→ offer-mine`
2. **Hear the conditions** `[show if: flag.great_project == 4]` `→ offer-rail`
3. **Hear the conditions** `[show if: flag.great_project == 6]` `→ offer-sanitation`
4. **Hear what Zharan would consider** `[show if: !(flag.great_project == 1 || flag.great_project == 4 || flag.great_project == 6)]` `→ offer-general`

## offer-mine

> **Nima Sadrah:** "For the Tauá mine, we would ask for a contract to buy a fixed share of the ore for fifteen years, at a fair price. And for our company to build the river port that serves it."

→ questions

## offer-rail

> **Nima Sadrah:** "Our bank could finance the connection to the freight terminals. Our suppliers would want the equipment orders for that connection."

→ questions

## offer-sanitation

> **Nima Sadrah:** "Our bank could lend for pipes and treatment equipment. It would want to see the contracts for supplying them before it quotes a rate."

→ questions

## offer-general

> **Nima Sadrah:** "Give us the scope your ministers are considering. Our bank can say which orders it would be willing to finance."

→ questions

## questions

1. **"What would the Federation say?"** `[once]` `→ questions`
   ↳ > **Celeste Aroun:** "Ambassador Pryce would say it to the newspapers, probably the same day."
   ↳ > **Nima Sadrah:** "The Federation also asks for things. It simply asks for them through the Fund."
2. **"What interest rate?"** `[once]` `→ questions`
   ↳ > **Nima Sadrah:** "About half of what the Fund charges you today. Fontes has the figures. I sent them to him last week."
3. **"What if we can't repay?"** `[once]` `→ questions`
   ↳ > **Nima Sadrah:** "Then we talk. We are patient. Our agreements are long."
   ↳ > **Celeste Aroun:** "In other countries, 'we talk' has meant a longer concession."
4. **"Here is our answer."** `→ answer`

## answer

1. **"Prepare a memorandum for this project."** `[zharan relation +3]` `[federation relation -2]` `[-1 IDEN]` `[flag: zharan_financing = true]`
   ↳ > **Nima Sadrah:** "Thank you. The memorandum will be with Minister Aroun this week."
   ↳ > **Celeste Aroun:** "Fontes can compare their offer with the domestic estimate once he has the repayment schedule. The project still has its existing budget."
   ↳ `[if: flag.contractor == 2]` > **Celeste Aroun:** "We'll have to explain this to Halvard Minerals, and to Ambassador Pryce."
2. **"We'll study it. No commitments yet."** `[zharan relation +1]` `[aroun loyalty +1]` `[flag: zharan_financing_studied = true]`
   ↳ > **Nima Sadrah:** "Of course. We are in no hurry."
3. **"Thank you, but Kunasai will finance this itself."** `[zharan relation -1]` `[+1 IDEN]` `[nf opinion +1]` `[fontes loyalty -1]`
   ↳ > **Nima Sadrah:** "I understand. I'll tell the bank to close this discussion."

## close

1. **Walk him to his car** `[flag: seen_sadrah = true]`

→ END
