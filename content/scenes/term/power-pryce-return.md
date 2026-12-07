---
id: power-pryce-return
title: The Federation Collects
kind: conditional
location: capital
token: foreign
portraits: [pryce, aroun]
background: president-office
chapter: 4
turn: 2
required: false
---

⚙️ The Federation comes back to collect (great-powers dossier; merged plan 4.2, draft 2 D). A window scene: offered at 4.2 and still at 4.3. Lionel Pryce wants something he can show his Congress before its yearly review of trade preferences; he is courteous and says the threat as a favour. Celeste Aroun wants Kunasai to leave the room with every door still open, and says what each answer costs. Chapter question: which rules will you change, and for whom? Here the rules are another country's, and the question is how much of Kunasai's policy is written to pass them.
⚙️ Earlier decisions answered for, by Pryce himself: the tone she took with him at 3.1 (`pryce_tone` 1 partner / 2 on our own terms / 3 an auction; unset when she did not receive him), the builder and partner of the works (`contractor == 2` Halvard, `contractor == 3` or `zharan_in_ibira` the Zharani partner), the memorandum with Sadrah (`zharan_financing`), the answer to the Fund's mission (`fund_tone`), the line on the cartels (`cartel_line`, `informants`).
⚙️ Shape: a hub of asks, each heard once, then ONE position. The asks: the ore (only when the Tauá mine is a project: `project.1`), the river (security cooperation and Tarev), the technology package (hidden for a president who funds research, and once `tech_partner` is set), the Fund's board (information only: it is what the bargain buys). Flags: `export_agreement = concession` (the ore's first refusal; the offtake itself is signed in `term-export-order`), `security_coop.federation` = full / limited, `tarev_stance = federation` (written once by the first host taken; Sadrah's hub and the Ibira visit hide their Tarev option afterwards), `tech_partner = federation`. The position: `pryce_position` = bargain / concede / refuse, with `pryce_bargain` and `pryce_refused`. The single trade-preference cut (the Federation's trade falls by a quarter, about 4.0 a turn of customs receipts) is applied once by the engine (src/game/chapter-four.ts): on a refusal, or when the window closes unplayed after a hostile tone (`pryce_tone == 2` or `fund_tone == 2`). Aroun names it before the choice, so the warning is spoken.
⚙️ Who answers later: Fontes and the Fund's board at the second debt decision (5.1: the bargain buys a better rate, the ore concession opens the Federation's own loan), Sadrah at the berth (4.3: he has read what was said here), the financing hub of the second project (5.3: a president who used leverage on both powers), Salgado when the dominance crisis brings the Federation's demand, Solano at the forum. Compass: the ore's first refusal -1 IDEN and -1 ECON; a joint post and extradition -1 IDEN and +1 FORCE; "Kunasai polices its own river" +1 IDEN; the technology package -1 IDEN; conceding -1 IDEN; refusing +1 IDEN. The bargain, the limited cooperation and "bid like anyone" move nothing: the middle is a position too.

## opening

Ambassador Pryce asked for the appointment three weeks ago and confirmed it twice. He arrives without a gift this time. Celeste Aroun sits beside you with a single sheet of paper.

> `[if: flag.pryce_tone == 1]` **Lionel Pryce:** "Madam President. When we last met you called the Federation an important partner. I repeated it in Moreya, and it has been repeated back to me since, as a question."

> `[if: flag.pryce_tone == 2]` **Lionel Pryce:** "Madam President. When we last met you said Kunasai would choose its partners on its own terms. I passed that on exactly, as I promised."

> `[if: flag.pryce_tone == 3]` **Lionel Pryce:** "Madam President. When we last met you proposed an auction. I told you we were good at those. I have come to bid."

> `[if: !flag.pryce_tone]` **Lionel Pryce:** "Madam President. Last year your Exterior ministry received me very correctly. I am glad to be received by you."

> `[if: flag.great_project == 1 && flag.contractor == 2]` **Lionel Pryce:** "Halvard Minerals speaks well of your Planning ministry. That is noticed at home."

> `[if: flag.zharan_in_ibira || (flag.great_project == 1 && flag.contractor == 3)]` **Lionel Pryce:** "There is a Zharani partner in the Tauá Hills. That is noticed at home as well."

> `[if: flag.zharan_financing]` **Lionel Pryce:** "My office saw that you asked Mr. Sadrah for a memorandum. Our firms would like to know whether they can still tender."

> **Lionel Pryce:** "Our Congress reviews trade preferences for the region every year. This year Kunasai is on the list for a closer look. I would like to go back with something to show."

→ asks

## asks | The List

