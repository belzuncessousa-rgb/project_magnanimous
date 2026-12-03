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

⚙️ The middle rung of the Mondrath ladder (foreign-regional dossier, `diplomacy-mondrath-note`; merged plan 5.3: "the neighbours' letters", one sitting with Celeste Aroun). Mondrath is the archduchy across the Strait; its Chancellery writes in the name of Archduke Casimir III, who appears only by letter. Two years ago it raised the pilotage fees and wrote to the President personally (`p2-mondrath`, 3.2). What Lara answered then decides which letter arrives now (`mondrath_reply`: 0 no reply, 1 a polite acknowledgement, 2 a formal protest, 3 talks proposed with Vassel). Aroun wants no surprises in the Strait and reads every sentence for what it leaves out. Tone: archaic formality; the threat is in what the letter does not say. Chapter question: what will you build or sell for the long run? With Mondrath the long run is whether the Strait stays a customs matter.
⚙️ Three faces. Talks (`mondrath_reply == 3` and the relation not yet cold): the Chancellery finally answers the port proposal with a review date; accepting it closes the open item of `diplomacy-strait-port` (`strait_port_terms = hold_charge_agreed`). Tension (a cold relation, a nationalist president, Tekoku's status in question, the rally in Atiaiaba, or a formal protest sent at 3.2: the Chancellery that was protested at writes about Tekoku next): the Chancellery expresses its "concern for the Veldrans of Tekoku"; three answers. Courtesy (every other route): a note that only records how the last one was answered; Lara can reply or not. Warning for the Strait crisis (terminal when it ends in a standoff): on the tension face Aroun says in so many words that a public rebuke moves warships, at least one turn before any escalation.
⚙️ Flags: `mondrath_note` = assure / rebuke / acknowledged / unanswered (an unplayed scene is `unanswered`; a cold Chancellery takes offence: src/game/chapter-five.ts); `mondrath_trade = true` (the trade protocol through Ibicuí); `strait_port_terms = hold_charge_agreed`. Who answers later: the Strait meter (content/crises.json `strait_escalation`: a rebuke +2.5, no answer +1, an acknowledgement -0.5, an assurance -1, the trade protocol -1.5 more, the review date -1.5; its crisis scene `term-strait-crisis` quotes the answer given here), the National Front's meter (a cold Mondrath fills it), `party-nf-terms` (6.3), the final address's line on the neighbours, the epilogue. Compass: a public rebuke +1 IDEN; the trade protocol -1 IDEN; a quiet assurance and the courtesy answers move nothing.

## opening

Celeste Aroun has three envelopes. She puts two of them aside.

> **Celeste Aroun:** "Arenza and Veldmoor: seasonal greetings, nothing in them. This one is from the Chancellery of Mondrath, with the Archduke's seal. I have read it four times."

> `[if: flag.mondrath_reply == 0]` **Celeste Aroun:** "It opens by regretting that His Highness's letter of two years ago 'has not yet found its reply'. They kept count."

> `[if: flag.mondrath_reply == 1]` **Celeste Aroun:** "It opens by thanking you for your 'courteous acknowledgement' of two years ago. That is their word for an answer that said nothing."

> `[if: flag.mondrath_reply == 2]` **Celeste Aroun:** "It opens by recalling 'the tone of the Republic's protest'. They have not forgotten the tone."

> `[if: flag.mondrath_reply == 3]` **Celeste Aroun:** "It opens with the talks you proposed two years ago. They call them 'the conversations His Highness was pleased to entertain'."

`[if: flag.mondrath_reply == 3 && relation.mondrath > -5]` `→ talks`

`[if: relation.mondrath <= -5 || compass.IDEN >= 3 || flag.tekoku_status_talks || flag.crisis_nf_mobilization || flag.mondrath_reply == 2]` `→ tension`

→ courtesy

## talks | The Review Date

⚙️ The Chancellery answers the port proposal: it will hold the pilotage charge as it is until a joint review, on a date it names. Accepting is cheap and ties Kunasai to their calendar. Asking for an earlier date keeps the item open.

> **Celeste Aroun:** "They agree to hold the charge where it is until a joint review. They name the date: after their harvest festival, in their capital. Vassel is invited as an observer, which Vassel will dislike."

1. **"Accept their date."** `[flag: mondrath_note = acknowledged]` `[flag: strait_port_terms = hold_charge_agreed]` `[mondrath relation +1]` `[mondrath aggressiveness_rv -1]` `→ END`
   ↳ > **Celeste Aroun:** "I'll reply in their style. It takes a page to say yes."
2. **"Thank them, and ask for an earlier date in Katanaí."** `[flag: mondrath_note = acknowledged]` `→ END`
   ↳ > **Celeste Aroun:** "They will take a season to refuse politely. The charge stays where it is meanwhile, which is what we wanted."

## tension | The Veldrans of Tekoku

⚙️ The Chancellery's sentence about Tekoku. Mondrath is Veldran by language and crown, and so is much of Tekoku. Aroun reads the sentence aloud and then says what it is for. Three answers: a quiet assurance (private; the National Front will call it soft if it learns of it), a public rebuke (popular in the North and with the Front, and the Archduke's navy reads newspapers), a modest trade protocol through Ibicuí (costs influence abroad; it is the most Mondrath can be offered).

