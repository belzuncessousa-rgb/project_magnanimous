---
id: term-case-lists
title: "The Case Lists"
kind: briefing
location: capital
token: security
required: true
scheduled: true
background: intelligence-office
portraits: [kesht, salgado, independent_justice]
openingCast: [kesht, salgado]
chapter: 7
turn: 2
---

⚙️ The finale of the cartel arc (cartels dossier `term-case-lists`; moved to 7.2 by the pacing review). The same people as Kesht's windowless room in March (2.1, where the three names were given), the security cabinet of 3.3 and the files reckoning at 6.1: Darian Kesht with two folders, one per organisation, and Renata Salgado with what a court would accept. If Salgado has resigned (`salgado_resigned`, 6.1) the acting Justice minister says her lines; the acting minister never knew the files as Salgado did and says less. Kesht has files and patience and wants to be told which of the two he may finish. Salgado has a conscience and a department and wants nothing done that she cannot sign. Tone: an account being closed, quietly. The chapter's question, what can you stand on: here the answer is whatever four years of the cartel line left standing.
⚙️ Earlier decisions answered for: the line Lara gave Livia in the Blue Room in her first week (`cartel_line` = quiet / pressure / ignore / soften; Kesht was not asked then, he was told), the three names (`informants`: 2 means they were left in place and are still reporting), the truce and the river at 3.3 (`cartel_accommodation` 1 tacit / 2 explicit; `cartel_backed` when the government backed one against the other), the foreign powers' cooperation (`security_coop.federation` / `.zharan`), and the two crises (`cartel_war`: still open, or 'won'; `cartel_dominance`, unless the town was taken back, `dominance_retaken`). Two things move what a judge will accept by the same margin as the informants do (`caseHelp` in src/game/record.ts): the first year's thin files after an understanding was withdrawn (`cartel_cases_late`, 3.3; Salgado says so, and the bar is lower) and the eleven names Kesht gave at Porto Jari (`cartel_order_names`; the bar is higher). What the folders can prove is the cartels' remaining strength (`capacity.cartels`), said in words. The engine resolves each organisation once when the scene ends (src/game/record.ts `resolveCaseLists`): `rt_status` (Red Tree, Ibira) and `bp_status` (the Piranhas, Ibicuí) = dismantled / active / stronger / accommodated. An organisation falls only if its investigation was backed and the cartels are weak enough: both need them weaker than one. Later: the campaign stops in Ibira and Ibicuí (8.2), the count (a dismantled organisation is felt in its state; already built), `record.security`, the last address and the epilogue. Required: a government that ignored everything still sits here and hears both lists read as they are.

## opening

> `[if: flag.political_service && !flag.service_closed && !flag.initiative.judicial]` **Darian Kesht:** "The purchasing checks are a quarter behind. Two of the people who used to do them are in your appointments office. I've marked the gaps."

> `[if: flag.political_service && flag.service_closed]` **Darian Kesht:** "We've got the purchasing team back. They've started on the oldest contracts."

Kesht brings two grey folders like the one he opened for you in March. He sets the river file and the port file at opposite ends of the table.

> **Darian Kesht:** "The Red Tree on the river in Ibira. The Piranhas around the port and in the hills of Ibicuí. I've written what is still open at the front of each file."

> `[if: !flag.salgado_resigned]` **Renata Salgado:** "Darian, who would you have me call as a witness? I can show a judge some of this. For the rest, all I have is your word that somebody told you."

> `[if: flag.salgado_resigned]` **Acting Justice Minister:** "I have the registry and the notes Minister Salgado left for my office. I can confirm which statements Justice has accepted."

`[flag: met.independent_justice = true]` At the end of the table, federal prosecutor Rosa Vilar turns two files face down so you can see the labels on their backs. Both carry the same witness number. `[room: independent_justice]`

> **Rosa Vilar:** "These looked like two accounts until we checked them. It's one person telling the same story twice. I've left both on the list so whoever takes them next knows why I haven't signed."

> `[if: flag.kesht_review_action == 'review']` **Rosa Vilar:** "Justice gave the papers on those three men a registry number. That's how I found the first copy. You can follow the whole referral from the number in the corner."

> `[if: flag.kesht_review_action == 'outstanding']` **Rosa Vilar:** "Your office kept a list of the missing papers on those three men. I've brought it up to date. Two offices sent us copies of the same page."

> `[if: flag.kesht_review_action == 'close']` **Rosa Vilar:** "Your office closed its review of the three names. Justice kept the papers it had received. They're here if you want to see what we had at the time."

⚙️ One line on how the term's line turned out, from the person who carried it.

> `[if: flag.cartel_dominance || (flag.crisis_cartel_dominance && !flag.dominance_retaken)]` **Darian Kesht:** "The reports from Ibira have been quiet. The Red Tree collects the river fees and settles the quarrels. People there know whose office they have to go to first."

> `[if: flag.cartel_war == true]` **Darian Kesht:** "The fighting on the river has slowed. Both organisations lost men. So did we."

