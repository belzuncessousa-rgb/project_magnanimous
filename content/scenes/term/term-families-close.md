---
id: term-families-close
title: "The Reading Room"
kind: briefing
location: capital
token: personal
required: false
scheduled: true
when: "flag.files_petition || flag.files_outcome || done.term-files-reckoning || done.p2-files"
background: president-office
portraits: [delmar, amanda, salgado, solano]
chapter: 7
turn: 2
---

⚙️ Rosa Delmar's last beat (armed-forces dossier N4; draft 2 D3 for the Solano exchange). What the Families of the Disappeared got from this government, shown in one small place chosen by `files_outcome` (6.1, `term-files-reckoning`): opened → the archive's reading room; compact → the cemetery at Sugar Bay where a burial site was identified; curated → Rosa's kitchen in Mognagna, the published box on the table; sealed → the pavement outside the palace, at the families' Thursday vigil; waiting or unset → a letter, carried up by Amanda. Rosa wants one name read aloud and has stopped expecting more. Amanda carries the letter and has read it. Salgado stands at the back when the registers were opened or the compact made, and only if she is still minister. No speeches. The only line that may carry feeling is Rosa's. Art: one background stands in for five places.
⚙️ Earlier decisions answered for: the petition received at 1.2 (`files_petition`) and taken up by the security cabinet at 3.3 (`p2-files`), the letter given to General Cazal if he was conceded his three requests (`files_guarantee`, 6.2 or 6.3: the families have heard of it and ask), and what was done with the files at 6.1 (`files_outcome` = opened / compact / curated / sealed / waiting). Later: `families_visit` and `files_next_term` are read by `term-campaign-mognagna` and `term-final-address` (8.2) and by one epilogue line. Skipped: the epilogue line carries the outcome alone.
⚙️ Edvar Solano (D3): when the registers were opened or a compact made, and only if Lara goes in person, she finds him there, privately, without staff. One exchange about what his own family did or lost in those years. In public he says the opposite of what his party says about the files; here he says nothing for the press at all. NEUTRAL SKELETON. Personal detail: author and ChatGPT (whose name he came to read, which side his family stood on, why he came alone). Warm or cold moves `bond.solano`; no ballot effect.

## opening

A letter from Rosa Delmar came with the morning post. It is addressed to you by hand. She gives a time on Thursday and writes the address beneath it.

> `[if: flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` **Amanda Troes:** "Rosa Delmar wrote to you. One page. She asks whether you will come on Thursday, and she says she will understand what it means if you send somebody."

> `[if: flag.amanda_status == 'resigned' || flag.amanda_status == 'estranged' || flag.amanda_status == 'moved_on']` **Secretariat clerk:** "A letter from Rosa Delmar, of the Families. One page. She asks whether you will come on Thursday."

`[if: flag.files_outcome == 'opened']` The address is the archive. Rosa has reserved a place beside hers in the reading room.

`[if: flag.files_outcome == 'compact']` The address is the municipal cemetery at Sugar Bay. Rosa asks you to meet her at the rows identified under the agreement.

`[if: flag.files_outcome == 'curated']` Rosa gives her address in Mognagna. She writes that she has copied the pages the ministry released and has a question about an entry in them.

`[if: flag.files_outcome == 'sealed']` Rosa asks you to meet her at the palace gate, where the families still stand on Thursdays.

`[if: (!flag.files_outcome || flag.files_outcome == 'waiting') && !flag.archive_military_registers_open]` Rosa asks you to come to the palace gate. She has a receipt for the petition and wants to ask who can tell her what happened to her brother.

`[if: (!flag.files_outcome || flag.files_outcome == 'waiting') && flag.archive_military_registers_open]` Rosa gives the archive's address. She has marked an entry in one of the public registers and asks who can answer about the files that are still closed.

> `[if: flag.files_guarantee && flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` **Amanda Troes:** "There is a second paragraph. The families have heard that a letter from this office promises General Cazal no officer will be named. She asks whether it exists."

> `[if: flag.files_guarantee && (flag.amanda_status == 'resigned' || flag.amanda_status == 'estranged' || flag.amanda_status == 'moved_on')]` **Secretariat clerk:** "She also asks about a letter to General Cazal. The families have heard that it promises no officer will be named."

