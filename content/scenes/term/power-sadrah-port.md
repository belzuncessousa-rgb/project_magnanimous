---
id: power-sadrah-port
title: Zharan's Berth
kind: conditional
location: katanai
token: foreign
when: "done.p2-sadrah"
portraits: [sadrah, aroun]
background: port-office
chapter: 4
turn: 3
required: false
---

⚙️ Zharan asks for the thing it always wanted (great-powers dossier; merged plan 4.3, draft 2 D). Nima Sadrah comes when the Federation has left, as Aroun said he would. He is patient and warm, and the cost of what he offers is hidden in its length. Celeste Aroun says the length aloud. A delegate of the port workers stands by the window: it is his port being discussed. Chapter question: which rules will you change, and for whom? Here the rule is who commands a terminal in Kunasai's main port for thirty years.
⚙️ Earlier decisions answered for, by Sadrah: what Lara told him at 3.1 (`zharan_financing` the memorandum, `zharan_financing_studied`, or the refusal), the partner in the Tauá Hills (`zharan_in_ibira`, `contractor == 3`), and what she told Pryce a season ago (`pryce_position` bargain / concede / refuse; `export_agreement == 'concession'`: the ore's first refusal went south; `security_coop.federation`). He has read all of it.
⚙️ Shape: a hub of asks, each heard once, then ONE answer on the port. The asks: the river (Zharan leans on Tarev: `security_coop.zharan` = full / limited, `tarev_stance = zharan` when no stance exists yet; "limited with both" lives here and only after the Federation was taken at 4.2 with the foreign shielding programme funded), the technology package (hidden for a president who funds research, and once `tech_partner` is set: `tech_partner = zharan`), the debt (information only: the seed of Zharan's refinancing at 5.1). The answer: `zharan_port` = berth / lease / refused. Not played: the engine writes `zharan_port = 'refused'` with `zharan_port_unanswered` and no loss of relation (src/game/chapter-four.ts).
⚙️ Who answers later: Fontes at the second debt decision (5.1: Zharan's refinancing at its best rate after a lease, a middling one after a berth, its worst after a refusal), the financing hub of the second project (5.3: both powers withdraw from a president who used leverage on both, `pryce_bargain` and `zharan_port == 'berth'`), Sadrah again at the creditor's visit (7.1), the delegate at the port table, Arguedas and the neighbours when Zharan leans on Tarev, Solano at the forum. Compass: the thirty-year lease -1 IDEN and -1 ECON; refusing +1 IDEN; Zharan leaning on Tarev -1 IDEN; "Kunasai will speak to Tarev itself" +1 IDEN; the technology package -1 IDEN. The open berth and "limited with both" move nothing: the middle is a position too.

## opening

The same room as last year, above the container terminals. Nima Sadrah stands when you come in. A delegate of the port workers is by the window with his cap in his hand; the port office asked him to attend. Celeste Aroun takes the chair beside yours.

> **Nima Sadrah:** "Madam President. Thank you for coming to Katanaí again. Premier Kasrai remembers that you came the first time."

> `[if: flag.zharan_financing]` **Nima Sadrah:** "You asked the bank to draw up terms last year. The board has kept the correspondence. Today I'd like to discuss the port itself."

> `[if: flag.zharan_financing_studied && !flag.zharan_financing]` **Nima Sadrah:** "Last year you said you would study our offer. We have not hurried you. We do not hurry anyone."

> `[if: flag.pryce_position == 'concede']` **Nima Sadrah:** "I am told Kunasai is a partner of the Federation. Partners of the Federation also need ports."

> `[if: flag.pryce_position == 'refuse']` **Nima Sadrah:** "I am told the Ambassador went home with nothing. Zharan never asks its friends to refuse anyone. It notices when they do."

> `[if: flag.pryce_position == 'bargain']` **Nima Sadrah:** "I am told you made a trade with the Ambassador. We admire a good trade."

> `[if: flag.export_agreement == 'concession']` **Nima Sadrah:** "And the ore of the Tauá Hills has a first buyer in the south. We read that with regret, and without surprise."

> **Nima Sadrah:** "I have one request and some things to offer. The request is a place at this port."

→ asks

## asks | What Zharan Offers

⚙️ Hub. Each offer once, in any order; the exit is the answer on the port. The first answer to every offer commits nothing.

1. **"The river first."** `[once]` `→ river`
2. **"The technology."** `[once]` `[show if: !flag.tech_partner && !flag.initiative.higher_ed && !flag.strawberry_research]` `→ tech`
3. **"The debt."** `[once]` `→ debt`
4. **"And the port. Tell me what you are asking for."** `→ port`

## river

⚙️ The Zharan half of the two security offers (cartels dossier; foreign-regional dossier, the Zharan option of the Tarev question). Tarev's government lives on Zharani credit; the laboratories that supply the Red Tree are on its bank of the river. Zharan can lean on Chairman Morav. Arenza will read it as Zharan arranging the neighbourhood (Arguedas's warning at 3.2). `tarev_stance` is written once by the first host taken; when the Federation's hub already wrote it, the lean on Tarev is still offered as cooperation (`security_coop.zharan`) but the stance stays.

> **Nima Sadrah:** "The laboratories that feed your river are on the Tarev side. Chairman Morav owes my country a great deal. If Zharan asks him to close them, some will close."

> **Celeste Aroun:** "And Tarev will know who asked us to ask. So will Arenza. President Arguedas warned us about exactly this."

> `[if: flag.security_coop.federation]` **Nima Sadrah:** "I know the Federation's people are already on that river. We do not object. We would only like not to be the last to hear what they find."

1. **"Not today. Tarev is a conversation for the Exterior ministry."**
   ↳ > **Nima Sadrah:** "Of course. Minister Aroun knows where to find me."
2. **"Ask Chairman Morav. Kunasai will remember who did."** `[flag: security_coop.zharan = full]` `[cartels capacity_rv -3]` `[zharan relation +1]` `[federation relation -1]` `[arenza relation -1]` `[-1 IDEN]` `[if: !flag.tarev_stance]` `[flag: tarev_stance = zharan]`
   ↳ > **Nima Sadrah:** "It will be done quietly. That is the only way it can be done."
3. **"Limited terms, with you and with the Federation both. Each of you sees what the other is given."** `[show if: flag.security_coop.federation && flag.initiative.foreign_shielding]` `[flag: security_coop.zharan = limited]` `[flag: security_coop.federation = limited]` `[cartels capacity_rv -1]` `[aroun loyalty +1]` `[if: !flag.tarev_stance]` `[flag: tarev_stance = zharan]`
   ↳ > **Celeste Aroun:** "Darian's service can hold both of them at arm's length. It is why you funded it."
   ↳ > **Nima Sadrah:** "An unusual arrangement. We will try it."
4. **"Kunasai will speak to Tarev itself."** `[zharan relation -1]` `[+1 IDEN]`
   ↳ > **Nima Sadrah:** "Then I wish you a patient ambassador."

→ asks

## tech

⚙️ The technology package, Zharan's version (education dossier): cheap handsets and network equipment, school tablets, with the maintenance done from a Zharani depot at the port. Cheaper than the Federation's and tied to the port, not to the market. Only for a president who did not grow knowledge at home and has no partner yet.

> **Nima Sadrah:** "Our makers can equip your schools and your networks for about 6.0. They ask no change in your market. They ask that the maintenance is done from a depot of ours, here at the port."

> **Celeste Aroun:** "A depot is a building with their people in it. It would be the first."

1. **"Send the specification to Minister Kaval."**
   ↳ > **Nima Sadrah:** "With pleasure."
2. **"We'll take the package, and the depot."** `[cost: 6 FC]` `[flag: tech_partner = zharan]` `[zharan relation +2]` `[federation relation -1]` `[nation technology +1]` `[household +2 @ all]` `[-1 IDEN]`
   ↳ > **Nima Sadrah:** "The first shipment can be here before the school year."
3. **"Kunasai will learn to build its own."** `[kaval loyalty +1]` `[+1 IDEN]`
   ↳ > **Nima Sadrah:** "An admirable ambition. We had it once. It took forty years."

→ asks

## debt

⚙️ Information only: the seed of the second debt decision (5.1). Zharan's bank would take over part of what Kunasai owes the Fund at about half the charge. The price of that depends on the answer about the port, and he says so.

> **Nima Sadrah:** "My bank would take over part of what you owe the Fund, at about half the Fund's charge. The Fund's conditions would leave with the Fund."

> **Celeste Aroun:** "And the bank's own conditions would arrive. Alexander will want them in writing before February."

> **Nima Sadrah:** "He will have them. What they say depends a little on today."

1. **"I understand."**

→ asks

## port | A Place at the Port

⚙️ ONE answer. Aroun gives the warning first: what thirty years means and how the Federation reads a lease. The delegate says one sentence for the people who work the cranes. The open berth is the friend-of-all move and costs a point of standing abroad (1 EPI). The lease pays at signature and is the largest concession of the term. Refusing costs Zharan's good will and slows nothing that is not Zharani.

> **Nima Sadrah:** "The eastern terminal is half used. Zharan's lines would lease it for thirty years, rebuild it, and pay 25.0 at signature. Or, if that is too much to ask of a friend, one berth with priority for our ships."

> **Celeste Aroun:** "Thirty years. The apprentices down there could be training their replacements while that lease is still running. At other ports their navy has used a leased terminal to refuel. The Federation will read it that way the same afternoon."

> **Delegate:** "Ask him who hires the crane drivers on a leased terminal, Madam President. Ask him in front of me."

> **Nima Sadrah:** "We bring our supervisors and hire your workers. It is in every contract we sign."

1. **"One berth, on commercial terms, open to every line that pays."** `[cost: 1 EPI]` `[flag: zharan_port = berth]` `[zharan relation +1]` `[aroun loyalty +1]`
   ↳ > **Nima Sadrah:** "I'll tell our ships' agents to book through the port office. They'd hoped for priority. I'll make sure they understand the queue applies to them too."
2. **"Thirty years, the eastern terminal. Put the hiring clause on the first page."** `[gain: 25 FC]` `[flag: zharan_port = lease]` `[zharan relation +3]` `[federation relation -2]` `[unions opinion_rv -1]` `[nf opinion_rv -1]` `[-1 IDEN]` `[-1 ECON]`
   ↳ > **Nima Sadrah:** "On the first page. Premier Kasrai will want to thank you himself."
   ↳ Aroun has the hiring clause brought forward before you sign. The delegate asks for a copy for the hiring hall. He folds it once and takes the stairs down to the quay.
3. **"Katanaí is not for lease, and there is no berth to spare this year."** `[flag: zharan_port = refused]` `[zharan relation -2]` `[nf opinion +1]` `[+1 IDEN]`
   ↳ > **Nima Sadrah:** "This year. I will write it down as this year."

## close

Sadrah walks you to the stairs. Below, a ship is being turned by two tugs.

> **Celeste Aroun:** "He will tell the Ambassador's people what you said before we reach the airport. They will tell us what he said. It is how the two of them keep in touch."

1. **Go down to the car**

→ END
