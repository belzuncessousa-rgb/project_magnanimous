---
id: term-barracks-warning
title: Cazal's Request
kind: briefing
location: capital
token: security
required: true
order: -15
when: "((chapter == 7 && turn <= 2) || (chapter == 6 && turn >= 3)) && crisis.civilian_authority >= 4.5 && !flag.barracks_warned && !flag.authority_survived"
portraits: [voss, cazal]
openingCast: [voss]
background: president-office
---

⚙️ The spoken warning before the coup (armed-forces dossier N2; merged plan 6.2). The one barracks meter stands at its warning step. If the Defense minister's last sitting (`term-mandate-defense-late`, 6.2) was played while it stood there, the warning was given in that room and this scene never appears; otherwise it comes on its own from 6.3. Either host writes `barracks_warned`, and the coup cannot come before the turn after. Place: the Defense ministry, a corridor, then an office. The Defense minister (or the acting minister, if Voss has gone) says it plainly; then General Cazal, the man who commands, asks for three things in person. Tone: courteous and cold; nobody threatens anyone in words. Art: placeholder background.
⚙️ What they want. Voss is not a putschist and is telling her because nobody else will. Cazal wants the Defense budget restored, a written guarantee on the files, and his own term extended; he does not want to govern.
⚙️ Earlier decisions answered for: the Guard at 1.2 (`jaguars_defunded`), the Defense total (`budget.defense`), the files (`files_outcome`, `archive_military_registers_open`), the officers assured or not at 4.1 (`command_assured`).
⚙️ Decision: `barracks_answer` = conceded / delegated / refused (or left as it was by the first option), and `cazal_retired`. Who answers for it: the colonels at the next turn end (the meter reads the answer), `term-civilian-authority` if it comes (a retired Cazal cannot sign), Rosa Delmar when a guarantee on the files was given (`files_guarantee`, read at 7.2). Compass: conceding +1 FORCE; retiring Cazal -1 FORCE and +1 STRUCT. The first option commits to nothing.

## opening

Voss waits for the last of the clerks to pass before he opens the door to his office at the Defense ministry.

> **Aldric Voss:** "I am telling you this because nobody else will. There are colonels who think a council could run the ministries until an election. They have stopped saying it quietly."

> `[if: flag.jaguars_defunded && !flag.jaguars_restored]` **Aldric Voss:** "They still talk about the day you disbanded the Guard. That's where they say it started."

> `[if: flag.budget.defense == 'cut']` **Aldric Voss:** "The cut is on their list. They bring the current budget to every meeting now."

> `[if: flag.archive_military_registers_open || flag.files_outcome == 'opened']` **Aldric Voss:** "They ask who will be named next in the registers. Some of the entries are about men they served under."

> `[if: flag.command_assured]` **Aldric Voss:** "Some of the chiefs have repeated what you told them about their commissions. They've asked whether you stand by it now."

> **Aldric Voss:** "General Cazal is in my office. He asked to see you himself."

→ cazal

## cazal | The General

General Ernesto Cazal stands when you come in. He is in service dress, without decorations. `[room: cazal]`

> **Ernesto Cazal:** "Madam President, I can't answer for what my officers say over dinner. As commander of the army, though, I'd be prepared to give you certain assurances. I'd need three things from you first."

> **Ernesto Cazal:** "Restore the Defense budget and give me a written guarantee that no officer will be named or tried over the old files. I'd also need to stay on as Chief of Staff until after the election. Otherwise I may have to leave it to my successor to keep my word."

1. **"I've heard you, General. Leave it with me."** `[flag: barracks_warned = true]` `→ end`
   ↳ > **Ernesto Cazal:** "Then I will wait. I cannot promise that everyone will."
2. **"You will have all three."** `[cost: 6 FC]` `[flag: barracks_warned = true]` `[flag: barracks_answer = conceded]` `[flag: files_guarantee = true]` `[+1 FORCE]` `[armed_forces opinion_rv +2]` `[cv opinion_rv -1]` `[media opinion_rv -1]` `[flag: voice += 1]` `→ end`
   ↳ > **Ernesto Cazal:** "Thank you. The transfer to the ministry this month will be understood. The rest in writing, please."
   ↳ *The minister leaves the budget transfer on top. A clerk brings a second sheet for the written guarantee.*
3. **"General, you retire at the end of the month. I'll name your successor."** `[show if: opinion.opp >= 0 || opinion.pm >= 2 || approval >= 45]` `[flag: barracks_warned = true]` `[flag: cazal_retired = true]` `[-1 FORCE]` `[+1 STRUCT]` `[voss loyalty -2]` `[cazal loyalty -5]` `→ end`
   ↳ > **Ernesto Cazal:** "You have the authority to sign that. My office will wait for your notice."
4. **"Minister, this is yours to settle. I expect it settled."** `[show if: !flag.voss_resigned]` `[flag: barracks_warned = true]` `[flag: barracks_answer = delegated]` `→ end`
   ↳ > **Aldric Voss:** "I'll speak to them myself. I think a few of them will still listen to me."
5. **"No. None of the three."** `[flag: barracks_warned = true]` `[flag: barracks_answer = refused]` `[flag: path_hold += 1]` `→ end`
   ↳ > **Ernesto Cazal:** "Then I have nothing to take back to them."

## end

The minister walks you to the stairs. Neither of you speaks until the sentry is out of hearing.

⚙️ "Leave it with me" is not an answer, and the minister says so (armed-forces dossier, review round 2). When nothing was answered (`barracks_answer` unset and Cazal still in command) the meter stays where it stood and the coup can come at the next turn end. The same line is in the hosted warning (`term-mandate-defense-late` › `after-cazal`); the numbers are unchanged.

> `[if: !flag.barracks_answer && !flag.cazal_retired]` **Aldric Voss:** "What do I tell them tomorrow, Madam President? If I go back and say you listened and left it there, some of those colonels will take that as encouragement."

> **Aldric Voss:** "If they call my office tomorrow, I'll tell them exactly what you told the general."

→ END
