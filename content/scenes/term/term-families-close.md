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

`[if: flag.files_outcome == 'opened']` The archive has given the families its largest reading room on Thursdays. The registers are brought out two at a time, in grey boxes, and signed for.

`[if: flag.files_outcome == 'compact']` The compact with the army named one place: a corner of the municipal cemetery at Sugar Bay. The families have been told which rows.

`[if: flag.files_outcome == 'curated']` The ministry published one box. Rosa Delmar has a copy of it on her kitchen table in Mognagna, and a list of what is not in it.

`[if: flag.files_outcome == 'sealed']` The files were sealed. The families stand on the pavement outside the palace gate every Thursday, as they did before you were elected. From your window you can count them.

`[if: !flag.files_outcome || flag.files_outcome == 'waiting']` The petition the families brought in the first year was received and never answered. This morning a letter came up with the post, addressed by hand.

> `[if: flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` **Amanda Troes:** "Rosa Delmar wrote to you. One page. She asks whether you will come on Thursday, and she says she will understand what it means if you send somebody."

> `[if: flag.amanda_status == 'resigned' || flag.amanda_status == 'estranged' || flag.amanda_status == 'moved_on']` **Secretariat clerk:** "A letter from Rosa Delmar, of the Families. One page. She asks whether you will come on Thursday."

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

> **Rosa Delmar:** "That is what the last one said. He wrote it down too. I kept it."

`[if: flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` Amanda files a copy of your letter under the date. She does not say what she thinks of it.

→ END

## visit

⚙️ She went. One place by `files_outcome`, one line from Rosa, one name read aloud. Salgado signs for the copy where the registers were opened or the compact made. Then Solano, on those two faces only.

`[if: flag.files_outcome == 'opened']` Rosa Delmar is at the long table with a register open in front of her. She has a ruler under the line she is reading so she does not lose it.

`[if: flag.files_outcome == 'compact']` Rosa Delmar is standing at the end of the third row with a municipal map folded to one square.

`[if: flag.files_outcome == 'curated']` Rosa Delmar clears a chair for you and leaves the box where it is.

`[if: flag.files_outcome == 'sealed' || flag.files_outcome == 'waiting' || !flag.files_outcome]` Rosa Delmar is at the front of the line on the pavement, holding a photograph in a plastic sleeve. She does not move aside.

> `[if: flag.files_outcome == 'opened']` **Rosa Delmar:** "Page two hundred and eleven. They spelled his name wrong. It is him. Thirty-one years, and it was in a box in this city."

> `[if: flag.files_outcome == 'compact']` **Rosa Delmar:** "They gave us a row and a number. No names of who put him there. That was the price, they said. I am here, so I suppose I paid it."

> `[if: flag.files_outcome == 'curated']` **Rosa Delmar:** "Forty pages. I counted the ones with black lines. His name is in it once, in a list of people who were 'processed'. I would like to know by whom."

> `[if: flag.files_outcome == 'sealed' || flag.files_outcome == 'waiting' || !flag.files_outcome]` **Rosa Delmar:** "You came down. The last one never did. I will say his name now, and then you can go back up."

> `[if: flag.files_guarantee]` **Rosa Delmar:** "And the letter to the general. You do not have to tell me what it says. You came, so I know it was written."

Rosa reads one name aloud.

> `[if: (flag.files_outcome == 'opened' || flag.files_outcome == 'compact') && !flag.salgado_resigned]` **Renata Salgado:** "The registry will copy the page for her today. I signed the order before we came."

`[if: flag.files_outcome == 'opened' || flag.files_outcome == 'compact']` `→ solano`

→ END

## solano | The Man at the Back

⚙️ See the note at the top. He is here as a private person. The exchange is one question and one answer; then he goes.

`[if: flag.files_outcome == 'opened']` At the far table, alone, with one grey box and no secretary, sits Edvar Solano. He has seen you. He closes the register on his finger to keep the place.

`[if: flag.files_outcome == 'compact']` Two rows away a man is standing by himself. It is Edvar Solano. He has no car waiting and nobody with him.

> **Edvar Solano:** "Madam President. My party said this week that these papers should have stayed where they were. You will have read it."

> **Edvar Solano:** "I came to read one name. I would be grateful if neither of us had seen the other."

⚙️ Personal detail: author and ChatGPT. One sentence from him about what his own family did or lost in those years belongs here.

1. **"Then I didn't see you. I hope you find it."** `[flag: bond.solano += 1]` `[flag: solano_reading_room = kept]`
   ↳ > **Edvar Solano:** "Thank you."
   ↳ He opens the register again at his finger.
2. **Nod, and leave him to it** `[flag: solano_reading_room = passed]`
   ↳ He waits until you have reached the door before he looks down again.
3. **"Say it in public. Then it would be worth something."** `[flag: solano_reading_room = pressed]`
   ↳ > **Edvar Solano:** "It would be worth a headline."

→ END
