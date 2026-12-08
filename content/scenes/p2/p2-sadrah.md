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

## opening

Nima Sadrah receives you and Celeste Aroun in the port administration building in Katanaí. He is Zharan's special envoy and has been coming to Kunasai for twenty years. He wears a plain dark suit and speaks quietly. When you arrive, he moves a sheaf of paper away from the seats by the window so you can look out over the terminal.

> **Nima Sadrah:** "Thank you, Madam President. I asked to meet here because ports are what my country understands best. Premier Kasrai sends his respect."

A crane lifts a container clear of a truck. Sadrah waits while the port administrator shuts the window.

> `[if: flag.great_project == 1 || flag.great_project == 4 || flag.great_project == 6]` **Nima Sadrah:** "Our bank would consider lending for part of the project you chose. It can lend over twenty years if we agree on the orders it will finance."

> `[if: !(flag.great_project == 1 || flag.great_project == 4 || flag.great_project == 6)]` **Nima Sadrah:** "When your cabinet is ready to bring forward a project, I'd like our bank to have a chance to look at it. I can tell you what kinds of work it usually finances."

→ offer

## offer

1. **Hear the conditions** `[show if: flag.great_project == 1]` `→ offer-mine`
2. **Hear the conditions** `[show if: flag.great_project == 4]` `→ offer-rail`
3. **Hear the conditions** `[show if: flag.great_project == 6]` `→ offer-sanitation`
4. **Hear what Zharan would consider** `[show if: !(flag.great_project == 1 || flag.great_project == 4 || flag.great_project == 6)]` `→ offer-general`

## offer-mine

> **Nima Sadrah:** "For the Tauá mine, we'd want a contract to buy a fixed share of the ore for fifteen years, at a price we agree on. We'd also ask that a Zharani firm build the river port."

> `[if: flag.contractor == 2]` **Nima Sadrah:** "I understand Halvard Minerals will be working with your state company. We'd need to see which contracts cover the port before the bank puts a price on it."

> `[if: flag.contractor == 3]` **Nima Sadrah:** "You already have a Zharani partner for the works. The bank would still need separate terms for the loan and for the ore purchases."

→ questions

## offer-rail

> **Nima Sadrah:** "Our bank could lend for the link between the railway and the freight terminals. Our suppliers would want the equipment orders for that section. We could show Treasury the price for those orders separately."

→ questions

## offer-sanitation

> **Nima Sadrah:** "Our bank could lend for pipes and treatment equipment for the sanitation works. It would ask to see the existing supply contracts before quoting a rate. There may be orders our firms can fill alongside them."

→ questions

## offer-general

> **Nima Sadrah:** "We usually start with a set of orders we can price. That could be fittings for a port or equipment for a treatment plant. Send us the scope once your ministers have one. The bank can tell you then whether it's willing to make an offer."

→ questions

## questions

1. **"What would the Federation say?"** `[once]` `→ questions`
   ↳ > **Celeste Aroun:** "Ambassador Pryce would say it to the newspapers, probably the same day."
   ↳ > **Nima Sadrah:** "The Federation also asks for things. It simply asks for them through the Fund."
2. **"What interest rate?"** `[once]` `→ questions`
   ↳ > **Nima Sadrah:** "The illustration I sent Minister Fontes worked out at about half what the Fund charges you today. A firm rate would depend on the work and the repayment schedule."
3. **"What if we can't repay?"** `[once]` `→ questions`
   ↳ > **Nima Sadrah:** "Then we talk. On a loan that runs for twenty years, I'd expect us to sit down together more than once."
   ↳ > **Celeste Aroun:** "In other countries, 'we talk' has meant a longer concession."
4. **"Here is our answer."** `→ answer`

## answer

1. **"Prepare a memorandum for this project."** `[zharan relation +3]` `[federation relation -2]` `[-1 IDEN]` `[flag: zharan_financing = true]`
   ↳ `[if: flag.great_project == 1 || flag.great_project == 4 || flag.great_project == 6]` > **Nima Sadrah:** "Thank you. I'll send Minister Aroun the orders we'd consider financing and the conditions the bank wants to discuss."
   ↳ `[if: flag.great_project == 1 || flag.great_project == 4 || flag.great_project == 6]` > **Celeste Aroun:** "The project has its existing budget. Once the bank prices the orders and gives us a repayment schedule, Fontes can compare it with the domestic estimate."
   ↳ `[if: !(flag.great_project == 1 || flag.great_project == 4 || flag.great_project == 6)]` > **Nima Sadrah:** "I'll send you a note on the work the bank would consider. We can discuss a loan when you have a project to send us."
   ↳ `[if: flag.great_project == 1 && flag.contractor == 2]` > **Celeste Aroun:** "We'll have to explain this to Halvard Minerals, and to Ambassador Pryce."
2. **"We'll study it. No commitments yet."** `[zharan relation +1]` `[aroun loyalty +1]` `[flag: zharan_financing_studied = true]`
   ↳ > **Nima Sadrah:** "Of course. We are in no hurry."
3. **"Thank you, but Kunasai will finance this itself."** `[zharan relation -1]` `[+1 IDEN]` `[nf opinion +1]` `[fontes loyalty -1]`
   ↳ > **Nima Sadrah:** "I understand. I'll tell the bank to close this discussion."

## close

The port administrator comes back to show you down. Sadrah takes a last look through the window before he collects his papers.

1. **Walk him to his car** `[flag: seen_sadrah = true]`
   ↳ At the foot of the stairs he thanks Aroun for arranging the meeting in Katanaí.

→ END
