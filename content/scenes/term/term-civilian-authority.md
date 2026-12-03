---
id: term-civilian-authority
title: The Order from Command
kind: crisis
location: capital
required: true
order: -18
when: "turnIndex >= flag.barracks_warned_turn + 1"
chief_of_staff: true
defense_office: true
portraits: [livia, voss, mertens, cazal]
background: president-office
---

⚙️ The coup (armed-forces dossier; merged plan draft 2, section B). It fires from the one barracks meter and only after the warning was spoken (`barracks_warned`, a turn earlier at least; never before 6.3). General Cazal's council names an authority to act in the President's place. The scene has two ends. Survived: the legislature sits, the units stay in barracks, and the government goes back to its calendar (`authority_survived`). Not survived: `term_ending = 'coup'`, its own ending, distinct from removal by the Senate; the scene then carries its own epilogue opening (the Senate installs Mertens, so democracy does not end in this term) and one closing image, and `term-epilogue` follows as for every ending. Tone: procedural and cold; no violence is shown and nobody raises a voice.
⚙️ Who answers for what. The warning's answer comes back here: a retired Cazal cannot sign the statement (a group of colonels does, and the plotters have lost their commander); a Voss still in office and still loyal orders the units to stay where they are; the Popular Movement and the OPP either sit or do not. Lara survives when at least three of these six hold: the OPP's good opinion, her own party's, a loyal Voss in office, Cazal retired, a government the street still approves of, and a legislature she asked to assemble while the OPP was not hostile. Her own party and a session are not enough by themselves: somebody outside the palace has to stand with her. Later readers: `authority_survived` (a short rally at the ballot, the epilogue), `term_ending == 'coup'` (the epilogue opening the chapters 7 and 8 writer adds, if any).

## opening

The Chief of Staff hands you the statement the broadcaster has received. They keep their copy on the table.

> `[if: !flag.cazal_retired]` **Livia Harvan:** "It is signed by General Cazal and a council of four officers. They have named an authority to act in your place. The legislature hasn't done that."

> `[if: flag.cazal_retired]` **Livia Harvan:** "It is signed by six colonels. General Cazal's name is not on it; he no longer commands anyone. They have named an authority to act in your place. The legislature hasn't done that."

> **Aldric Voss:** "My office did not authorize this. I can send the legislature the position of the ministry."

1. **"Ask the legislature to assemble."** `[flag: authority_response = senate]` `→ response`
2. **"Give the clerk the official responses we have."** `[flag: authority_response = record]` `→ response`

## response

`[if: (opinion.opp >= 2) + (opinion.pm >= 3) + (!flag.voss_resigned && loyalty.voss >= 1) + (flag.cazal_retired == true) + (approval >= 48) + (flag.authority_response == 'senate' && opinion.opp >= 0) >= 3]` `[flag: authority_survived = true]` `[if: flag.authority_survived]` `[approval +5 @ all]` `[if: flag.authority_survived]` `[approval_rv +2 @ all]` The telephones in the outer office begin to ring, one after another.

`[if: flag.authority_survived]` `→ survived`

→ installed

## survived

⚙️ The government holds. Must convey: it held because people chose to sit, to stay in barracks, to answer the telephone; and the army comes out of it lighter. Back to the map and the ordinary calendar.

> **Clerk:** "The senators have confirmed a session. The civil offices will receive their instruction from the presiding officer."

> `[if: !flag.voss_resigned && loyalty.voss >= 1]` **Aldric Voss:** "I have ordered every unit to remain in its barracks. The order went out in my name. It was obeyed."

> **Caio Mertens:** "They offered me your chair an hour ago. I told them the Senate fills that chair, and the Senate is sitting."

`[armed_forces capacity_rv -15]` `[armed_forces opinion +2]` `[approval +3 @ all]` `[media opinion +1]` By evening the statement has been withdrawn. The officers who signed it are in their quarters, waiting to be told what happens to them.

→ END

## installed

⚙️ The coup's own epilogue opening. Must convey: the ministries stopped answering; the Senate, not the generals, fills the chair, and it is Mertens, who did not want it. No detail of force. This is where the route ends before `term-epilogue`.

> `[flag: term_ending = coup]` **Clerk:** "The ministries have stopped taking instructions from this office. I have their replies and the time they took effect."

> **Livia Harvan:** "The Senate is sitting. It will not recognise the council. It will swear in the Vice President this afternoon, and the council has said it can accept that."

> **Caio Mertens:** "I didn't ask for this and I voted against it in the corridor. I'll take the oath in the chamber, not here. Somebody has to hold the office until there is an election to give it back to."

→ image

## image

⚙️ One closing image. Lara leaves by the side gate of the palace she entered by the front doors (1.1). Nobody stops her and nobody salutes.

A car is waiting at the side gate. The guard on duty opens it, as he has every evening, and looks at the ground while you pass.

From the street you can see the balcony where you gave the first speech. Someone has already closed its shutters.

1. **Get into the car**

→ END
