---
id: term-files-reckoning
title: The Sergeant's Ledger
kind: briefing
location: capital
token: security
required: true
scheduled: true
chief_of_staff: true
portraits: [salgado, voss, kesht, livia]
background: president-office
chapter: 6
turn: 1
---

⚙️ The files come due (armed-forces dossier N1; merged plan 6.1, draft 2 section D). Same room and same people as the security cabinet of 3.3 (`p2-files`): Salgado, Voss, Kesht, with Livia at the door. It plays once on every route. Two openings. The leak (registers still closed): the Katanaí Voice prints pages of a retired sergeant's duty ledger from Sugar Bay, with names, dates and a unit; one name is Rosa Delmar's brother. The backlash (registers opened at 5.2): the reading room is open, a named colonel has given an interview and General Cazal has spoken at a graduation; Voss resigned with the release, so the acting minister sits in his chair. Tone: papers on a table, everybody choosing words; the first meeting where nobody is sure what the others will do. Art: placeholder background for the small cabinet room.
⚙️ What each person wants. Salgado wants the law applied and will not sign a silence. Voss wants the officer corps left out of the newspapers and knows the ledger is real. Kesht has had the ledger for years and offers the tidy version. Livia counts what each answer costs in the Senate. Rosa Delmar wants one name read aloud.
⚙️ Earlier decisions answered for here: how Rosa was received at 1.2 (`files_petition`: in person, through Salgado, or asked to be patient), Lara's word to Voss at 1.2 (`files_promise_voss`), what the cabinet decided at 3.3 (`files_study`, `files_statement`, `files_shelved`, or no position if that sitting never took one), the registry order of 5.2 (`archive_military_registers_open`).
⚙️ Decision: `files_outcome` = opened / compact / curated / sealed / waiting. Who answers for it later: General Cazal, in the barracks warning of 6.2 or 6.3 (the one barracks meter reads the outcome); Rosa at 7.2 (`term-families-close`); the election in Mognagna and the epilogue. `curated` exists only here, and only for a president who kept Kesht's informants in place and his loyalty: it is the corruption road used as a tool (`curated_release` is the hook the case of 7.3 can find). Compass: opening the registers -1 FORCE; sealing and hunting the leak +1 FORCE; the others move nothing. The first option is the non-committal one.
⚙️ When Salgado's department has opened a file touching the presidency (corruption dossier, `institution-salgado-own-file`), she stays behind after the others leave. That beat keeps its own gate, is hers alone, and is the only place in the term where she can resign over it (`salgado_resigned`). The acting minister never inherits it.

## opening

The small cabinet room again. The same four chairs as two years ago, when the families' petition was on this table.

`[if: !flag.archive_military_registers_open]` This time it is a newspaper. The Katanaí Voice has printed six pages of a duty ledger kept by a sergeant at the Sugar Bay barracks during the military government. Names, dates, and the unit that signed for each prisoner.

> `[if: !flag.archive_military_registers_open]` **Renata Salgado:** "Forty-one names. One of them is Elio Delmar. He is Rosa Delmar's brother."

> `[if: !flag.archive_military_registers_open]` **Aldric Voss:** "The officers' clubs are calling it a plot. The Clarion calls it a forgery. I have seen ledgers like it. It is probably real, and I will not say that outside this room."

`[if: flag.archive_military_registers_open]` The reading room has been open for a month. The registers you ordered released are on its tables, and the families have been coming every day.

> `[if: flag.archive_military_registers_open]` **Renata Salgado:** "A colonel named in the second register gave an interview on Sunday. General Cazal spoke at the academy graduation on Tuesday. He said honour is not for sale."

> `[if: flag.archive_military_registers_open]` **Aldric Voss:** "The service chiefs do not come to this ministry any more. Under General Voss they came every week."

> `[if: flag.files_promise_voss && !flag.voss_resigned]` **Aldric Voss:** "You gave me your word for the first year. When the chiefs asked about the second, I had to tell them exactly where your promise ended."

