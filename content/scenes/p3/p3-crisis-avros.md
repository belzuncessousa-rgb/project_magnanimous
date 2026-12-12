---
id: p3-crisis-avros
chapter: 3
title: The Avros File
kind: crisis
location: capital
token: crisis
portraits: [salgado, avros, livia]
openingCast: []
background: president-office
---

## opening

`[if: !flag.salgado_resigned]` Renata Salgado asks to see you alone before your first appointment. She brings a copy of the department's request to the Senate. `[room: salgado]`

`[if: flag.salgado_resigned]` The acting Justice minister asks to see you alone before your first appointment and brings a copy of the department's request to the Senate.

> `[if: !flag.salgado_resigned]` **Renata Salgado:** "The Anti-Corruption Department has asked the Senate to lift Pelan Avros's immunity. It found payments through his cousin's company linked to eleven contracts in Mognagna over six years. The file names two OPP senators and a Corvel director as well. The Senate still has to hear the request."

> `[if: flag.salgado_resigned]` **Acting Justice Minister:** "The department has asked the Senate to lift Pelan Avros's immunity. The request cites a series of contract payments in Mognagna through his cousin's company. The Senate hasn't heard the case yet."

> `[if: !flag.salgado_resigned]` **Renata Salgado:** "The department made the request on its own authority. I need to tell you before we talk to the bench. If the government trades the vote to protect Avros, I'll resign."

> `[if: flag.lara_offer_from != 'corvel' && (flag.lara_offer == 'accepted' || flag.lara_offer == 'care') && !flag.salgado_resigned]` **Renata Salgado:** "There's a transfer out of the cousin's account from last December. The investigators haven't identified the recipient. If the Senate lifts immunity, they'll ask for the rest of the accounts."

> `[if: flag.lara_offer_from != 'corvel' && (flag.lara_offer == 'accepted' || flag.lara_offer == 'care') && flag.salgado_resigned]` **Acting Justice Minister:** "The file records a transfer from the cousin's account last December. The department doesn't have the recipient's name. If immunity is lifted, it will seek the full accounts."

> **Lara Vento:** "Let's ask the chief of staff to join us for the Senate count."

The minister sets the file aside. When the chief of staff comes in, she takes the chair next to the door and opens her voting list. `[room: livia]`

→ questions

## questions

1. **"How solid is the evidence?"** `[once]` `→ questions`
   ↳ `[if: !flag.salgado_resigned]` > **Renata Salgado:** "Bank records, the company's accounts and two witnesses. Together they're enough to put the request to the Senate. The case against Avros still has to be proved."
   ↳ `[if: flag.salgado_resigned]` > **Acting Justice Minister:** "The request cites bank records, company accounts and two witness statements. The department is asking to continue the case."
2. **"What does this do to the bench?"** `[once]` `→ questions`
   ↳ > **Livia Harvan:** "Two of our senators rang me before breakfast to ask who'd take the chair if Avros goes. When I asked how they meant to vote, both of them said they'd like to hear from you first."
3. **"Did the envelope in January have anything to do with this?"** `[show if: flag.avros_envelope >= 1]` `[once]` `→ questions`
   ↳ `[if: flag.avros_envelope == 1 && !flag.envelope_asked && !flag.salgado_resigned]` > **Renata Salgado:** "The three contracts in that envelope were where we started. I asked for the originals after we opened it in January."
   ↳ `[if: flag.avros_envelope == 1 && flag.envelope_asked && !flag.salgado_resigned]` > **Renata Salgado:** "After the budget, when we opened it, I asked for the originals of the three contracts it named. The investigators followed the payments from there."
   ↳ `[if: flag.avros_envelope == 1 && !flag.envelope_asked && flag.salgado_resigned]` > **Acting Justice Minister:** "The register says Ms Salgado opened it in January. The investigators requested the original contracts after that."
   ↳ `[if: flag.avros_envelope == 1 && flag.envelope_asked && flag.salgado_resigned]` > **Acting Justice Minister:** "The register says Ms Salgado opened it after the budget. The investigators requested the original contracts after that."
   ↳ `[if: flag.avros_envelope == 2 && !flag.salgado_resigned]` > **Renata Salgado:** "It stayed sealed in my custody. The investigators started with copies of contracts they obtained separately."
   ↳ `[if: flag.avros_envelope == 2 && flag.salgado_resigned]` > **Acting Justice Minister:** "The envelope remained sealed at Justice. The department obtained the contracts separately."
   ↳ `[if: flag.avros_envelope == 3 && !flag.salgado_resigned]` > **Renata Salgado:** "You took it unopened. That's in my register. The department found the contracts without using it."
   ↳ `[if: flag.avros_envelope == 3 && flag.salgado_resigned]` > **Acting Justice Minister:** "Minister Salgado logged it as transferred to your custody. The department didn't use it for the request."
4. **"Here is the government's position."** `→ decide`

## decide

1. **"The PM will vote to lift his immunity. Nobody is above the law."** `[salgado loyalty +3]` `[pm opinion -4]` `[avros loyalty -6]` `[ca opinion +2]` `[media opinion +2]` `[approval +3 @ all]` `[flag: avros_outcome = 1]` `[flag: avros_charged = true]` `[flag: path_hold += 2]` `[-1 STRUCT]`
   ↳ > **Livia Harvan:** "I'll take the instruction to the bench before the sitting."
   ↳ The Senate lifts Avros's immunity. The department files its charges. When the sitting ends, his office asks for an appointment with you.
2. **"The government takes no position. Congress decides."** `[salgado loyalty -1]` `[pm opinion -1]` `[flag: avros_outcome = 2]`
   ↳ `[if: !flag.salgado_resigned]` > **Renata Salgado:** "My count has him keeping immunity if the government leaves the bench to vote as it likes."
   ↳ `[if: flag.salgado_resigned]` > **Acting Justice Minister:** "I'll tell the department to expect the vote without a government instruction."
   ↳ The clerk sends the result after the sitting. The Senate keeps his immunity by six votes.
3. **"Ask Avros to resign as bench leader, quietly, in exchange for the vote failing."** `[salgado loyalty -6]` `[pm opinion +1]` `[avros loyalty +1]` `[flag: avros_outcome = 3]` `[flag: salgado_resigned = true]` `[flag: corruption += 2]` `[flag: voice += 1]` `[flag: path_corrupt += 1]`
   ↳ Avros steps down as bench leader, and the vote to lift his immunity fails. The clerk files the bench's instructions with Justice's written objection. By the time the clerk enters the result, Salgado's letter of resignation is on file. Anyone asking how Justice advised the government can read its objection beside the vote.

## close

1. **End the meeting** `[flag: seen_crisis_avros = true]`

→ END
