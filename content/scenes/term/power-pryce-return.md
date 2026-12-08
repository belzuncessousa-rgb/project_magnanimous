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

Ambassador Pryce asked for the appointment three weeks ago and confirmed it twice. He arrives with a leather folder. Celeste Aroun sits beside you with a copy of the trade notice from Moreya.

> `[if: flag.pryce_tone == 1]` **Lionel Pryce:** "Madam President. When we last met you called the Federation an important partner. I repeated it in Moreya, and it has been repeated back to me since, as a question."

> `[if: flag.pryce_tone == 2]` **Lionel Pryce:** "Madam President. When we last met you said Kunasai would choose its partners on its own terms. I passed that on exactly, as I promised."

> `[if: flag.pryce_tone == 3]` **Lionel Pryce:** "Madam President. When we last met you proposed an auction. I told you we were good at those. I have come to bid."

> `[if: !flag.pryce_tone]` **Lionel Pryce:** "Madam President. My office has been in touch with Minister Aroun's staff since last year. I'm glad we have time to speak today."

> `[if: flag.great_project == 1 && flag.contractor == 2]` **Lionel Pryce:** "Halvard Minerals speaks well of your Planning ministry. The people at home who follow Ibira asked me whether there would be business for our buyers as well."

> `[if: flag.zharan_in_ibira || (flag.great_project == 1 && flag.contractor == 3)]` **Lionel Pryce:** "Planning chose a Zharani partner for Tauá. In Moreya that has brought questions about who would be able to buy the ore."

> `[if: flag.zharan_financing]` **Lionel Pryce:** "My office saw that you asked Mr. Sadrah for a memorandum. Our firms would like to know whether they can still tender."

> `[if: flag.fund_tone == 2]` **Lionel Pryce:** "Mr. Royce reported what you told him about setting your own priorities before consulting the Fund. The committee that reviews these preferences has asked how much it should read into that."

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

> **Lionel Pryce:** "When you offer the next Tauá ore contract, give Arennian buyers the right to match the best bid before you sign with anyone else. It's a right of first refusal. You'd still be able to look at bids from every country."

> **Celeste Aroun:** "Another firm could submit the best bid and still lose it at the end. Tell the other buyers about that right before they decide whether to tender."

> `[if: flag.zharan_in_ibira || (flag.great_project == 1 && flag.contractor == 3)]` **Celeste Aroun:** "The Zharani partner will ask what this means for its own plans to buy ore if the mine goes ahead."

1. **"Arennian firms may bid, like anyone."**
   ↳ > **Lionel Pryce:** "Like anyone. I will find a warmer way to say that at home."
2. **"First refusal on the next ore contract. Put it in writing."** `[flag: export_agreement = concession]` `[federation relation +2]` `[zharan relation -1]` `[-1 IDEN]` `[-1 ECON]`
   ↳ > **Lionel Pryce:** "Thank you. I'll take the written right back to Congress. Our buyers can settle a price when the ore contract is offered."
3. **"Ibira's ore is promised to nobody."** `[federation relation -1]` `[nf opinion +1]` `[+1 IDEN]`
   ↳ > **Lionel Pryce:** "If Zharan builds you a terminal, Madam President, how many other buyers do you expect to see at the auction?"

→ asks

## river

⚙️ Security cooperation against the cartels (cartels dossier, the Federation half of the two offers). The Federation offers intelligence, boats and financial investigators in exchange for a joint post on the upper Ibira and extradition. It also knows where the laboratories across the river are, in Tarev. Pryce reads back her line on the cartels. `security_coop.federation` = full / limited; either one also writes `tarev_stance = federation` if no stance exists yet. Read by the war meter of chapter 5 (full cooperation weakens the cartels and raises the risk of open war), the case lists (7.2: foreign evidence), and the dominance scene.

> `[if: flag.cartel_line == 'ignore' || flag.cartel_line == 'soften' || flag.cartel_accommodation]` **Lionel Pryce:** "You've had very little trouble on the river lately. People in Moreya have been asking me how you managed that."

> `[if: flag.informants == 1]` **Lionel Pryce:** "You arrested three officials in your first months. Our people were impressed, and then asked who had been paying them."

> **Lionel Pryce:** "We can offer intelligence, patrol boats and investigators who follow the money. We have evidence concerning the cartels' operations in Tarev. We ask for a joint post on the upper Ibira and an extradition arrangement for cases that go to our courts."

> **Celeste Aroun:** "Under the full offer they'd have a permanent presence at the post. Our intelligence service would have access to theirs, and we'd be agreeing to send people abroad to face trial."

1. **"Send the proposal to Justice and Intelligence. No answer today."**
   ↳ > **Lionel Pryce:** "Of course. The boats will keep."
2. **"Intelligence only. No Arennian post on Kunasaian soil."** `[flag: security_coop.federation = limited]` `[cartels capacity_rv -1]` `[if: !flag.tarev_stance]` `[flag: tarev_stance = federation]`
   ↳ > **Lionel Pryce:** "I'll have our office prepare the terms for exchanging intelligence. We can leave the post and extradition out of those papers."
3. **"Agreed. The joint post, and extradition."** `[flag: security_coop.federation = full]` `[cartels capacity_rv -4]` `[cartels opinion -2]` `[federation relation +1]` `[zharan relation -1]` `[tarev relation -1]` `[nf opinion -1]` `[-1 IDEN]` `[+1 FORCE]` `[if: !flag.tarev_stance]` `[flag: tarev_stance = federation]`
   ↳ > **Lionel Pryce:** "I'll send the agreed terms to our ministries so they can arrange the post and the extradition process."
   ↳ > **Celeste Aroun:** "I'll notify Intelligence and Justice before we release the terms. There will be a response from the people who make their money on the river."