> **Celeste Aroun:** "Here is the sentence. 'His Highness follows with a kinsman's concern the condition of the Veldran people of Tekoku, and trusts that the Republic's present difficulties will not fall upon them.'"

> **Celeste Aroun:** "It asks nothing and claims nothing. It tells us that they are watching Tekoku, and it lets Atiaiaba know that someone is."

> `[if: flag.crisis_nf_mobilization]` **Celeste Aroun:** "It was written the week after the rally in the cathedral square. That is not a coincidence, and they do not mean us to think it is."

> **Celeste Aroun:** "One warning before you choose. If you answer this in public, their admiralty will answer you in the Strait. Not with a letter."

1. **"A quiet assurance: Tekoku is Kunasai's, and so is its welfare."** `[flag: mondrath_note = assure]` `[mondrath relation +1]` `[nf opinion -1]` `→ END`
   ↳ > **Celeste Aroun:** "By hand, to their chargé, no copy to the press. If it leaks, it will have leaked from their side."
2. **"A public rebuke. Tekoku needs no kinsman's concern."** `[flag: mondrath_note = rebuke]` `[mondrath relation -1]` `[mondrath aggressiveness_rv +1]` `[nf opinion +1]` `[approval +2 @ tekoku]` `[approval -1 @ ibicui]` `[+1 IDEN]` `→ END`
   ↳ > **Celeste Aroun:** "I'll draft it. I'll also ask Voss where their frigates are this week."
3. **"Offer them a modest trade protocol through Ibicuí."** `[cost: 1 EPI]` `[flag: mondrath_note = assure]` `[flag: mondrath_trade = true]` `[mondrath relation +2]` `[mondrath aggressiveness_rv -1]` `[nf opinion -1]` `[-1 IDEN]` `→ END`
   ↳ > **Celeste Aroun:** "Wool and instruments for coffee and fruit. Small. They will sign it because it lets them stop writing about Tekoku for a year."

## courtesy

⚙️ Nothing is asked. The note records the state of things: the fees are in force, the Strait is open, His Highness sends his regards. Replying costs a little time and keeps the channel warm; not replying is noticed.

> **Celeste Aroun:** "The rest is ceremony. The fees stand, the Strait is open, His Highness sends his regards to the President of the Republic. It wants an answer only in the sense that everything they send wants one."

1. **"Leave it with the others."** `[flag: mondrath_note = unanswered]` `[mondrath relation -1]` `→ END`
   ↳ > **Celeste Aroun:** "Then they will mention it in the next one."
2. **"Answer it. A page, in their style."** `[cost: 1 PT]` `[flag: mondrath_note = acknowledged]` `[mondrath relation +1]` `[aroun loyalty +1]` `→ END`
   ↳ > **Celeste Aroun:** "I'll draft it tonight. It costs us a page and saves us a paragraph next year."
