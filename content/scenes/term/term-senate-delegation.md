---
id: term-senate-delegation
title: The Delegation from the Senate
kind: crisis
location: capital
token: congress
required: true
order: -16
when: "turnIndex >= flag.legitimacy_warned_turn + 1"
chief_of_staff: true
portraits: [mertens, avros, livia]
openingCast: [mertens, livia]
background: president-office
---

⚙️ The legitimacy ending (endings dossier NEW 3; merged plan 6.1 and draft 2 section B). A clean but failing government is asked by its own coalition to step aside before the campaign. It comes only after Mertens warned her alone, a turn earlier at least (`term-senate-warning`, `legitimacy_warned`). Mertens carries the request as Vice President; Pelan Avros stands beside him for the Popular Movement (the bench clerk, if Avros fell in the scandal). Mertens says plainly that he does not want her office. Tone: quiet, humiliating, dignified. The ending is a choice: refusing continues the term.
⚙️ Earlier decisions answered for: whatever filled the meter, named once by the person who lived with it (Avros for the budget and the street, Mertens for the benches).
⚙️ Decision: `delegation_answer` = refused / programme / resigned. Refusing costs her standing with the two rivals' voters (`popularity.nf`, `popularity.cp`) and is counted at the nomination (8.1) and by Solano and Lucas at the forum (8.2). A programme the coalition can sign is paid for now, in favours and money. Resigning writes `term_ending = 'resigned'` with `resignation_reason = 'delegation'` (the hearing's resignation writes `hearing`); the scene then carries its own closing lines, and `term-epilogue` follows. No compass movement: this is a bill, not a direction.

## opening

They come at eleven. Mertens pulls a chair out for the clerk and waits for you to sit.

> **Caio Mertens:** "I’m afraid the numbers haven’t moved, Madam President. I’ve brought the delegation we spoke about."

> `[if: !flag.crisis_avros]` **Pelan Avros:** "Have you seen the leaflets they’re handing out in my districts? They’ve taken your name off them. I only found out when somebody put one through my door." `[room: avros]`

> `[if: flag.crisis_avros]` **Livia Harvan:** "The Popular Movement's bench sent its clerk. He brought the letter the senators asked him to read."

> **Caio Mertens:** "The coalition asks you to step aside before the campaign opens. The Senate would swear me in to finish the term, and the parties would choose their candidates freely. Lara, they asked me to read that to you. I meant what I said the other day. I don’t want your job."

→ answer

## answer

1. **"I will not resign. Tell them to bring a case if they have one."** `[flag: delegation_answer = refused]` `[flag: path_harden += 1]` `[nf capacity_rv +4]` `[cp capacity_rv +4]` `[pm opinion -1]` `→ stays`
   ↳ > **Caio Mertens:** "I'll tell them in those words. The letter asks you to resign. The clerk hasn't brought a motion or a case number."
2. **"Give me a programme they can sign, and I'll sign it with them."** `[cost: 2 IPI, 6 FC]` `[flag: delegation_answer = programme]` `[opp opinion +2]` `[pm opinion +1]` `→ stays`
   ↳ > **Caio Mertens:** "Put the work for the districts on the first page and the 6.0 beside it. I'll take it to the benches to sign and give the clerks a copy for the next sitting."
3. **"I'll sign the resignation."** `[flag: delegation_answer = resigned]` `[flag: term_ending = resigned]` `[flag: resignation_reason = delegation]` `[flag: ending_free_to_travel = true]` `[flag: ending_private_contact_available = true]` `→ resigned`

## stays

The delegation leaves as it came. Mertens is the last out, and stops at the door.

> `[if: flag.delegation_answer == 'refused']` **Caio Mertens:** "I'll read your answer to them when the benches meet."

> `[if: flag.delegation_answer == 'programme']` **Caio Mertens:** "I'll bring you their copy when it's signed. Keep this one for Treasury."

→ END

## resigned

⚙️ The resignation's own closing lines: the Senate swears Mertens in, in the chamber and not in the palace; Lara leaves as a private citizen, free to go where she likes. No reproach from anyone.

> **Caio Mertens:** "They’re swearing me in over at the chamber. Take as long as you need here, Lara."

> **Livia Harvan:** "The clerk will record the hour. I've asked for the car at the front doors, not the side gate. You came in that way."

1. **Sign the notice**

→ END
