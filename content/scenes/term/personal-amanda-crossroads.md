---
id: personal-amanda-crossroads
title: The Grey Notebooks
kind: personal
location: capital
token: personal
required: true
scheduled: true
when: "done.p1-first-night && !flag.celia_died"
portraits: [amanda]
background: president-office
chapter: 6
turn: 3
---

⚙️ Amanda says which course she sees (personal-arc dossier; merged plan 6.2, moved to 6.3 and made required by draft 2 D). Amanda's office, evening, the last working week of the third year. Amanda Troes has written everything down since the first night, in grey school notebooks, and she is the one who notices what Lara is becoming. She reads `lara_course` (hold / harden / corrupt / open) and says it in one sentence, as an observation and not a verdict. Then one of two faces. A record is asked for (a hardening or corrupt course, Lara's own gain, the hospital place moved for Celia, a file opened by Salgado's department at 6.1): an office has asked for the President's diary and notes, Amanda has them, and she asks what Lara wants her to do. Nothing is asked: Amanda has an offer of her own, and asks whether to take it. When Celia has died this scene does not play: the same question closes `personal-celia-farewell`. Tone: quiet; two people who have worked in adjoining rooms for three years. Amanda is not a minister: the acting-minister mechanism never applies to her.
⚙️ Earlier decisions answered for: every line held, outcome forced or favour taken (the three counters behind `lara_course`); the sealed envelope from Avros at 4.3 (`lara_benefit`); Celia's place (`celia_priority_decision`); Salgado's file (`own_file`); what Amanda was asked to keep at 4.3 (`amanda_record`).
⚙️ Decision: `amanda_status` = her_call / witness / shield / resigned / estranged (record face) or stayed / moved_on (offer face); unset means stayed. Asking her to lose the pages is her red line: she resigns as secretary (or goes cold, if there was never a friendship outside the office) and destroys nothing; with Lara's own gain on the books it fixes the course (`lara_course_locked = corrupt`). Who answers later: Amanda herself at the record review (7.1: she attends, telephones, or a successor sits in her chair), her office and the diary (7.2), the hearing if there is one (her notes are an exhibit when `witness`), and the last notebook of the epilogue. The first option of each face is the non-committal one.

## opening

Amanda's office is the only lit room on the corridor. The grey notebooks stand in a row on her shelf, one for every two months since the inauguration. The last one is open on the desk.

> **Amanda Troes:** "I was looking for an appointment in the first one. Here, look. For the first week I put 'President Vento' every time you spoke. After that I went back to writing 'Lara'."

> `[if: flag.lara_course == 'hold']` **Amanda Troes:** "You've kept more of it than I expected. You said no to people who were used to yes, and you paid for it each time. I wrote the price down too."

> `[if: flag.lara_course == 'harden']` **Amanda Troes:** "You get things done now. I used to write what you asked people. Lately I write what you told them. I'm not saying it's wrong. I'm saying it changed."

> `[if: flag.lara_course == 'corrupt']` **Amanda Troes:** "There are pages where I wrote your reasons exactly as you gave them, because I didn't want to find better ones for you. There are more of those pages this year."

> `[if: flag.lara_course != 'hold' && flag.lara_course != 'harden' && flag.lara_course != 'corrupt']` **Amanda Troes:** "I can't tell yet which president you'll have been. Some weeks you hold the line and some weeks you trade it. Perhaps that is the job."

`[if: flag.lara_course == 'corrupt' || flag.lara_course == 'harden' || flag.amanda_record == 'partial' || flag.celia_priority_decision == 1 || flag.lara_benefit > 0 || flag.press_story == 'held' || flag.own_file]` `→ record`

→ offer

## record | What Was Asked For

> `[if: flag.own_file]` **Amanda Troes:** "The Anti-Corruption Department has asked for your diary and my notes, from the first budget to today. The letter came to me, not to you."

> `[if: !flag.own_file]` **Amanda Troes:** "The Senate's records office has asked for your diary and my notes, from the first budget to today. It says it is routine. It has never been routine before."

> **Amanda Troes:** "The diary is the official one. The notebooks are mine, and they are more complete. I haven't answered. What do you want me to do?"

1. **"Do whatever you think is right, Amanda."** `[flag: amanda_status = her_call]` `→ close`
   ↳ > **Amanda Troes:** "Then I'll keep everything, and give them what the law says is theirs. I wanted you to know that before you said it."
2. **"Hand over everything. The notebooks too."** `[flag: amanda_status = witness]` `[flag: path_hold += 1]` `[amanda loyalty +2]` `→ close`
   ↳ > **Amanda Troes:** "All of it. Some pages won't flatter you. I think you know which."
3. **"Hand over the diary. The notebooks are private."** `[flag: amanda_status = shield]` `[flag: voice += 1]` `→ close`
   ↳ > **Amanda Troes:** "They are private. I'll say so if they ask twice."
   ↳ She staples the request to the back of the official diary. Her own book stays open beside it.
4. **"Lose the pages from that week."** `[show if: flag.amanda_private_contact || flag.amanda_lunch == 'attended']` `[flag: amanda_status = resigned]` `[flag: path_corrupt += 1]` `[amanda loyalty -5]` `[if: flag.lara_benefit > 0]` `[flag: lara_course_locked = corrupt]` `→ gone`
   ↳ > **Amanda Troes:** "No. I won't lose anything. And I can't sit in this room after you've asked me to."
5. **"Lose the pages from that week."** `[show if: !(flag.amanda_private_contact || flag.amanda_lunch == 'attended')]` `[flag: amanda_status = estranged]` `[flag: path_corrupt += 1]` `[amanda loyalty -5]` `[if: flag.lara_benefit > 0]` `[flag: lara_course_locked = corrupt]` `→ gone`
   ↳ > **Amanda Troes:** "No, Madam President. The pages stay where they are. I'll finish the week and then somebody else can keep your diary."

## offer | Her Own Offer

> **Amanda Troes:** "There's something of my own. The Popular Movement has asked me to run its district offices, all forty of them. It's the first thing anyone has offered me that wasn't a desk outside somebody's door."

> **Amanda Troes:** "They want an answer before the campaign. I wanted to ask you before I gave one."

1. **"Stay until the end of the term. Then take it with my name on the letter."** `[flag: amanda_status = stayed]` `[amanda loyalty +1]` `→ close`
   ↳ > `[if: flag.lara_course == 'hold']` **Amanda Troes:** "I was going to stay anyway. I'd like to see how the first notebook ends."
   ↳ > `[if: flag.lara_course != 'hold']` **Amanda Troes:** "Until the handover, then. I'll tell them January."
2. **"Take it now. You've earned it, and they need you more than I do."** `[flag: amanda_status = moved_on]` `[amanda loyalty +2]` `[pm opinion +1]` `→ close`
   ↳ > **Amanda Troes:** "I'll train whoever comes after me. And I'm keeping Thursday lunches, if you still want them."

## close

She closes the notebook and puts it back in its place on the shelf, at the end of the row.

1. **Say goodnight**

→ END

## gone

She takes the open notebook off the desk and puts it in her bag. The others stay on the shelf.

1. **Go back to your office**

→ END