⚙️ Hub. Each ask once, in any order; the exit is the position. Pryce presents each ask as help. The first answer in every ask commits nothing.

1. **"Start with the ore."** `[once]` `[show if: flag.project.1]` `→ ore`
2. **"The river."** `[once]` `→ river`
3. **"The technology package."** `[once]` `[show if: !flag.tech_partner && !flag.initiative.higher_ed && !flag.strawberry_research]` `→ tech`
4. **"The Fund's board."** `[once]` `→ fund`
5. **"I've heard the list. Here is Kunasai's position."** `→ position`

## ore

⚙️ The ore's first refusal: Arennian buyers may match any offer for the next Ibira ore contract before it is signed elsewhere. It is the Federation's old wish (3.1). Granting it writes `export_agreement = concession`: the offtake of 5.1 then only confirms departures, on concession terms (faster output, a cost in living conditions while the terms hold). Aroun says what Zharan will read into it.

> **Lionel Pryce:** "The Tauá Hills. We ask for one thing: when the next ore contract is offered, Arennian buyers may match the best price before it is signed with anyone else. A first refusal. Nothing is taken from you."

> **Celeste Aroun:** "It is taken from whoever would have bid second. Zharan will read it as a door closed."

> `[if: flag.zharan_in_ibira || (flag.great_project == 1 && flag.contractor == 3)]` **Celeste Aroun:** "Planning chose a Zharani partner for the mine. They would be mining ore for an Arennian buyer."

1. **"Arennian firms may bid, like anyone."**
   ↳ > **Lionel Pryce:** "Like anyone. I will find a warmer way to say that at home."
2. **"First refusal on the next ore contract. Put it in writing."** `[flag: export_agreement = concession]` `[federation relation +2]` `[zharan relation -1]` `[-1 IDEN]` `[-1 ECON]`
   ↳ > **Lionel Pryce:** "Thank you. That is the sentence my Congress wanted to read."
3. **"Ibira's ore is promised to nobody."** `[federation relation -1]` `[nf opinion +1]` `[+1 IDEN]`
   ↳ > **Lionel Pryce:** "Then it is promised to whoever arrives first with a port. I think we both know who that is."

→ asks

## river

⚙️ Security cooperation against the cartels (cartels dossier, the Federation half of the two offers). The Federation offers intelligence, boats and financial investigators in exchange for a joint post on the upper Ibira and extradition. It also knows where the laboratories across the river are, in Tarev. Pryce reads back her line on the cartels. `security_coop.federation` = full / limited; either one also writes `tarev_stance = federation` if no stance exists yet. Read by the war meter of chapter 5 (full cooperation weakens the cartels and raises the risk of open war), the case lists (7.2: foreign evidence), and the dominance scene.

> `[if: flag.cartel_line == 'ignore' || flag.cartel_line == 'soften' || flag.cartel_accommodation]` **Lionel Pryce:** "The river has been quiet under your government. In Moreya quiet is not the word they use for it."

> `[if: flag.informants == 1]` **Lionel Pryce:** "You arrested three officials in your first months. Our people were impressed, and then asked who had been paying them."

> **Lionel Pryce:** "We can help. Intelligence, patrol boats, people who follow money. We know where the laboratories are, on the Tarev side. In return: a joint post on the upper Ibira, and the men you arrest can be tried in our courts."

> **Celeste Aroun:** "A post with their flag beside ours, and our prisoners on their aircraft. Darian's service would learn a great deal. So would theirs."

1. **"Send the proposal to Justice and Intelligence. No answer today."**
   ↳ > **Lionel Pryce:** "Of course. The boats will keep."
2. **"Intelligence only. No Arennian post on Kunasaian soil."** `[flag: security_coop.federation = limited]` `[cartels capacity_rv -1]` `[if: !flag.tarev_stance]` `[flag: tarev_stance = federation]`
   ↳ > **Lionel Pryce:** "Less than we offered. More than you had this morning."
3. **"Agreed. The joint post, and extradition."** `[flag: security_coop.federation = full]` `[cartels capacity_rv -4]` `[cartels opinion -2]` `[federation relation +1]` `[zharan relation -1]` `[tarev relation -1]` `[nf opinion -1]` `[-1 IDEN]` `[+1 FORCE]` `[if: !flag.tarev_stance]` `[flag: tarev_stance = federation]`
   ↳ > **Lionel Pryce:** "Our people can be on the river by the new year."
   ↳ > **Celeste Aroun:** "The Red Tree will know within the week. Tell Kesht before they do."
4. **"Kunasai polices its own river."** `[federation relation -1]` `[+1 IDEN]`
   ↳ > **Lionel Pryce:** "I hope it does, Madam President."

