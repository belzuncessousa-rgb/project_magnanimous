---
id: diplomacy-mondrath-note
title: "The Neighbours' Letters"
kind: briefing
location: strait
token: foreign
required: false
background: president-office
portraits: [aroun, casimir]
chapter: 5
turn: 3
---

## opening

`[if: flag.intel.lead.strait_escalation && !flag.strait_outcome]` A folded page from Foreign Intelligence comes with the note. Two shipping agents in Mondrath have started quoting a second price for the passage, good for forty-eight hours only.

> `[if: flag.intel.lead.strait_escalation && !flag.strait_outcome]` **Celeste Aroun:** "The agents think the charge will go up. Our consul asked them separately. They both asked what we meant to say about Tekoku. I'd answer before the quotes expire."

Celeste Aroun brings three letters to your office. She sets the greetings from Arenza and Veldmoor to one side. The third bears the seal of Archduke Casimir III. Aroun has clipped a copy of the original pilotage notice to it.

> **Celeste Aroun:** "The Chancellery has written to the governments that use the Strait. The copy for you starts with the letter about pilotage."

> `[if: flag.mondrath_reply == 0]` **Celeste Aroun:** "They regret that His Highness's letter 'has not yet found its reply'. They've supplied the date and the embassy's delivery number."

> `[if: flag.mondrath_reply == 1]` **Celeste Aroun:** "They thank you for your 'courteous acknowledgement'. I brought our copy. We acknowledged receipt, which is all the record shows."

> `[if: flag.mondrath_reply == 2]` **Celeste Aroun:** "They refer to 'the tone of the Republic's protest'. They leave out our request to be consulted."

> `[if: flag.mondrath_reply == 3 && done.diplomacy-strait-port]` **Celeste Aroun:** "They refer to the talks you proposed with Vassel and to the preliminary meeting with their delegate at Katanaí."

> `[if: flag.mondrath_reply == 3 && !done.diplomacy-strait-port]` **Celeste Aroun:** "They refer to the talks you proposed with Vassel. You didn't meet their delegate at Katanaí, so they're picking up the original invitation."

`[if: flag.mondrath_reply == 3 && relation.mondrath > -5]` `→ talks`

`[if: relation.mondrath <= -5 || compass.IDEN >= 3 || flag.tekoku_status_talks || flag.crisis_nf_mobilization || flag.mondrath_reply == 2]` `→ tension`

→ courtesy

## talks | The Review Date

> `[if: flag.strait_port_terms == 'hold_charge_proposed']` **Celeste Aroun:** "This is their answer to the request we sent back with the delegate. They are willing to hold the rate until we sit down to review it."

> `[if: flag.strait_port_terms != 'hold_charge_proposed']` **Celeste Aroun:** "They now offer a joint review of the rate, with the charge held at its present level until then."

Aroun opens the letter at the second page and shows you the proposed date.

> **Celeste Aroun:** "After the harvest festival, in their capital. They've offered Vassel an observer's seat. The September increase is already in the rate we'd be asking them to hold. What it costs after the review is still up for discussion."

1. **"Accept their date."** `[flag: mondrath_note = acknowledged]` `[flag: strait_port_terms = hold_charge_agreed]` `[mondrath relation +1]` `[mondrath aggressiveness_rv -1]` `→ END`
   ↳ > **Celeste Aroun:** "I'll confirm the date and the rate that stays in force until then. I'll send a copy to the port authority so it can tell the carriers."
2. **"Thank them, and ask for an earlier date in Katanaí."** `[flag: mondrath_note = acknowledged]` `→ END`
   ↳ > **Celeste Aroun:** "I'll send an earlier date and offer the room at the port. The carriers should use the published rate while we wait for their reply."

## tension | The Veldrans of Tekoku

Aroun reads the next paragraph aloud.

> **Celeste Aroun:** "'His Highness follows with a kinsman's concern the condition of the Veldran people of Tekoku, and trusts that the Republic's present difficulties will not fall upon them.'"

> **Celeste Aroun:** "The rest of the note is about the Strait. This paragraph tells us what the Archduke is following in Tekoku. People in Atiaiaba will hear that he called them kin if the Chancellery releases the letter."

> `[if: flag.crisis_nf_mobilization]` **Celeste Aroun:** "Look at the date. A week after the rally in the cathedral square. This is the first letter since then."

> **Celeste Aroun:** "A public rebuke will reach the Archduke's admiralty as well as his Chancellery. Be prepared for them to answer with a show of force in the Strait."

1. **"A quiet assurance: Tekoku is Kunasai's, and so is its welfare."** `[flag: mondrath_note = assure]` `[mondrath relation +1]` `[nf opinion -1]` `→ END`
   ↳ > **Celeste Aroun:** "I'll deliver it by hand to their chargé. I'll keep the reply out of our statement to the press."
2. **"A public rebuke. Tekoku needs no kinsman's concern."** `[flag: mondrath_note = rebuke]` `[mondrath relation -1]` `[mondrath aggressiveness_rv +1]` `[nf opinion +1]` `[approval +2 @ tekoku]` `[approval -1 @ ibicui]` `[+1 IDEN]` `→ END`
   ↳ > **Celeste Aroun:** "I'll give the press the same text I send to the Chancellery. I'll ask Voss to keep us informed if the admiralty responds."
3. **"Offer them a modest trade protocol through Ibicuí."** `[cost: 1 EPI]` `[flag: mondrath_note = assure]` `[flag: mondrath_trade = true]` `[mondrath relation +2]` `[mondrath aggressiveness_rv -1]` `[nf opinion -1]` `[-1 IDEN]` `→ END`
   ↳ > **Celeste Aroun:** "I'll ask the trade office for a short schedule. We can start with wool and instruments coming in, and coffee and fruit going out. That gives the Chancellery something it can take up now."

## courtesy

> **Celeste Aroun:** "The Strait is open and the published fees stand. The final paragraph offers His Highness's regards to the President of the Republic. There's no proposal for us to consider."

1. **"Leave it with the others."** `[flag: mondrath_note = unanswered]` `[mondrath relation -1]` `→ END`
   ↳ Aroun puts the letter back in its envelope and leaves it with the other two.
2. **"Answer it. A page, in their style."** `[cost: 1 PT]` `[flag: mondrath_note = acknowledged]` `[mondrath relation +1]` `[aroun loyalty +1]` `→ END`
   ↳ > **Celeste Aroun:** "I'll draft it tonight. We can return his regards and acknowledge receipt of the note."