1. **"Send someone with a letter from me."** `[flag: families_letter = true]` `→ letter`
2. **"I'll go on Thursday."** `[cost: 1 PT]` `[flag: families_visit = true]` `[approval +1 @ mognagna]` `→ visit`
3. **"Tell her the next term will open them. I'll put it in writing."** `[show if: flag.files_outcome == 'sealed' || flag.files_outcome == 'waiting' || !flag.files_outcome]` `[flag: files_next_term = true]` `[flag: voice += 1]` `→ promise`

## letter

⚙️ She sent somebody. Rosa Delmar's answer comes back second-hand, through whoever carried the letter. Nothing else happens, and the epilogue line carries the outcome alone.

`[if: flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` Amanda takes the letter herself. She is back before the evening diary.

> `[if: flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` **Amanda Troes:** "She read it standing up. She said to thank you for the paper."

`[if: flag.amanda_status == 'resigned' || flag.amanda_status == 'estranged' || flag.amanda_status == 'moved_on']` A driver takes the letter. He brings back a signed receipt and nothing else.

→ END

## promise

⚙️ The promise of a next term. Rosa has heard it before and says so. Read at the Mognagna stop and in the last address (`files_next_term`).

`[if: !flag.archive_military_registers_open]` Your letter promises to open the files in the next term. A short reply comes back from Rosa.

> `[if: !flag.archive_military_registers_open]` **Rosa Delmar:** "That is what the last one said. He wrote it down too. I kept it."

`[if: flag.archive_military_registers_open]` Your letter promises to open the remaining files in the next term. Rosa replies on the back of a copy of the registry notice.

> `[if: flag.archive_military_registers_open]` **Rosa Delmar:** "I'll keep your letter. I'm asking the registrar again about the files we still can't see. I'd like to know what they can tell us now."

`[if: flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` Amanda files a copy of your letter under the date. She does not say what she thinks of it.

→ END

## visit

⚙️ She went. One place by `files_outcome`, one line from Rosa, one name read aloud. Salgado signs for the copy where the registers were opened or the compact made. Then Solano, on those two faces only.

`[if: flag.files_outcome == 'opened']` In the archive reading room, Rosa Delmar has set a ruler under the line she is reading. A clerk brings a chair to the long table and waits for her to move the grey box aside.

`[if: flag.files_outcome == 'compact']` At the Sugar Bay cemetery, Rosa Delmar is standing at the end of the third row with a municipal map folded to one square. She gives you the plot number to read from the key.

`[if: flag.files_outcome == 'curated']` At Rosa's kitchen table she clears a chair for you. She leaves the box of copied pages open where she can reach it.

`[if: flag.files_outcome == 'sealed' || ((!flag.files_outcome || flag.files_outcome == 'waiting') && !flag.archive_military_registers_open)]` Rosa Delmar is at the front of the line outside the palace gate, holding a photograph in a plastic sleeve. She stays where she is when you reach her.

`[if: (!flag.files_outcome || flag.files_outcome == 'waiting') && flag.archive_military_registers_open]` At the archive counter, Rosa has laid her copy of a register page beside the receipt for her petition. She moves the receipt towards you.

> `[if: flag.files_outcome == 'opened']` **Rosa Delmar:** "Page two hundred and eleven. They spelled his name wrong. It is him. It was in a box in this city."

> `[if: flag.files_outcome == 'compact']` **Rosa Delmar:** "They gave us a row and a number. No names of who put him there. That was the price, they said. I am here, so I suppose I paid it."

> `[if: flag.files_outcome == 'curated']` **Rosa Delmar:** "Forty pages. I counted the ones with black lines. His name is in it once, in a list of people who were 'processed'. I would like to know by whom."

> `[if: flag.files_outcome == 'sealed' || ((!flag.files_outcome || flag.files_outcome == 'waiting') && !flag.archive_military_registers_open)]` **Rosa Delmar:** "You came down. The last one never did. I will say his name now, and then you can go back up."