> `[if: flag.files_petition == 1]` **Renata Salgado:** "You received Rosa Delmar yourself, in the anteroom. She has not forgotten that. She called my office this morning and asked for you by name."

> `[if: flag.files_petition == 3]` **Renata Salgado:** "Two years ago we asked the families to be patient. Rosa Delmar says they have been."

> `[if: flag.files_study]` **Renata Salgado:** "The legal study we commissioned is finished. It says the cleared registers can be opened without touching the Amnesty Act."

> `[if: flag.files_statement]` **Renata Salgado:** "We gave them a statement and no study. The statement is being quoted back to us."

> `[if: flag.files_shelved && !flag.voss_resigned]` **Aldric Voss:** "We decided in this room to leave the arrangements as they were. I would prefer to leave them."

> `[if: !flag.files_study && !flag.files_statement && !flag.files_shelved]` **Renata Salgado:** "This cabinet never took a position on the files. We are taking one today because a newspaper made us."

⚙️ The registry's three small decisions of chapter 5 come back here, one line each, from the person who lived with it (armed-forces dossier, review round 2): the family meeting Lara asked the registry about (`archive_reply == 'meeting'`, `term-archives`), the replies made traceable (`archive_search_reply == 'traceable'`, `institution-archive-reply`), and the military registers left under their rules (`archive_military_release_held`).

> `[if: flag.archive_reply == 'meeting']` **Renata Salgado:** "The registry held the family meeting you asked about. Thirty families came. Every one of them asked what is in the boxes nobody has opened."

> `[if: flag.archive_search_reply == 'traceable']` **Renata Salgado:** "Each reply the registry sent carries an office and a reference number, as you instructed. The families have been comparing the numbers. They know which shelves have never answered."

> `[if: flag.archive_military_release_held && !flag.archive_military_registers_open && !flag.voss_resigned]` **Aldric Voss:** "In the spring you left the military registers under their current rules. I told the service chiefs it was a decision. A newspaper has now reopened it for us."

> **Darian Kesht:** "My service has had copies of that ledger for a long time. There are others. I can tell you what is in them before anyone prints it."

→ questions

## questions

⚙️ Information only. Each person says what they want and what they will not do.

1. **"Renata, what does the law let us do?"** `[once]` `→ questions`
   ↳ > **Renata Salgado:** "Open the registers that were cleared. Names of the dead, dates, places of burial where they are known. Prosecutions are barred by the Amnesty Act. The families' right to know is not."
2. **"General, what will the barracks do?"** `[once]` `→ questions`
   ↳ > **Aldric Voss:** "Nothing this week. They will watch whether the government treats them as an institution or as a list of suspects. General Cazal commands them. I only speak for them."
3. **"Darian, what are you offering?"** `[once]` `→ questions`
   ↳ > **Darian Kesht:** "Order. A release that my people prepare. The families get most of what they are looking for. Certain pages are not in the box."
4. **"Livia, what does the Senate make of it?"** `[once]` `→ questions`
   ↳ > **Livia Harvan:** "The Vanguard wants the registers open. The Front wants the leak found. Everyone else wants to know which way you lean before they speak."
5. **"I've heard enough to decide."** `→ decision`

## decision | The Files

⚙️ One decision. Every option costs something on both sides. Locked options are hidden: the compact needs Voss still in office and either his loyalty or an army that carries weight; the curated release needs Kesht's informants kept in place (2.1), his loyalty and Voss in office.

