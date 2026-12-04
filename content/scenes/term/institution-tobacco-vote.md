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

Sollis takes a photograph out of the bill folder. The shopkeeper who wrote to her has gone across the street to get the whole frontage in the picture. On the back she's sketched the tobacco sign that belongs to her and the awning underneath that belongs to her landlord. There's a tear in the canvas.

> `[if: flag.tobacco_draft_action == 'cost_transition']` **Ana Sollis:** "Treasury has returned the longer transition. The shops get a second notice before the rule changes. We can put that version to the Senate."

> `[if: flag.tobacco_draft_action == 'seek_support']` **Ana Sollis:** "The benches have seen the text. If you send it to the floor, the clerk will publish the effective date with the return."

1. **"Submit the text to the Senate."** `[vote: tobacco_public_health]` `→ result`
2. **"Keep the current rules in force."** `[flag: tobacco_draft_action = hold]` `→ END`
   ↳ Sollis turns the photograph over. "I can at least give her an answer about the awning. She's been putting off getting the tear mended."

## result

`[if: flag.vote.tobacco_public_health == 'passed' && flag.constitution.veto == 'line_item']` `→ desk`

`[if: flag.vote.tobacco_public_health == 'passed' && flag.constitution.veto == 'restricted']` `→ desk-restricted`

`[if: flag.vote.tobacco_public_health == 'passed']` Sollis copies out the two commencement clauses for the shopkeeper. On the advertising notice she underlines the date. The woman can leave the awning up when the sign comes down.

`[if: flag.vote.tobacco_public_health == 'failed']` The clerk reads the count. Sollis slips the photograph into her coat pocket. "I'll telephone her from here. There's no sense letting her learn it from the tobacco salesman."

`[if: flag.vote.tobacco_public_health == 'watered']` The benches will take a different text. The clerk leaves the commencement date blank. Sollis asks for the proposed wording so she can tell the shopkeeper what the benches have actually offered.

→ END

## desk-restricted

⚙️ Restricted veto in force (`constitution.veto == 'restricted'`): Lara cannot return the levy, and the Senate could override any return. One line from Salgado, one signature. Flat, procedural.

> **Renata Salgado:** "Under the new clause you cannot return the levy on its own, and the Senate can override a returned bill. The text goes to commencement as the Senate approved it."

1. **"Send the approved text for commencement."** `[flag: tobacco_signature = approved]` `→ END`
   ↳ The clerk passes both commencement clauses to the shops' offices and Treasury.

## desk

The clerk delivers the Senate's approved text before the signature deadline. The advertising rule and the tobacco levy have separate commencement clauses.

> **Renata Salgado:** "The levy is a separate line under the veto provision. You can return it without reopening the restrictions on advertising. The Senate will have a chance to restore the levy before the clerk publishes the final schedule."

1. **"Send the approved text for commencement."** `[flag: tobacco_signature = approved]` `→ END`
   ↳ The clerk passes both commencement clauses to the shops' offices and Treasury.
2. **"Return the levy. Leave the advertising restrictions in the bill."** `[flag: tobacco_signature = levy_returned]` `→ END`
   ↳ Treasury tells the shops to keep using the current levy schedule until the Senate's deadline. The clerk sends the advertising provisions to Dara on their own.
