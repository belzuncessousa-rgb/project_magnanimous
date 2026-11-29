---
id: personal-amanda-diary
title: "The Regional Diary"
kind: briefing
location: capital
required: false
scheduled: false
when: "done.personal-amanda-office && (flag.amanda_diary_instruction == 'direct' || flag.amanda_diary_instruction == 'record')"
background: president-office
portraits: [amanda]
chapter: 7
turn: 3
---

## opening

> `[if: flag.amanda_diary_instruction == 'direct']` **Amanda Troes:** "The district clerks called me about their displaced appointments. I can give them one joint meeting this week if you keep Thursday afternoon free."

> `[if: flag.amanda_diary_instruction == 'record']` **Amanda Troes:** "The chief of staff has the list of the displaced appointments. I can send each clerk the office that now owns their request. The dates would go in the next diary."

1. **"Keep Thursday free for the district clerks."** `[show if: flag.amanda_diary_instruction == 'direct']` `[cost: 1 PT]` `[flag: amanda_diary_result = meeting]`
   ↳ On Thursday the clerks bring the names of the people still waiting for a reply. Before they leave, they each have a named office and a date to check back.
2. **"Give the clerks a contact and put the requests in the next diary."** `[flag: amanda_diary_result = referral]`
   ↳ Amanda sends the contacts to the clerks before the office closes. The requests remain on the incoming diary without a meeting date.
