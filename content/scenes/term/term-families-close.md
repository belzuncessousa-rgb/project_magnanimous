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
openingCast: []
chapter: 7
turn: 2
---

⚙️ Rosa Delmar's last beat (armed-forces dossier N4; draft 2 D3 for the Solano exchange). What the Families of the Disappeared got from this government, shown in one small place chosen by `files_outcome` (6.1, `term-files-reckoning`): opened → the archive's reading room; compact → the cemetery at Sugar Bay where a burial site was identified; curated → Rosa's kitchen in Mognagna, the published box on the table; sealed → the pavement outside the palace, at the families' Thursday vigil; waiting or unset → a letter, carried up by Amanda. Rosa wants one name read aloud and has stopped expecting more. Amanda carries the letter and has read it. Salgado stands at the back when the registers were opened or the compact made, and only if she is still minister. No speeches. The only line that may carry feeling is Rosa's. Art: one background stands in for five places.
⚙️ Earlier decisions answered for: the petition received at 1.2 (`files_petition`) and taken up by the security cabinet at 3.3 (`p2-files`), the letter given to General Cazal if he was conceded his three requests (`files_guarantee`, 6.2 or 6.3: the families have heard of it and ask), and what was done with the files at 6.1 (`files_outcome` = opened / compact / curated / sealed / waiting). Later: `families_visit` and `files_next_term` are read by `term-campaign-mognagna` and `term-final-address` (8.2) and by one epilogue line. Skipped: the epilogue line carries the outcome alone.
⚙️ Edvar Solano (D3): when the registers were opened or a compact made, and only if Lara goes in person, she finds him there, privately, without staff. One exchange about what his own family did or lost in those years. In public he says the opposite of what his party says about the files; here he says nothing for the press at all. NEUTRAL SKELETON. Personal detail: author and ChatGPT (whose name he came to read, which side his family stood on, why he came alone). Warm or cold moves `bond.solano`; no ballot effect.

## opening

The envelope in the morning post has your name on it in Rosa Delmar's handwriting. Inside, a single sheet begins, "Madam President, could you meet me on Thursday?"

`[if: flag.delmar_acknowledged]` Below the address she has added a line. “I remember you telling me you'd explain the seal on the books. My mother remembers too.”

> `[if: flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` **Amanda Troes:** "Rosa's put a time here. Listen to this bit. 'I'd like you to come yourself. If you send someone in your place, I'll understand.'" `[room: amanda]`

> `[if: flag.amanda_status == 'resigned' || flag.amanda_status == 'estranged' || flag.amanda_status == 'moved_on']` **Secretariat clerk:** "It's from Rosa Delmar, with the Families. She's written the time just above the address."

`[if: flag.files_outcome == 'opened']` "I'll be at the archive. I've reserved the seat beside me in the reading room."

`[if: flag.files_outcome == 'compact']` "Meet me at the municipal cemetery in Sugar Bay, please. I'll be in the rows they identified under the agreement."

`[if: flag.files_outcome == 'curated']` "I've made copies of the pages the ministry gave us. There's an entry I'd like to ask you about. This is my home address in Mognagna."

`[if: flag.files_outcome == 'sealed']` "You know where we stand on Thursdays. I'll meet you at the palace gate."

`[if: (!flag.files_outcome || flag.files_outcome == 'waiting') && !flag.archive_military_registers_open]` "I'll bring my receipt to the palace gate. Perhaps you can tell me who to ask now about what happened to my brother."

`[if: (!flag.files_outcome || flag.files_outcome == 'waiting') && flag.archive_military_registers_open]` "I'll be at the archive. I've marked a place in one of the public registers. I'd like to know who can tell me about the files we still can't see."

> `[if: flag.files_guarantee && flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` **Amanda Troes:** "There's a bit more at the bottom. 'We've heard you wrote to General Cazal promising him no officer would be named. Is there such a letter?'"

> `[if: flag.files_guarantee && (flag.amanda_status == 'resigned' || flag.amanda_status == 'estranged' || flag.amanda_status == 'moved_on')]` **Secretariat clerk:** "She also asks about a letter to General Cazal. The families have heard that it promises no officer will be named."

1. **"Send someone with a letter from me."** `[flag: families_letter = true]` `→ letter`
2. **"I'll go on Thursday."** `[cost: 1 PT]` `[flag: families_visit = true]` `[approval +1 @ mognagna]` `→ visit`
3. **"Tell her the next term will open them. I'll put it in writing."** `[show if: flag.files_outcome == 'sealed' || flag.files_outcome == 'waiting' || !flag.files_outcome]` `[flag: files_next_term = true]` `[flag: voice += 1]` `→ promise`

