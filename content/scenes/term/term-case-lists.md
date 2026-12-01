---
id: term-case-lists
title: "The Case Lists"
kind: briefing
location: capital
token: security
required: true
scheduled: true
background: intelligence-office
portraits: [kesht, salgado]
chapter: 7
turn: 2
---

⚙️ The finale of the cartel arc (cartels dossier `term-case-lists`; moved to 7.2 by the pacing review). The same room and the same people as the first night's Blue Room, the security cabinet of 3.3 and the files reckoning at 6.1: Darian Kesht with two folders, one per organisation, and Renata Salgado with what a court would accept. If Salgado has resigned (`salgado_resigned`, 6.1) the acting Justice minister says her lines; the acting minister never knew the files as Salgado did and says less. Kesht has files and patience and wants to be told which of the two he may finish. Salgado has a conscience and a department and wants nothing done that she cannot sign. Tone: an account being closed, quietly. The chapter's question, what can you stand on: here the answer is whatever four years of the cartel line left standing.
⚙️ Earlier decisions answered for: the line of the first night (`cartel_line` = quiet / pressure / ignore / soften), the three names (`informants`: 2 means they were left in place and are still reporting), the truce and the river at 3.3 (`cartel_accommodation` 1 tacit / 2 explicit; `cartel_backed` when the government backed one against the other), the foreign powers' cooperation (`security_coop.federation` / `.zharan`), and the two crises (`cartel_war`, `cartel_dominance`). What the folders can prove is the cartels' remaining strength (`capacity.cartels`), said in words. The engine resolves each organisation once when the scene ends (src/game/record.ts `resolveCaseLists`): `rt_status` (Red Tree, Ibira) and `bp_status` (the Piranhas, Ibicuí) = dismantled / active / stronger / accommodated. An organisation falls only if its investigation was backed and the cartels are weak enough: both need them weaker than one. Later: the campaign stops in Ibira and Ibicuí (8.2), the count (a dismantled organisation is felt in its state; already built), `record.security`, the last address and the epilogue. Required: a government that ignored everything still sits here and hears both lists read as they are.

## opening

Kesht has two folders on the table and does not open either. They are the same grey as the three he brought on the first night.

> **Darian Kesht:** "The Red Tree, on the river in Ibira. The Piranhas, in the port and the hills of Ibicuí. This is where each one stands, and what I can still do about it before your term ends."

> `[if: !flag.salgado_resigned]` **Renata Salgado:** "And what a judge will accept. I will say when the two are different."

> `[if: flag.salgado_resigned]` **Acting Justice Minister:** "The ministry will say what a court can accept, Madam President. Minister Salgado's notes on these files end in the spring."

⚙️ One line on how the term's line turned out, from the person who carried it.

> `[if: flag.cartel_dominance || flag.crisis_cartel_dominance]` **Darian Kesht:** "On paper nothing happened in Ibira this year. No bodies, no burned posts. The Red Tree collects the river fees and settles the quarrels. It is order. It is not ours."

> `[if: (flag.cartel_war == true || flag.crisis_cartel_war) && !flag.cartel_dominance && !flag.crisis_cartel_dominance]` **Darian Kesht:** "The river was a war and is now a long funeral. Both organisations lost men. So did we."

> `[if: flag.informants == 2]` **Darian Kesht:** "The three names from the first night are still where we left them, and still talking. Half of what is in these folders came from them."

> `[if: flag.informants == 1]` **Darian Kesht:** "We arrested the three names in the first month. It looked well. Since then I have been reading these people through a keyhole."

> `[if: flag.cartel_line == 'ignore' && !flag.cartel_dominance && !flag.crisis_cartel_dominance && !flag.crisis_cartel_war]` **Darian Kesht:** "You told me on the first night to leave them alone. I did. They have grown the way anything grows that is left alone."

> `[if: flag.security_coop.federation || flag.security_coop.zharan]` **Darian Kesht:** "The foreign liaison has been useful. I say it without pleasure."

> `[if: capacity.cartels < 45]` **Darian Kesht:** "They are weaker than I have ever seen them. Money is short and their lieutenants are selling each other."

> `[if: capacity.cartels >= 45 && capacity.cartels < 60]` **Darian Kesht:** "They are hurt, not finished. I could break one of them with everything I have. Not both."

> `[if: capacity.cartels >= 60]` **Darian Kesht:** "They are as strong as when you took office, or stronger. I can open cases. I cannot promise you they end."

> `[if: flag.cartel_backed == 'piranhas' && !flag.salgado_resigned]` **Renata Salgado:** "And one of these folders is thin because we chose to leave it thin. The Piranhas were useful against the Tree. I have not forgotten who decided that."

→ decide

## decide

⚙️ The decision. "Keep both lists open" is the honest minimum and costs nothing: both stay as they are. Backing an investigation costs money for prosecutors and protection; whether it succeeds is not said here (Kesht's read above is the only hint), and the result is heard from people at the campaign stops. The accommodation options exist only when an arrangement exists. No compass mark: this is the cartels' special arc, and the choice closes a line taken on the first night.

> **Darian Kesht:** "So. Tell me which of these I am allowed to finish."

1. **"Keep both lists open as they are."** `[flag: case_lists = hold]`
   ↳ > **Darian Kesht:** "Then the next president gets two folders. They will be thicker."
2. **"Back both investigations."** `[cost: 10 FC]` `[flag: case_lists = both]` `[cartels opinion -2]`
   ↳ > `[if: !flag.salgado_resigned]` **Renata Salgado:** "Then I need prosecutors who are not afraid to live in Ibira. I know four."
   ↳ > `[if: flag.salgado_resigned]` **Acting Justice Minister:** "The ministry will assign whom it can."
3. **"Put everything on the Red Tree."** `[cost: 5 FC]` `[flag: case_lists = tree]` `[cartels opinion -1]`
   ↳ > **Darian Kesht:** "The river, then. The port will notice that nobody is looking at it."
4. **"Put everything on the Piranhas."** `[show if: flag.cartel_backed != 'piranhas']` `[cost: 5 FC]` `[flag: case_lists = piranhas]` `[cartels opinion -1]`
   ↳ > **Darian Kesht:** "The port, then. I will tell Ibira's commander he waits another year."
5. **"The arrangement on the river holds. Neither folder goes to a court."** `[show if: flag.cartel_accommodation >= 1]` `[flag: case_lists = accommodation]` `[flag: path_corrupt += 1]` `[cartels opinion +1]` `[salgado loyalty -1]`
   ↳ > **Darian Kesht:** "Then I will lock them away. I would like it noted that I asked."
6. **"End the arrangement. From today they are cases like any other."** `[show if: flag.cartel_accommodation >= 1]` `[flag: case_lists = ended]` `[flag: cartel_accommodation = 0]` `[cartels opinion -2]` `[flag: path_hold += 1]`
   ↳ > **Darian Kesht:** "They will take it as a declaration. I will warn the posts tonight."

Kesht puts one folder on top of the other and takes both with him.

→ END
