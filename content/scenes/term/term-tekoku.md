---
id: term-tekoku
title: "The Queue in Tekoku"
kind: briefing
location: tekoku
required: false
scheduled: true
background: president-office
portraits: [daur]
openingCast: []
chapter: 5
turn: 2
---

⚙️ The registry queue in Atiaiaba (nationalism dossier: services, not identity). Tekoku is the northern state: Veldran heritage, the university, the National Front's base. Its grievance is money and authority, and this is what that looks like at a counter: people sent back to an old office by notices nobody corrected. A registry clerk asks for staff to keep the offices open for the applications that piled up. Chapter question: what will you build or sell for the long run? The small answer: whether the federal state is present in the North on an ordinary Tuesday. Tone: a clerk who has explained this many times.
⚙️ Earlier decisions answered for, in the clerk's lines: the constitutional sitting (`constitution.authority`: with state authority the office answers to Atiaiaba now, and the clerk says who signs her hours), the rally if it has happened (`crisis_nf_mobilization`, `nf_rally_response`: what the queue says about it). Flags: `tekoku_intake` = true / existing, read by the Clarion's 5.2 item on the queue (`n52-clarion-queue-staffed`, `n52-clarion-queue-old`); `region-tekoku-library` (6.2) opens once this scene is played. Compass: none marked. Keeping the offices open is a +1 WELF decision by rights, but it is the answer the calibrated routes take by default; it is listed for the next calibration (_COMPASS-COVERAGE.md).

⚙️ Lived, not reported (author, 2 December 2026, night; nationalism dossier, "Tekoku's own scenes are clerks and queues"). The same stop, the same two decisions and the same flags, rewritten as a room with people in it. Functional skeleton: plain working text for ChatGPT and the author. Lara stands in the registry hall of Atiaiaba. The clerk conducts. A man in the queue has a birth certificate written in Veldran that the old office keeps sending back; he is the grievance as one person and asks for nothing but his pension card. Henrick Daur, the National Front's bench leader, is here because the Front keeps a folding table on the pavement where its volunteers fill in federal forms: the party doing the state's small work in the North, on an ordinary Tuesday. No private life is given to anyone.
⚙️ Three rooms by what was said in the Atiaiaba office in the first autumn (`nf_channel`, `party-nf-solano`). Worked with the Front (`tekoku` / `open`): Daur comes inside, is at ease, knows the queue by name and offers his volunteers under the clerk's stamp (the third option, only here). Opposed it (`refused`; the later value `declined` is written only from 6.3 and cannot hold here, so the gates do not read it): Daur stays at his table and answers through the open door; the man in the queue will not say who filled in his form. Never met (unset): nobody from the Front speaks to her and the clerk has to tell her whose table it is. The prose should bring out that the queue is polite in all three and that only the first room is glad to see her.
⚙️ The third option writes `tekoku_intake = front`: the queue moves at no cost to the Treasury and the Front is thanked for it at the counter. It does not raise the Front's popularity (author's rule of 1 December, applied on 3 December: only an open refusal raises it); the Front's opinion of her rises by one. Readers: the Clarion at 5.2 (`n52-clarion-queue-front`), one resident at the Tekoku stop (`term-campaign-tekoku`, 8.2). No compass move is marked on it, for the reason given above for the first option; a calibration may give it +1 IDEN.

## opening

Atiaiaba's registry has four counters. Two are open. At the door, a man reads an address aloud from a notice while the people behind him try to get a look at it.

A registry clerk has been sent to meet you. She has a ring of keys in one hand and a stack of printed notices in the other.

> **Registry clerk:** "That's the address of the old office. It closed when we moved the files here. People go there, find the door locked, then get back here after we've called their number."

> `[if: flag.constitution.authority == 'state']` **Registry clerk:** "Since the new rule the office answers to the state government. The hours are signed in Atiaiaba now. The money for them still comes from you."

She stops beside an old man near the front of the queue. He holds a folder against his chest with both arms.

> **Registry clerk:** "This is his fourth Tuesday here. Would you mind showing the President what you showed me?"

> **Man in the queue:** "It’s my birth certificate. The parish used to do them all in Veldran. See where it says I have to get the translation stamped? I took the bus over there this morning. The place was locked."

> **Man in the queue:** "I want my pension card. I am not asking for anything else."

Outside the open door there is a folding table on the pavement. Three people sit at it, filling in forms for those who are waiting. A printed card on the table has the National Front's name on it.

`[if: flag.nf_channel == 'tekoku' || flag.nf_channel == 'open']` Henrick Daur gets up from the table and comes in. He shakes the clerk's hand first and calls the old man by his name. `[room: daur]`

> `[if: flag.nf_channel == 'tekoku' || flag.nf_channel == 'open']` **Henrick Daur:** "Madam President. When we talked about working together in Tekoku, this was the sort of thing I had in mind. My volunteers have filled in ninety forms this morning. The people who brought them still have to wait for a clerk to check them."

> `[if: flag.nf_channel == 'refused']` **Registry clerk:** "That is Senator Daur at the table. He comes on Tuesdays. I have not asked him to leave, because the forms he sends in are filled in correctly."

> `[if: flag.nf_channel == 'refused']` **Henrick Daur:** "You told us you would oppose the Front in every state, Madam President. This is the state. I am on the pavement, which is municipal, filling in your forms."

> `[if: flag.nf_channel == 'refused']` **Man in the queue:** "Somebody helped me with the form. I would rather not say who, with everyone listening."

> `[if: !flag.nf_channel]` **Registry clerk:** "That's the National Front's table. Senator Daur sits there on Tuesdays. When someone asks them to approve a form, they send the person back to our queue."

> `[if: !flag.nf_channel]` **Man in the queue:** "The young woman at the table did my form. She did not ask me how I vote. Nobody from the capital has asked me anything at all."

> `[if: flag.crisis_nf_mobilization && flag.nf_rally_response == 'answered']` **Registry clerk:** "People in the queue talk about the day you came to the square. Then they ask me whether anything you discussed there can pay for longer hours."

> `[if: flag.crisis_nf_mobilization && flag.nf_rally_response != 'answered']` **Registry clerk:** "Half of this queue was in the cathedral square this winter. They are polite to me. They say the capital only counts the North when it votes."

> **Registry clerk:** "I'll replace the notices either way. With more staff, I can open the other counters and put a translator at one of them. With the same two open, this gentleman will still need an appointment."

1. **"Keep the offices open for additional applications."** `[cost: 8 FC]` `[flag: tekoku_intake = true]` `[household +8 @ tekoku]`
   ↳ > **Registry clerk:** "I'll ask for two more clerks and a translator. I'll print the hours once they've confirmed when they can start."
   ↳ The old man puts the certificate back in the folder. He keeps his place in the queue.
2. **"Use the current office and correct the notices."** `[flag: tekoku_intake = existing]`
   ↳ The clerk takes the old notice from the door. She writes the correct address on the copy on her clipboard.
   ↳ > **Man in the queue:** "Then I'll come back on Tuesday. I can tell my son which bus to put me on."
3. **"Senator Daur, bring your table inside. Your volunteers fill in the forms and the clerk stamps them."** `[show if: flag.nf_channel == 'tekoku' || flag.nf_channel == 'open']` `[flag: tekoku_intake = front]` `[household +4 @ tekoku]` `[nf opinion +1]`
   ↳ > **Henrick Daur:** "Inside, under the Republic's arms. I'll have the card on the table turned round, so that it can be read from the queue."
   ↳ > **Registry clerk:** "I'll show them where to send people once the forms are filled in. My staff will still check the documents and sign the approvals."
