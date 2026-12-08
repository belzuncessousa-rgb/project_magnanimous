---
id: institution-tobacco-vote
title: The Date in the Bill
kind: briefing
location: capital
chapter: 4
turn: 2
required: false
when: "flag.tobacco_draft_action == 'seek_support' || flag.tobacco_draft_action == 'cost_transition'"
background: president-office
---

## opening

Sollis takes a photograph out of the bill folder. The shopkeeper who wrote to her went across the street to get the whole frontage in the picture. On the back she's drawn the tobacco sign she owns and the awning below it, which belongs to her landlord. You can see a tear in the canvas.

> `[if: flag.tobacco_draft_action == 'cost_transition']` **Ana Sollis:** "Treasury's worked out what it would cost to give her a little longer. If this version passes, both changes are due to start next February. The shops would get a second notice before then."

> `[if: flag.tobacco_draft_action == 'seek_support']` **Ana Sollis:** "The benches have seen the draft. If it passes as written, both changes are due to start in December. The clerk will publish the final schedule."

> **Ana Sollis:** "I've told her to keep using the current levy notice for the cartons she wrote about. If the levy changes, I'll send her Treasury's new notice so she can check what to do with anything she still has on hand."

1. **"Submit the text to the Senate."** `[vote: tobacco_public_health]` `→ result`
2. **"Keep the current rules in force."** `[flag: tobacco_draft_action = hold]` `→ END`
   ↳ Sollis turns the photograph over.
   ↳ > **Ana Sollis:** "I'll tell her to keep using the current notice. She can tell her landlord to go ahead with the repair."

## result

`[if: flag.vote.tobacco_public_health == 'passed' && flag.constitution.veto == 'line_item']` `→ desk`

`[if: flag.vote.tobacco_public_health == 'passed' && flag.constitution.veto == 'restricted']` `→ desk-restricted`

`[if: flag.vote.tobacco_public_health == 'passed']` Sollis sets aside a copy of each notice for the shopkeeper. She underlines the date on the advertising notice and writes a note beside it. The sign comes down on that date. The landlord's awning can stay.

`[if: flag.vote.tobacco_public_health == 'failed']` The clerk reads the count. Sollis slips the photograph into her coat pocket.

> `[if: flag.vote.tobacco_public_health == 'failed']` **Ana Sollis:** "I'll telephone her from here. She can keep the sign up and use the notice she already has."

`[if: flag.vote.tobacco_public_health == 'watered']` The benches ask for a different text. The clerk leaves the commencement date blank.

> `[if: flag.vote.tobacco_public_health == 'watered']` **Ana Sollis:** "Send me the wording they want, please. I'll tell her the current notice still applies and that we haven't settled a date."

→ END

## desk-restricted

Salgado lays the Senate text beside the photograph.

> **Renata Salgado:** "Under the new clause you'd have to send the whole bill back, and the Senate could override you. If you sign it as it stands, both changes go ahead on the dates they approved."

1. **"Send the approved text for commencement."** `[flag: tobacco_signature = approved]` `→ END`
   ↳ The clerk sends the advertising notice to the shops' offices and the levy schedule to Treasury. Sollis marks the date the sign comes down on the shopkeeper's copy and circles the awning on the back of the photograph.

## desk

The clerk delivers the approved text before the signature deadline. Salgado opens it where a paper tab separates the advertising provisions from the levy.

> **Renata Salgado:** "Under the veto clause you can return the levy on its own. The advertising rules would start on the date in the bill. The Senate has until its deadline to restore the levy before the clerk publishes its final schedule."

1. **"Send the approved text for commencement."** `[flag: tobacco_signature = approved]` `→ END`
   ↳ The clerk sends both notices out for publication. Sollis marks the date the sign comes down on the shopkeeper's copy and circles the awning on the back of the photograph.
2. **"Return the levy. Leave the advertising restrictions in the bill."** `[flag: tobacco_signature = levy_returned]` `→ END`
   ↳ Treasury tells the shops to keep using the current levy notice while the Senate can act. Sollis sends the shopkeeper the advertising notice separately. She marks the date the sign comes down and writes that the awning can stay.