> `[if: (!flag.files_outcome || flag.files_outcome == 'waiting') && flag.archive_military_registers_open]` **Rosa Delmar:** "There's a date here. I wrote to ask for the file that might tell me where they took him next. I want somebody to tell me which office has it."

> `[if: flag.files_guarantee]` **Rosa Delmar:** "I've asked to see the letter people say you sent the general. I'd like an answer from the registry in writing."

Rosa says her brother's name. She pronounces it slowly enough for you to hear each syllable.

> `[if: flag.files_outcome == 'opened']` **Registrar:** "I'll copy that page for you. I'll put the register number on it so you can cite the page in another request."

> `[if: flag.files_outcome == 'compact']` **Municipal clerk:** "I can give you the cemetery's copy of the map. It has the row and plot numbers on the back."

`[if: flag.files_outcome == 'opened' || flag.files_outcome == 'compact']` `→ solano`

→ END

## solano | The Man at the Back

⚙️ See the note at the top. He is here as a private person. The exchange is one question and one answer; then he goes.

`[if: flag.files_outcome == 'opened']` At the far table, alone, with one grey box and no secretary, sits Edvar Solano. He has seen you. He closes the register on his finger to keep the place.

`[if: flag.files_outcome == 'compact']` Two rows away, Edvar Solano is standing by himself with a folded copy of the burial list. When he sees you, he steps back onto the path.

> `[if: flag.files_outcome == 'opened']` **Edvar Solano:** "Madam President. My party said this week that these papers should have stayed where they were. You will have read it."

> `[if: flag.files_outcome == 'compact']` **Edvar Solano:** "Madam President. My party objected to publishing this list. You will have read its statement."

> `[if: flag.solano_ten_minutes == 'asked']` **Edvar Solano:** "In Atiaiaba you asked me about the night of the count. There were six reporters downstairs when we came out. I waited a week to see what they'd got out of you. You never told them a word."

`[if: flag.solano_ten_minutes == 'formal']` Solano looks past you as he did in Atiaiaba when you both sat waiting for Daur. This time he speaks first.

> `[if: flag.solano_ten_minutes == 'cold']` **Edvar Solano:** "You once asked why I stayed in politics. If anyone asks, I'm here on my own."

> **Edvar Solano:** "I came to read one name. I would be grateful if neither of us had seen the other."

⚙️ Solano asks for discretion. The name stays private whichever answer Lara gives.

1. **"Then I didn't see you. I hope you find it."** `[flag: bond.solano += 1]` `[flag: solano_reading_room = kept]` `[flag: solano_uncle = true]`
   ↳ > **Edvar Solano:** "Thank you."
   ↳ You have gone a few steps when he calls you back.
   ↳ > **Edvar Solano:** "My mother's brother. He used to take my sister and me to the station to meet her after work. She'd be a whole carriage away and he'd tell us to shut our eyes and pick out her steps."
   ↳ > **Edvar Solano:** "After they took him, my sister and I kept going to meet the train. We were old enough by then."
   ↳ He takes his glasses off.
   ↳ > **Edvar Solano:** "My sister rings me every year on the day they took him. This year I told her I'd come and look."
   ↳ `[if: flag.files_outcome == 'opened']` He opens the register again at his finger.
   ↳ `[if: flag.files_outcome == 'compact']` He opens his list and checks the numbers at the end of the row.
2. **Nod, and leave him to it** `[flag: solano_reading_room = passed]`
   ↳ `[if: flag.files_outcome == 'opened']` When you look back from the door, he is tracing a line in the register.
   ↳ `[if: flag.files_outcome == 'compact']` He waits by the path while you pass, then walks back between the rows.
3. **"Say it in public. Then it would be worth something."** `[flag: solano_reading_room = pressed]` `[flag: solano_breach = true]`
   ↳ > **Edvar Solano:** "It would be worth a headline. You can tell your people I was here if you like. If they ring my sister, I'll know who sent them."
   ↳ `[if: flag.files_outcome == 'opened']` He keeps his place in the register and waits for you to leave.
   ↳ `[if: flag.files_outcome == 'compact']` He folds the list again and waits by the row.

→ END
