---
id: diplomacy-strawberry-reply
title: "The Market-Access Reply"
kind: briefing
location: capital
required: false
background: president-office
portraits: [aroun, works, kaval]
chapter: 7
turn: 2
when: "flag.market_access_instruction == 'offered' || flag.market_access_instruction == 'counter' || flag.market_access_instruction == 'sever'"
---

## opening

Aroun opens the Federation's reply beside the draft she sent. Works has brought the dates for his next orders. The Education minister keeps the university papers in a separate folder.

> `[if: flag.market_access_instruction == 'offered']` **Celeste Aroun:** "Their trade ministry confirms the twelve-month handset pilot with no reciprocal exemption. The two legislatures still have to approve that text before the governments can sign."

> `[if: flag.market_access_instruction == 'counter']` **Celeste Aroun:** "They accept the six-month phase-in and want the review in the twelfth month. The exemption still runs one way. Their original offer is still open if you want to send it to the legislatures."

> `[if: flag.market_access_instruction == 'sever']` **Celeste Aroun:** "They've withdrawn the handset pilot. They've sent a separate text on university exchanges and technical training. Both education ministries still have to confirm how many places they can pay for."

> **Martin Works:** "I've got suppliers waiting for orders this week. I'll tell them to price them under the duties we have today."

1. **"Circulate the matching pilot text for legislative approval."** `[show if: flag.market_access_instruction == 'offered']` `[flag: market_access_reply = legislate]`
   ↳ Aroun sends the same draft to both legislative offices. Works folds his list and puts it away.
2. **"Send the original pilot for legislative approval."** `[show if: flag.market_access_instruction == 'counter']` `[flag: market_access_reply = original]`
   ↳ Aroun takes out the original twelve-month schedule and asks the embassy to check its approval timetable.
3. **"Go back on reciprocity before circulating any text."** `[show if: flag.market_access_instruction == 'counter']` `[flag: market_access_reply = reciprocity]`
   ↳ Aroun asks for a reciprocal exemption for the same finished handsets, on the same dates.
4. **"Send the exchanges and training text to the education ministries."** `[show if: flag.market_access_instruction == 'sever']` `[flag: market_access_reply = training_review]`
   ↳ The Education minister clips a request for the number of funded places to the draft.
5. **"Close these talks."** `[flag: market_access_reply = close]`
   ↳ Aroun tells the Federation that Kunasai will proceed under the current rules.