→ asks

## tech

⚙️ The technology package (education dossier, the Federation half of the buy-abroad decision): handset licences, a school tablet programme, mining chemistry, tied to opening the phone market and to keeping Zharani equipment out of public networks. Only for a president who did not grow knowledge at home. `tech_partner = federation` is written once; Sadrah's package and Veldmoor's agreement are hidden afterwards. Read by the hub's partner (6.1), Strawberry's terms, the Tapira trial.

> **Lionel Pryce:** "Arennian firms would license handset designs to your factories, equip your schools with tablets, and bring the chemistry your mine will need. Two conditions: the phone market opens to our makers, and public networks buy no Zharani equipment."

> **Celeste Aroun:** "Helena has no laboratory that could do any of it this decade. That is why it is being offered."

1. **"Leave the papers with Minister Kaval."**
   ↳ > **Lionel Pryce:** "With pleasure. She was my next visit."
2. **"We'll sign the package."** `[flag: tech_partner = federation]` `[federation relation +2]` `[zharan relation -1]` `[nation technology +1]` `[household +2 @ all]` `[-1 IDEN]`
   ↳ > **Lionel Pryce:** "Then your children will learn on our screens. I mean that kindly."
3. **"Kunasai will learn to build its own."** `[kaval loyalty +1]` `[+1 IDEN]`
   ↳ > **Celeste Aroun:** "Then Helena will need a budget that says so."

→ asks

## fund

⚙️ Information only: what the Federation's voice at the Fund is worth, in money. It is the thing the bargain buys. `fund_conditions` (a drawing on the Fund at 2.3) gets one line.

> **Lionel Pryce:** "The Fund's board looks at Kunasai again in February. The Federation's director does not decide alone, but he is listened to. A longer schedule and a lower charge are possible between friends."

> `[if: flag.fund_conditions]` **Lionel Pryce:** "And the conditions attached to last year's drawing can be read strictly or generously. That too is a matter of who is reading."

> **Celeste Aroun:** "He means it. It is the one thing on his list that is ours to gain."

1. **"Understood."**

→ asks

## position | Kunasai's Position

⚙️ ONE position, taken once. Aroun gives the warning first: what a refusal costs, in money, and that Zharan's envoy is expected next. Bargain is the friend-of-all move and costs a point of standing abroad (1 EPI). Concede keeps the preferences and is read at home. Refuse costs the preferences: the engine applies the cut when the scene ends. Pryce answers for what was granted in the hub.

> **Celeste Aroun:** "Before you answer. If the review goes against us the preferences end. About a quarter of what we sell them enters under those terms. Customs would lose about 4.0 a turn, and the exporters more than that."

> **Celeste Aroun:** "And Mr. Sadrah has asked for the port office in Katanaí in December. Whatever is said here, he will have read it."

> `[if: flag.export_agreement == 'concession' || flag.security_coop.federation == 'full' || flag.tech_partner == 'federation']` **Lionel Pryce:** "You have already given me something to show. I do not forget that."

1. **"A trade. Your Congress renews the preferences and your director votes with us at the Fund. Kunasai keeps its other doors open."** `[cost: 1 EPI]` `[flag: pryce_bargain = true]` `[flag: pryce_position = bargain]` `[federation relation +1]` `[aroun loyalty +1]`
   ↳ > **Lionel Pryce:** "A trade. I can carry that. It will not be called a friendship at home, but it will pass the review."
2. **"Tell your Congress that Kunasai is a partner of the Federation. It will see it in what we sign."** `[flag: pryce_position = concede]` `[federation relation +2]` `[zharan relation -1]` `[nf opinion -1]` `[-1 IDEN]`
   ↳ > **Lionel Pryce:** "Then the review will be short. Thank you, Madam President."
3. **"Kunasai's trade policy is not on the agenda of your Congress."** `[flag: pryce_refused = true]` `[flag: pryce_position = refuse]` `[federation relation -2]` `[nf opinion +1]` `[+1 IDEN]`
   ↳ > **Lionel Pryce:** "I will report it in those words. The review meets in three weeks."

## close

He shakes your hand at the door, and Aroun's.

> `[if: flag.pryce_refused]` **Celeste Aroun:** "The preferences will go. I'll warn the exporters' federation tonight, and Alexander in the morning."

> `[if: !flag.pryce_refused]` **Celeste Aroun:** "The preferences hold for another year. He will be back before the next review."

> **Celeste Aroun:** "Zharan's envoy is next. He never asks for an appointment three weeks ahead. He waits to be told the Federation has left."

1. **Go back to your desk**

→ END
