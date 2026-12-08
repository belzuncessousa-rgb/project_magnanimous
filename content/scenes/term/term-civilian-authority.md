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

The chief of staff hands you a copy of the statement that went to the broadcaster. A second copy lies open on the table.

> `[if: !flag.cazal_retired]` **Livia Harvan:** "General Cazal signed it with four other officers. It names someone to act in your place. The Senate clerk has sent no such notice."

> `[if: flag.cazal_retired]` **Livia Harvan:** "Six colonels signed it. General Cazal has retired and his name isn't here. They say they've appointed someone to take your place. I've had no such notice from the Senate clerk."

> **Aldric Voss:** "My office did not authorize this. I can send the legislature the position of the ministry."

1. **"Ask the legislature to assemble."** `[flag: authority_response = senate]` `→ response`
2. **"Give the clerk the official responses we have."** `[flag: authority_response = record]` `→ response`

## response

`[if: (opinion.opp >= 2) + (opinion.pm >= 3) + (!flag.voss_resigned && loyalty.voss >= 1) + (flag.cazal_retired == true) + (approval >= 48) + (flag.authority_response == 'senate' && opinion.opp >= 0) >= 3]` `[flag: authority_survived = true]` `[if: flag.authority_survived]` `[approval +5 @ all]` `[if: flag.authority_survived]` `[approval_rv +2 @ all]` The telephones in the outer office begin to ring, one after another.

`[if: flag.authority_survived]` `→ survived`

→ installed

## survived

⚙️ The government holds. Must convey: it held because people chose to sit, to stay in barracks, to answer the telephone; and the army comes out of it lighter. Back to the map and the ordinary calendar.

> **Clerk:** "The Senate's agreed to sit. As soon as the presiding officer tells me what they've decided, I'll let the civil offices know."

> `[if: !flag.voss_resigned && loyalty.voss >= 1]` **Aldric Voss:** "I sent the ministry's instruction under my own name. I've had confirmation that the commands are observing it."

> **Caio Mertens:** "They offered me your chair an hour ago. I told them the Senate fills that chair, and the Senate is sitting."

`[armed_forces capacity_rv -15]` `[armed_forces opinion +2]` `[approval +3 @ all]` `[media opinion +1]` By evening the broadcaster has read the withdrawal. The clerk calls from the chamber to ask which of tomorrow's papers he should put back on the order sheet.

→ END

## installed

⚙️ The coup's own epilogue opening. Must convey: the ministries stopped answering; the Senate, not the generals, fills the chair, and it is Mertens, who did not want it. No detail of force. This is where the route ends before `term-epilogue`.

> `[flag: term_ending = coup]` **Clerk:** "The ministries have stopped taking instructions from this office. I have their replies and the time they took effect."

> **Livia Harvan:** "The Senate is sitting. It will not recognise the council. It will swear in the Vice President this afternoon, and the council has said it can accept that."

> **Caio Mertens:** "I told them in the corridor I wouldn't take the chair from the council. I'll take the oath in the chamber. The clerk is keeping the election date on the calendar."

→ image

## image

⚙️ One closing image. Lara leaves by the side gate of the palace she entered by the front doors (1.1). Nobody stops her and nobody salutes.

A car is waiting at the side gate. The guard on duty opens it, as he has every evening, and looks at the ground while you pass.

From the street you can see the balcony where you gave the first speech. Someone has already closed its shutters.

1. **Get into the car**

→ END
