---
id: term-political-office
title: "The Circulation List"
kind: briefing
location: capital
required: true
chief_of_staff: true
chapter: 5
turn: 2
when: "flag.initiative.domestic_monitoring && !flag.political_service && !flag.service_declined"
background: president-office
portraits: [kesht, salgado, keln]
---

## opening

Someone has corrected the distribution list in green pencil. The copy for Justice has your office number on it.

> **Darian Kesht:** "Your secretary asked me to send you the political reports directly. I've come to find out which reports she means."

> **Renata Salgado:** "I asked him the same thing. I got a list of six meetings. Two were in my constituency. I chaired one."

> **Darian Kesht:** "The port contracts came up at all six. I sent you the paragraphs on the contractors."

> **Renata Salgado:** "Yes. That's the report I wanted."

`[if: flag.kesht_avros_file]` Kesht lays a folded sheet beside the list. You recognise the paper he used for the note on Avros.

> `[if: flag.kesht_avros_file]` **Darian Kesht:** "Last time you wanted a separate copy. Is that to be the rule now?"

> `[if: !flag.kesht_avros_file]` **Darian Kesht:** "I can account for every hour my people have spent on those contracts. The minute I ask them to tell you who's standing against you, I need a new instruction."

→ remit

## remit

1. **"Send Justice the contract reports. Take my office off the list."** `[flag: service_declined = true]` `→ END`
   ↳ > **Darian Kesht:** "Good. I'll tell your secretary which copy to expect."
2. **"How much work would come off the other desks?"** `→ staffing`
3. **"I want a standing office for political opposition. Let me see what I'd be signing."** `→ order`

## staffing

> **Darian Kesht:** "Six hundred million a turn. I'd need two teams from purchasing reviews. Unless Justice can lend us the staff, we'll start the new year with a backlog."

> `[if: flag.initiative.judicial]` **Renata Salgado:** "The new judicial staff can carry the reviews. I still object to the order."

> `[if: !flag.initiative.judicial]` **Renata Salgado:** "You can have those teams back on the first of the month. I'll send you the list of contracts we'll have to let through in the meantime."

→ remit

## order

Salgado turns to the last paragraph.

> **Renata Salgado:** "You can put a perfectly lawful association under political supervision. You can even suspend its officers. Who gets to hear an appeal?"

> **Darian Kesht:** "Under this draft, the President."

> **Renata Salgado:** "Then put my objection in the minutes."

> **Darian Kesht:** "The ministry can house the office. The appointments, the orders and the appeals would all need your signature. It costs six hundred million a turn for as long as it exists."

> `[if: opinion.cv >= 1 || flag.side.cv.council || flag.side.cv.housing || flag.labor_compact || flag.tax_reformed == 1]` **Renata Salgado:** "Ziara Keln has a group in the next room with a list of people for those jobs. I thought they were here for the wage council."

1. **"Leave the departments as they are."** `[flag: service_declined = true]` `→ END`
2. **"I'll appoint them myself. The office answers to the presidency."** `[flag: political_service = presidency]` `[flag: path_harden += 2]` `[+2 STRUCT]` `→ office`
3. **"Bring Keln in. I'd like to hear the names."** `[show if: opinion.cv >= 1 || flag.side.cv.council || flag.side.cv.housing || flag.labor_compact || flag.tax_reformed == 1]` `→ slate`

## slate

Keln comes in alone. She has a sheet of names on the back of a conference agenda.

> **Ziara Keln:** "Our district organisers. There are people in my party who think we lost ten years waiting for a friendly minister to appoint one inspector."

> **Lara Vento:** "And you?"

> **Ziara Keln:** "I've spent three months getting a wage proposal to the floor. I intend to be there for the vote. I also know who'll be sitting in those district offices the morning after it passes."

> **Renata Salgado:** "There's a woman here who was voted off the dock committee in April."

> **Ziara Keln:** "Yes. She's the one who drew up the list."

1. **"Keep the wage talks on the calendar. There won't be a political office."** `[flag: service_declined = true]` `→ END`
2. **"The Vanguard can nominate the district officers. I'll sign the order."** `[flag: political_service = vanguard]` `[flag: path_harden += 2]` `[cv opinion +2]` `[+2 STRUCT]` `→ office`

## office

You sign both copies. Salgado initials the minute underneath her objection.

> **Darian Kesht:** "I'll bring the first appeals here on Thursday. How much of the morning do I have?"

1. **"Up to eleven. I've got the governors at eleven."** `→ END`
   ↳ > **Darian Kesht:** "I'll ask them for half past."