4. **"Kunasai polices its own river."** `[federation relation -1]` `[+1 IDEN]`
   ↳ > **Lionel Pryce:** "I hope it does, Madam President."

→ asks

## tech

⚙️ The technology package (education dossier, the Federation half of the buy-abroad decision): handset licences, a school tablet programme, mining chemistry, tied to opening the phone market and to keeping Zharani equipment out of public networks. Only for a president who did not grow knowledge at home. `tech_partner = federation` is written once; Sadrah's package and Veldmoor's agreement are hidden afterwards. Read by the hub's partner (6.1), Strawberry's terms, the Tapira trial.

> **Lionel Pryce:** "Our firms offer licences for handset designs, a school tablet programme and access to their mining research. They want the phone market opened to Arennian makers and an agreement to keep Zharani equipment out of public networks."

> **Celeste Aroun:** "Our schools and manufacturers could use those terms. The restrictions on what public offices can buy would come into force with the agreement. Deliveries and installation would still have to be scheduled."

1. **"Leave the papers with Minister Kaval."**
   ↳ > **Lionel Pryce:** "With pleasure. She was my next visit."
2. **"We'll sign the package."** `[flag: tech_partner = federation]` `[federation relation +2]` `[zharan relation -1]` `[nation technology +1]` `[household +2 @ all]` `[-1 IDEN]`
   ↳ > **Lionel Pryce:** "I'll send the licences and have our suppliers contact your Education ministry about dates for the tablets."
3. **"Kunasai will learn to build its own."** `[kaval loyalty +1]` `[+1 IDEN]`
   ↳ > **Celeste Aroun:** "Then Helena will need a budget that says so."

→ asks

## fund

⚙️ Information only: what the Federation's voice at the Fund is worth, in money. It is the thing the bargain buys. `fund_conditions` (a drawing on the Fund at 2.3) gets one line.

> **Lionel Pryce:** "The Fund's board looks at Kunasai again in February. The Federation's director does not decide alone, but he is listened to. A longer schedule and a lower charge are possible between friends."

> `[if: flag.fund_conditions]` **Lionel Pryce:** "There's also some room for interpretation in the conditions on last year's loan. I could speak to our director about that."

> **Celeste Aroun:** "His director can vote for a longer schedule. We'd still need the rest of the board to agree. Fontes can tell us what we'd gain if they do."

1. **"Understood."**

→ asks

## position | Kunasai's Position

⚙️ ONE position, taken once. Aroun gives the warning first: what a refusal costs, in money, and that Zharan's envoy is expected next. Bargain is the friend-of-all move and costs a point of standing abroad (1 EPI). Concede keeps the preferences and is read at home. Refuse costs the preferences: the engine applies the cut when the scene ends. Pryce answers for what was granted in the hub.

> **Celeste Aroun:** "Before you answer. If the review goes against us the preferences end. About a quarter of what we sell them enters under those terms. Customs would lose about 4.0 a turn, and the exporters more than that."

> `[if: !done.power-sadrah-port]` **Celeste Aroun:** "And Mr. Sadrah has asked to meet at the port office in Katanaí. His delegation will ask for our position after this meeting."

> `[if: done.power-sadrah-port]` **Celeste Aroun:** "We have already heard Mr. Sadrah on Katanaí. His delegation will ask where we stand once you've answered the ambassador."

> `[if: flag.export_agreement == 'concession' || flag.security_coop.federation == 'full' || flag.tech_partner == 'federation']` **Lionel Pryce:** "You have already given me something to show. I do not forget that."

1. **"A trade. Your Congress renews the preferences and your director votes with us at the Fund. Kunasai keeps its other doors open."** `[cost: 1 EPI]` `[flag: pryce_bargain = true]` `[flag: pryce_position = bargain]` `[federation relation +1]` `[aroun loyalty +1]`
   ↳ > **Lionel Pryce:** "A trade. I can carry that to the committee. I'll also put it to our director before the Fund votes."
2. **"Tell your Congress that Kunasai is a partner of the Federation. It will see it in what we sign."** `[flag: pryce_position = concede]` `[federation relation +2]` `[zharan relation -1]` `[nf opinion -1]` `[-1 IDEN]`
   ↳ > **Lionel Pryce:** "Then the review will be short. Thank you, Madam President."
3. **"Kunasai's trade policy is not on the agenda of your Congress."** `[flag: pryce_refused = true]` `[flag: pryce_position = refuse]` `[federation relation -2]` `[nf opinion +1]` `[+1 IDEN]`
   ↳ > **Lionel Pryce:** "I will report it in those words. The review meets in three weeks."

## close

He shakes your hand at the door, and Aroun's.

> `[if: flag.pryce_refused]` **Celeste Aroun:** "The preferences will go. I'll warn the exporters' federation tonight, and Alexander in the morning."

> `[if: !flag.pryce_refused]` **Celeste Aroun:** "Our exporters can continue using the existing terms. I'll ask for the committee's decision in writing when it reports."

> `[if: !done.power-sadrah-port]` **Celeste Aroun:** "Zharan's envoy is next. His office is waiting for me to confirm the time."

> `[if: done.power-sadrah-port]` **Celeste Aroun:** "I'll brief Zharan's envoy on what we can put on the record. He's already asked for a call when the ambassador leaves."

1. **Go back to your desk**

→ END