1. **"We say nothing this week. Keep the room as it is."** `[flag: files_outcome = waiting]` `→ waiting`
2. **"Confirm the ledger and open the cleared registers now."** `[show if: !flag.archive_military_registers_open]` `[flag: files_outcome = opened]` `[approval_rv +2 @ ibicui, tekoku, mognagna]` `[approval_rv -2 @ tapira]` `[-1 FORCE]` `[armed_forces opinion_rv -2]` `[cazal loyalty_rv -2]` `[voss loyalty -2]` `[salgado loyalty +2]` `[cv opinion +1]` `[nf opinion -1]` `[approval +2 @ mognagna]` `→ opened`
3. **"The reading room stays open. General Cazal can come and tell me what he objects to."** `[show if: flag.archive_military_registers_open]` `[flag: files_outcome = opened]` `[approval_rv +2 @ ibicui, tekoku, mognagna]` `[approval_rv -2 @ tapira]` `[flag: barracks_answer = summoned]` `[-1 FORCE]` `[salgado loyalty +1]` `[cv opinion +1]` `→ opened`
4. **"Truth without trials. The fates and the graves are opened; the officers' names stay sealed."** `[show if: !flag.voss_resigned && (loyalty.voss >= 1 || capacity.armed_forces >= 70)]` `[cost: 1 PT]` `[flag: files_outcome = compact]` `[approval_rv +2 @ mognagna]` `[salgado loyalty -2]` `[voss loyalty +1]` `[cv opinion -1]` `[approval +1 @ mognagna]` `→ compact`
5. **"Darian, prepare the release."** `[show if: flag.informants == 2 && loyalty.kesht >= 2 && !flag.voss_resigned]` `[flag: files_outcome = curated]` `[flag: curated_release = true]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[flag: voice += 1]` `[kesht loyalty +1]` `[salgado loyalty -1]` `→ curated`
6. **"The registers are sealed. Find out who gave the ledger to the Voice."** `[flag: files_outcome = sealed]` `[+1 FORCE]` `[voss loyalty +2]` `[salgado loyalty -2]` `[cv opinion -2]` `[media opinion -1]` `[approval_rv -2 @ mognagna]` `[flag: path_harden += 1]` `→ sealed`

## waiting

> **Renata Salgado:** "Then the Voice prints the next six pages on Sunday and we have still said nothing."

> **Aldric Voss:** "The officers will read silence as doubt. So will the families."

→ rosa

## opened

> **Renata Salgado:** "I'll sign the order today. The reading room can take the families from Monday."

> `[if: !flag.voss_resigned]` **Aldric Voss:** "Then you will need another minister to explain it to the service chiefs. I will stay until the registers are on the tables. Not after."

> `[if: flag.barracks_answer == 'summoned']` **Livia Harvan:** "I'll send the invitation to General Cazal's office. He will choose the day himself, and he will not come alone."

→ rosa

## compact

> **Aldric Voss:** "I can take that to General Cazal. The dead are named. The living are left alone. He will want it in writing."

> **Renata Salgado:** "A family will learn where a man is buried and never who put him there. I will carry it out. I want it recorded that I asked for more."

→ rosa

## curated

> **Darian Kesht:** "A box will reach the registry within the month. It will look complete."

> **Renata Salgado:** "I would like to see the inventory before it leaves your service."

> **Darian Kesht:** "You will see the inventory that goes with the box."

*It's the same truth with fewer pages. The families get their answers this year, not in ten.*

→ rosa

## sealed

> **Aldric Voss:** "Thank you. I'll tell the service chiefs today."

> **Renata Salgado:** "The Voice will print the rest anyway. Then we will be the government that looked for the sergeant."

→ rosa

## rosa | The Families

⚙️ Rosa Delmar, short. She is told by telephone what was decided, in Livia's office next door, and gives one answer. No speech. `term-families-close` (7.2) is where she and Lara meet again.

Livia takes the call to the families in the next room and leaves the door open.

> `[if: flag.files_outcome == 'opened']` **Rosa Delmar:** "Monday. I'll be there when the doors open. I'll bring my mother's glasses. She always said she would read it herself."

> `[if: flag.files_outcome == 'compact']` **Rosa Delmar:** "So I will know where he is. And I am not to ask who took him there. Tell the President I'll come for the first part."

> `[if: flag.files_outcome == 'curated']` **Rosa Delmar:** "A complete box. After all this time. Tell her thank you. Tell her I said it twice."

