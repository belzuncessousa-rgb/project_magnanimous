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

Amanda's office is the only lit room on the corridor. The grey notebooks stand in a row on her shelf. She's taken the first one down and set it beside the official diary, next to a cup with the tea bag still in it.

> **Amanda Troes:** "I was looking for an appointment in the first one. Here, look. For the first week I put 'President Vento' every time you spoke. After that I went back to writing 'Lara'."

> `[if: flag.lara_course == 'hold']` **Amanda Troes:** "You've kept more of it than I expected. There are names in the first book I barely write down now. They stopped coming after you refused them. I still have their numbers if you ever want them."

> `[if: flag.lara_course == 'harden']` **Amanda Troes:** "I used to write down the questions you wanted answered before you signed. Lately I write what you told them. Sometimes I hear a department's objections when I ring to confirm the papers have gone out."

> `[if: flag.lara_course == 'corrupt']` **Amanda Troes:** "There are pages where I wrote your reasons exactly as you gave them. I usually put quotation marks round two or three words. There are whole sentences in quotation marks this year."

> `[if: flag.lara_course != 'hold' && flag.lara_course != 'harden' && flag.lara_course != 'corrupt']` **Amanda Troes:** "I can't tell yet which president people are going to remember. If anyone ever asks me what it was like working for you, I think I'll have to ask them which year they mean."

`[if: flag.lara_course == 'corrupt' || flag.lara_course == 'harden' || flag.amanda_record == 'partial' || flag.celia_priority_decision == 1 || flag.lara_benefit > 0 || flag.press_story == 'held' || flag.own_file]` `→ record`

→ offer

## record | What Was Asked For

> `[if: flag.own_file]` **Amanda Troes:** "The Anti-Corruption Department has asked me for the office diary and my notebooks. From the first budget to today."

> `[if: !flag.own_file]` **Amanda Troes:** "The Senate's records office has asked me for the office diary and my notebooks. From the first budget to today. They've asked for the diary before. This is the first time they've asked for both."

> **Amanda Troes:** "The diary lists who came and when. In my notebooks I put down what I'm there to hear, and the calls I make afterwards. I've kept them all. How do you want me to answer?"

> `[if: flag.amanda_record == 'partial']` **Amanda Troes:** "At the end of last year you asked me to leave some things out. The pages I'd written are still here."

> `[if: flag.lara_offer == 'accepted' || flag.lara_offer == 'care']` **Amanda Troes:** "The week of the offer is in the dates they've asked for. That page is here too."

1. **"Do whatever you think is right, Amanda."** `[flag: amanda_status = her_call]` `→ close`
   ↳ > **Amanda Troes:** "I'll keep everything and ask them to set out what they're entitled to. Then I'll send it with an inventory."
2. **"Hand over everything. The notebooks too."** `[flag: amanda_status = witness]` `[flag: path_hold += 1]` `[amanda loyalty +2]` `→ close`
   ↳ > **Amanda Troes:** "I'll list the diary and every notebook. I'll keep copies in the office in case they ask me to go through a page with them."
3. **"Hand over the diary. The notebooks are private."** `[flag: amanda_status = shield]` `[flag: voice += 1]` `→ close`
   ↳ > **Amanda Troes:** "I'll send the diary. If they come back with an order for the notebooks, I'll have them ready."
   ↳ She clips the request inside the diary's cover. Her own book stays open beside it.
4. **"Lose the pages from that week."** `[show if: flag.amanda_private_contact]` `[flag: amanda_status = resigned]` `[flag: path_corrupt += 1]` `[amanda loyalty -5]` `[if: flag.lara_benefit > 0]` `[flag: lara_course_locked = corrupt]` `→ gone`
   ↳ > **Amanda Troes:** "I'm keeping the pages, Lara. You know me well enough to have spared me that question. I'll tell the secretariat to send someone for the diary."
   ↳ She picks up her cup, then sets it down again.
5. **"Lose the pages from that week."** `[show if: !(flag.amanda_private_contact)]` `[flag: amanda_status = estranged]` `[flag: path_corrupt += 1]` `[amanda loyalty -5]` `[if: flag.lara_benefit > 0]` `[flag: lara_course_locked = corrupt]` `→ gone`
   ↳ > **Amanda Troes:** "No, Madam President. The pages stay where they are. I'll finish the week. The secretariat can find someone else to keep your diary."

## offer | Her Own Offer

> **Amanda Troes:** "The Popular Movement has asked me to run its district offices. All forty. When I went to the one in Ibira, they had six months of letters in a drawer. The woman there said she'd answer them herself if they'd give her a number to ring when she got stuck. I'd like to give her that number."

> **Amanda Troes:** "They want an answer before the campaign. Before I call them back, I'd like to know how long you need me here."

1. **"Stay until the end of the term. Then take it with my name on the letter."** `[flag: amanda_status = stayed]` `[amanda loyalty +1]` `→ close`
   ↳ > `[if: flag.lara_course == 'hold']` **Amanda Troes:** "Of course I'll stay for the handover. I was planning to anyway. I want to be here when you clear out that desk."
   ↳ > `[if: flag.lara_course != 'hold']` **Amanda Troes:** "Until the handover, then. I'll ask the party to put that in the offer before I sign it."
2. **"Take it now. You've earned it, and they need you more than I do."** `[flag: amanda_status = moved_on]` `[amanda loyalty +2]` `[pm opinion +1]` `→ close`
   ↳ > **Amanda Troes:** "I'll tell them yes. When the offices reopen in January, someone else can keep the diary. I'll show them where I file the changes before I go."
   ↳ > `[if: flag.amanda_private_contact]` **Amanda Troes:** "I'll send you my own number too. Use that one if you want to have lunch."

## close

She checks the year on the open notebook and slides it back into the first space on the shelf.

1. **Say goodnight**

→ END

## gone

She returns the open notebook to the shelf with the others. The official diary stays on the desk with the letter tucked inside it.

1. **Go back to your office**

→ END