## letter

⚙️ She sent somebody. Rosa Delmar's answer comes back second-hand, through whoever carried the letter. Nothing else happens, and the epilogue line carries the outcome alone.

`[if: flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` Amanda takes the letter herself. She is back before the evening diary.

> `[if: flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` **Amanda Troes:** "She read it standing up. She asked me to thank you for putting it in writing."

`[if: flag.amanda_status == 'resigned' || flag.amanda_status == 'estranged' || flag.amanda_status == 'moved_on']` A driver takes the letter. He brings back a signed receipt and nothing else.

→ END

## promise

⚙️ The promise of a next term. Rosa has heard it before and says so. Read at the Mognagna stop and in the last address (`files_next_term`).

`[if: !flag.archive_military_registers_open]` Your letter promises to open the files in the next term. A short reply comes back from Rosa.

> `[if: !flag.archive_military_registers_open]` **Rosa Delmar:** "The last president made me the same promise. I still have his letter."

`[if: flag.archive_military_registers_open]` Your letter promises to open the remaining files in the next term. Rosa replies on the back of a copy of the registry notice.

> `[if: flag.archive_military_registers_open]` **Rosa Delmar:** "I'll keep your letter. I'm asking the registrar again about the files we still can't see. I'd like to know what they can tell us now."

`[if: flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` Amanda writes the date on your copy of the letter and puts it in the file.

→ END

## visit

⚙️ She went. One place by `files_outcome`, one line from Rosa, one name read aloud. Salgado signs for the copy where the registers were opened or the compact made. Then Solano, on those two faces only.

`[if: flag.files_outcome == 'opened']` In the archive reading room, Rosa Delmar has set a ruler under the line she is reading. A clerk brings a chair to the long table and waits for her to move the grey box aside. `[room: reset delmar]`

`[if: flag.files_outcome == 'compact']` At the Sugar Bay cemetery, Rosa Delmar is standing at the end of the third row with a municipal map folded to one square. She gives you the plot number to read from the key. `[room: reset delmar]`

`[if: flag.files_outcome == 'curated']` At Rosa's kitchen table she clears a chair for you. She leaves the box of copied pages open where she can reach it. `[room: reset delmar]`

`[if: flag.files_outcome == 'sealed' || ((!flag.files_outcome || flag.files_outcome == 'waiting') && !flag.archive_military_registers_open)]` Rosa Delmar is at the front of the line outside the palace gate, holding a photograph in a plastic sleeve. She stays where she is when you reach her. `[room: reset delmar]`

`[if: (!flag.files_outcome || flag.files_outcome == 'waiting') && flag.archive_military_registers_open]` At the archive counter, Rosa has laid her copy of a register page beside the receipt for her petition. She moves the receipt towards you. `[room: reset delmar]`

> `[if: flag.files_outcome == 'opened']` **Rosa Delmar:** "Here, page two hundred and eleven. They've spelt his name wrong, but that's him. All this time it was in a box here in the city."

> `[if: flag.files_outcome == 'compact']` **Rosa Delmar:** "They gave me a row and a plot number. I asked who'd put him there. They said that was the deal. We could have the list as long as we didn't get the officers' names."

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

`[if: flag.files_outcome == 'opened']` Edvar Solano is sitting alone at the far table with a grey box in front of him. When he sees you, he closes the register on his finger to keep his place. `[room: solano]`

`[if: flag.files_outcome == 'compact']` Two rows away, Edvar Solano is standing by himself with a folded copy of the burial list. When he sees you, he steps back onto the path. `[room: solano]`

> `[if: flag.files_outcome == 'opened']` **Edvar Solano:** "Madam President. My party said this week that these papers should have stayed where they were. You will have read it."

> `[if: flag.files_outcome == 'compact']` **Edvar Solano:** "Madam President. My party objected to publishing this list. You will have read its statement."

> `[if: flag.solano_ten_minutes == 'asked']` **Edvar Solano:** "In Atiaiaba you asked me about the night of the count. There were six reporters downstairs when we came out. I waited a week to see what they'd got out of you. You never told them a word."

`[if: flag.solano_ten_minutes == 'formal']` Solano looks past you as he did in Atiaiaba when you both sat waiting for Daur. This time he speaks first.

> `[if: flag.solano_ten_minutes == 'cold']` **Edvar Solano:** "You once asked why I stayed in politics. If anyone asks, I'm here on my own."

> **Edvar Solano:** "There's a name I wanted to look up. Could we keep this between us?"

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
