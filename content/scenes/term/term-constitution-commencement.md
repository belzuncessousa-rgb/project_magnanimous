---
id: term-constitution-commencement
title: "The Seat Schedule"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.pec_passed || flag.lessa_motion_due || flag.crisis_impasse || flag.pec_withdrawn"
background: congress-office
portraits: [livia, arturo, gaciarez]
chapter: 5
turn: 1
---

⚙️ What the constitutional sitting left in force, seen from the Senate clerk's office, then one governor on the telephone by branch. Short and administrative, with one human voice per branch. The effects of commencement are applied by the engine whether or not this scene is played (src/game/term.ts); the only decision here is the transfer safeguard (`transfer_safeguard`, read by the per-chapter drift in term.ts) or, when the current schedule was confirmed, whether Lessa gets a reply (`lessa_unanswered`). Branch by `constitution.representation`: population (Governor Arturo Trembolo of Tapira), output (Governor Gaciarez of Ibira), equal (confirmed by a passed package), unset (nothing passed).

## opening

The Senate clerk keeps the seat schedule in a flat drawer. Livia has asked him to take it out.

> `[if: flag.constitution.representation == 'population' || flag.constitution.representation == 'output']` **Senate clerk:** "The new schedule is registered. I have the old one underneath, for the archive."

> `[if: flag.constitution.representation == 'equal']` **Senate clerk:** "The schedule is the one you know. Twenty seats for each state, confirmed by the vote."

> `[if: !flag.constitution.representation]` **Senate clerk:** "Nothing has been registered. The schedule is the one you know, and the file on it is still open."

> `[if: flag.constitution.authority == 'state']` **Livia Harvan:** "The authority clause is in force as well. The first route was signed over to a state office this week."

> `[if: flag.impasse_outcome == 7]` **Senate clerk:** "The court has the objections to the regulations. It has given no date."

> `[if: flag.impasse_outcome == 5]` **Livia Harvan:** "The regional fund is in the statute book beside it. The first payments have gone out."

`[if: flag.constitution.representation == 'population']` `→ population`

`[if: flag.constitution.representation == 'output']` `→ output`

`[if: flag.constitution.representation == 'equal']` `→ confirmed`

→ open

## population

⚙️ Schedule by population in force. The clerk reads who gains and who loses in seats. Governor Arturo Trembolo of Tapira is on the telephone: his state went from twenty seats to eleven. Angry, exact about money. Porper does not call: Mognagna gained.

> **Senate clerk:** "Ibicuí thirty-five. Mognagna twenty-five. Tekoku eighteen. Tapira eleven. Ibira eleven."

> **Livia Harvan:** "Governor Trembolo is on the line from Tapira. He has asked twice."

> **Arturo Trembolo:** "Madam President. Tapira had twenty senators last month and has eleven now. The federal money for our roads was decided by those twenty. I want to know who decides it now."

→ safeguard

## output

⚙️ Schedule by output (GDP) in force. The clerk reads the seats. Governor Gaciarez of Ibira is on the telephone: four senators. Quiet, not pleading.

> **Senate clerk:** "Ibicuí forty-eight. Tapira twenty. Tekoku nineteen. Mognagna nine. Ibira four."

> **Livia Harvan:** "Governor Gaciarez is on the line from Ibira."

> **Marcia Gaciarez:** "Ibira will have four senators. I counted the committees. We cannot sit on all of them. Tell me what happens to the transfers when nobody from Ibira is in the room."

→ safeguard

## safeguard

⚙️ The one decision: write transfer safeguards into the regulations (costs influence; the losing states keep their federal money) or apply the schedule as written (their Conditions of Living slip a little every chapter unless equalization is in the constitution).

> `[if: flag.constitution.finance == 'equalization']` **Livia Harvan:** "The equalization clause already protects the payments. A safeguard in the regulations would say it twice."

1. **"Write transfer safeguards into the regulations."** `[cost: 1 IPI]` `[flag: transfer_safeguard = true]` `→ END`
   ↳ > **Livia Harvan:** "I'll have Treasury draft it. The states that gained seats will ask why the old shares are frozen."
2. **"Apply the schedule as written."** `[flag: transfer_safeguard = false]` `→ END`
   ↳ > **Livia Harvan:** "Then the money follows the seats. It will take a year to show."

## confirmed

⚙️ The current schedule confirmed by a passed package. Lessa's office has sent the seat table back with a note. Reply or not. `lessa_unanswered` reader still to build: the Ibicuí campaign stop (`term-campaign-ibicui`).

> **Livia Harvan:** "Senator Lessa's office returned the seat table this morning. There is a note on it. 'For the President's records, since nothing in it has changed.'"

1. **"Send her a reply."** `[cost: 1 PT]` `[lessa loyalty +1]` `→ END`
   ↳ > **Livia Harvan:** "I'll draft it. She will read it for a date."
2. **"No reply."** `[flag: lessa_unanswered = true]` `→ END`
   ↳ The clerk puts the table back in the drawer.

## open

⚙️ Nothing passed: the old schedule and an open file. Acknowledge only.

> `[if: flag.pec_passed]` **Livia Harvan:** "The package is in force without a seat clause. The sponsors will say the question was never answered."

> `[if: !flag.pec_passed]` **Livia Harvan:** "The sponsors can refile at the next constitutional sitting. They have told the clerk they will."

1. **"Thank the clerk."** `→ END`