> `[if: flag.files_outcome == 'sealed']` **Rosa Delmar:** "Then we will stand outside on Thursdays, as we did before she was elected. She knows where to find us."

> `[if: flag.files_outcome == 'waiting']` **Rosa Delmar:** "No answer is an answer we know. I'll tell the others."

`[if: flag.anticorruption_formed && !flag.salgado_resigned && (flag.lara_benefit > 0 || flag.corruption >= 3 || flag.accountant_review == 'receipt' || flag.celia_priority_decision == 1)]` `→ own-file`

→ close

## own-file | Her Own Department

⚙️ Salgado stays behind (corruption dossier). Shown only when her Anti-Corruption Department exists, she is still minister, and a decision of Lara's own has reached it (`lara_benefit`, government corruption, the accountant's receipt, the priority asked for Celia). She names the decision, not its conclusion. Tone: formal and personal at once; two former colleagues. Decision: `own_file` = cooperate / pending / suppressed, read by the case at 7.3 (`term-case`), the press and the epilogue. Asking her to wait, or folding the department, is her red line: she resigns here and nowhere else (`salgado_resigned`), and from then on every scene has an acting Justice minister. The first option keeps her.

The others leave. Salgado stays in her chair and takes a thin folder out of the larger one.

> **Renata Salgado:** "One more item. It isn't on the agenda because it concerns you. The department you let me create has opened a file on a decision of this office."

⚙️ The two files of this morning touch (armed-forces dossier, review round 2): the law applied to the army, then to the presidency. One line, by what Lara has just decided about the registers (`files_outcome`).

> `[if: flag.files_outcome == 'opened' || flag.files_outcome == 'compact']` **Renata Salgado:** "This morning you asked the officers to accept a file. This one is yours."

> `[if: flag.files_outcome == 'sealed' || flag.files_outcome == 'curated']` **Renata Salgado:** "This morning you closed one file. I'm asking you not to close this one."

> `[if: flag.files_outcome == 'waiting']` **Renata Salgado:** "This morning you asked one file to wait. This one won't."

> `[if: flag.lara_benefit > 0]` **Renata Salgado:** "A payment you received from a company that holds federal contracts. It belongs to a senator's cousin."

> `[if: !(flag.lara_benefit > 0) && flag.celia_priority_decision == 1]` **Renata Salgado:** "A hospital place that was moved forward for your mother, on a request from this building."

> `[if: !(flag.lara_benefit > 0) && flag.celia_priority_decision != 1]` **Renata Salgado:** "Favours paid for votes, and papers that were filed without the page that explained them."

> **Renata Salgado:** "I am telling you before the investigators ask for the records. I think I owe you that. I don't owe you more."

1. **"Give the department what it asks for. Keep me out of the room."** `[flag: own_file = cooperate]` `[salgado loyalty +2]` `[flag: path_hold += 1]` `[-1 STRUCT]`
   ↳ > **Renata Salgado:** "Then it will go as any file goes. Thank you."
2. **"Ask them to wait until after the election."** `[flag: own_file = pending]` `[flag: salgado_resigned = true]` `[flag: corruption += 1]` `[flag: voice += 1]` `[media opinion -1]`
   ↳ > **Renata Salgado:** "I can't ask them that, and I can't stay if you do. The file stays where it is. My letter will be on your desk tonight."
3. **"Fold the department back into the ministry."** `[flag: own_file = suppressed]` `[flag: salgado_resigned = true]` `[flag: initiative.anticorruption = false]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[ca opinion -2]` `[media opinion -2]` `[+1 STRUCT]`
   ↳ > **Renata Salgado:** "You can do that with a signature. You'll do it without mine. I'll clear my office by Friday."

→ close

## close

`[if: flag.salgado_resigned && flag.own_file]` Salgado leaves the thin folder on the table. She takes the large one with her.

`[if: !(flag.salgado_resigned && flag.own_file)]` The room empties in the order of rank. Kesht is last, and closes the door without a sound.

1. **Go back to your office**

→ END