> `[if: flag.cartel_war == 'won']` **Darian Kesht:** "The fighting on the river is over and the boats run every day again. Justice still has to decide how much it can bring to court."

> `[if: flag.dominance_retaken && !flag.cartel_dominance]` **Darian Kesht:** "The police are back at their post in Porto Jari. The mayor's stopped thanking the others for keeping the peace. We're still waiting to hear from him ourselves."

> `[if: flag.informants == 2]` **Darian Kesht:** "The three people I told you about in March are still reporting. Both folders draw on what they told us."

> `[if: flag.informants == 1]` **Darian Kesht:** "After the three arrests in the spring, the reports from inside thinned out. There are months with very little in either folder."

> `[if: flag.cartel_line == 'ignore' && !flag.cartel_dominance && !flag.crisis_cartel_dominance && !flag.crisis_cartel_war]` **Darian Kesht:** "Every year for four years your office has asked me to put these cases off. Both groups have grown considerably in that time."

> `[if: flag.cartel_order_names]` **Darian Kesht:** "The eleven names from Porto Jari are in the first folder. Two of them have talked since. A judge would hear them now."

> `[if: flag.cartel_cases_late && !flag.salgado_resigned]` **Renata Salgado:** "The first year's files are still thin. We started collecting statements after the understanding was withdrawn. The record shows how much time we lost."

> `[if: flag.cartel_cases_late && flag.salgado_resigned]` **Acting Justice Minister:** "There's a gap in the first year's register. Minister Salgado marked it when the files came over. The missing statements are still on the list."

> `[if: flag.security_coop.federation || flag.security_coop.zharan]` **Darian Kesht:** "The foreign liaison has been useful."

> `[if: capacity.cartels < 45]` **Darian Kesht:** "They are weaker than I have ever seen them. Money is short and their lieutenants are selling each other."

> `[if: capacity.cartels >= 45 && capacity.cartels < 60]` **Darian Kesht:** "They've lost people and some of their money. We have a better chance of getting one case into court with a full staff than giving both a partial one."

> `[if: capacity.cartels >= 60]` **Darian Kesht:** "They're at least as strong as they were when you took office. If we open both cases now, I wouldn't count on seeing either of them through."

> `[if: flag.cartel_backed == 'piranhas' && !flag.salgado_resigned]` **Renata Salgado:** "Before we decide how to divide up the work, I'd like us to remember why there's so little in the port file. We agreed to leave the Piranhas alone while they went after the Tree."

→ decide

## decide

⚙️ The decision. "Keep both lists open" is the honest minimum and costs nothing: both stay as they are. Backing an investigation costs money for prosecutors and protection; whether it succeeds is not said here (Kesht's read above is the only hint), and the result is heard from people at the campaign stops. The accommodation options exist only when an arrangement exists. No compass mark: this is the cartels' special arc, and the choice closes a line taken on the first night.

> **Darian Kesht:** "Which files should we give Justice the staff to finish?"

1. **"Keep both lists open as they are."** `[flag: case_lists = hold]`
   ↳ > **Darian Kesht:** "Then the next president gets both folders."
2. **"Back both investigations."** `[cost: 10 FC]` `[flag: case_lists = both]` `[cartels opinion -2]`
   ↳ > `[if: !flag.salgado_resigned]` **Renata Salgado:** "I'll assign prosecutors to both files. They can tell me this week what is ready to go before a judge."
   ↳ > `[if: flag.salgado_resigned]` **Acting Justice Minister:** "I'll have the department assign prosecutors to both and report back on the hearings it can request."
3. **"Put everything on the Red Tree."** `[cost: 5 FC]` `[flag: case_lists = tree]` `[cartels opinion -1]`
   ↳ > **Darian Kesht:** "The river, then. The port will notice that nobody is looking at it."
4. **"Put everything on the Piranhas."** `[show if: flag.cartel_backed != 'piranhas']` `[cost: 5 FC]` `[flag: case_lists = piranhas]` `[cartels opinion -1]`
   ↳ > **Darian Kesht:** "I'll put the extra staff on the port file. The river file stays open on its present footing."
5. **"The arrangement on the river holds. Neither folder goes to a court."** `[show if: flag.cartel_accommodation >= 1]` `[flag: case_lists = accommodation]` `[flag: path_corrupt += 1]` `[cartels opinion +1]` `[salgado loyalty -1]`
   ↳ > **Darian Kesht:** "Then I will lock them away. I would like it noted that I asked."
6. **"End the arrangement. From today they are cases like any other."** `[show if: flag.cartel_accommodation >= 1]` `[flag: case_lists = ended]` `[flag: cartel_accommodation = 0]` `[cartels opinion -2]` `[flag: path_hold += 1]`
   ↳ > **Darian Kesht:** "I'll tell the river offices the arrangement is over. The registry can take their reports in the ordinary course."

Kesht puts one folder on top of the other and takes both with him.

→ END
