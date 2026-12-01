---
id: p2-files
title: The Names We Carry
location: capital
portraits: [salgado, voss, kesht, livia, delmar]
background: president-office
chapter: 3
turn: 3
scheduled: true
required: true
---

⚙️ The security cabinet of 3.3 (merged plan; armed-forces-files, corruption and nationalism dossiers). Livia Harvan calls it and keeps the door; Renata Salgado, General Voss and Darian Kesht sit. One meeting, three items in this scene: the families' petition (the seed of the files arc: study, statement or shelve), Salgado's complaint receipts, and Kesht's last item, Henrick Daur's invitation. The river is the next scene in the same room (`term-cartel-truce`, required, right after this one). Salgado has a conscience and a department and wants the families answered in their own names; Voss wants the officers told nothing has changed; Kesht waits. Tone: a calm, procedural room. Required: the same people meet again at 6.1 (`term-files-reckoning`) and must have taken a position here, even if the position is to leave things as they are.
⚙️ Earlier decisions answered for: how Rosa Delmar was received in January (`files_petition`: Salgado says what the office has told her since), the date Lara gave Voss in the courtyard (`files_promise_voss`), the Guard (`jaguars_defunded`: the Chief of Army Staff asks to be informed in writing), and the first budget (`initiative.anticorruption`: who reads a complaint that names a minister). Decisions and who answers for them: `files_study` / `files_statement` / `files_shelved`: Rosa Delmar and the registry at 5.1 (`term-archives`), the same cabinet at 6.1, Rosa's letter in the handover folder. `justice_referral_action` = receipt / capacity / current: the district clerk who hands a complainant a receipt, and the accountant who brings Salgado a file in chapter 4 (`institution-accountant`). No compass: these are seeds; the files decision that moves the compass is at 6.1.

## opening

Livia has called the security cabinet for the first week of November. She stands by the door with the agenda: the families' petition, the complaint offices, one item from Intelligence, and then the river, which she has kept for last.

Darian Kesht sits at the far end of the table with a closed folder and says nothing yet.

The photographs Salgado has laid on the table were taken during the annual gathering of families seeking information about relatives who disappeared under the military government. In one photograph, Rosa Delmar stands beside a young man holding a portrait of his grandfather.

General Voss examines the pictures without touching them.

> **Salgado:** The families have submitted another petition. There are records that could establish what happened to some of these people. Before we can decide what to release, I want a legal assessment of their status.

> **Voss:** And the officer corps will want to know whether the assessment is intended to reopen prosecutions.

> **Salgado:** Then we should be precise about its purpose.

→ questions

## questions

1. **"What exactly would the assessment cover?"** `[once]` `→ scope`
2. **"General, what is the military's concern?"** `[once]` `→ concern`
3. **"Have we heard from the families directly?"** `[once]` `→ families`
4. **"I understand. Let's make a decision."** `→ decision`

## scope

> **Salgado:** Classification, custody, applicable protections and the rights of the families. The law does not treat every document in the same way.

She moves a blank sheet beside the photographs.

> **Salgado:** We would submit recommendations. No document would be released simply because the study had begun.

> **Lara:** Who would give the families an answer while that was going on?

Salgado looks at the petition beside the photographs.

> **Salgado:** The office that received the request. I'll ask them what they've sent so far.

→ questions

## concern

> **Voss:** Some officers believe that opening the records would mean the government has already decided to disregard the transition agreements. Many of the people serving today were children when those agreements were signed.

> **Salgado:** The study can address those agreements. We cannot ask the families to accept an interpretation we have never examined.

Voss glances at the file but leaves it closed.

1. **"Ask the General why he wants to speak to the officers himself."** `[show if: flag.files_promise_voss]`
   ↳ > **Voss:** "You gave me a date in the courtyard. If the government's position has changed, I would like the officers to hear it from me."
   ↳ > **Salgado:** "The study can address the transition agreements. Beginning it does not itself change the rules on release."
2. **"Keep the assessment separate from any decision to release records."**
   ↳ > **Salgado:** "That is the distinction I want in the terms of reference. A study alone does not release a document."

→ questions
## families

> **Salgado:** "Mrs. Delmar asked for information about her brother. Her petition is here with the other requests."

> "What have we told her so far?"

1. **"I met her at the palace. What answer has she received?"** `[show if: flag.files_petition == 1]`
   ↳ > **Salgado:** "She appreciated being heard. The office still owes her a written account of what the registry can establish. I'll check what they can send."
2. **"What did Rosa hear from the office after you met with her?"** `[show if: flag.files_petition == 2]`
   ↳ > **Salgado:** "We've sent an acknowledgment. I'll check what the registry can establish before we promise anything further."
3. **"She could not see me that day. Has the office answered her yet?"** `[show if: flag.files_petition == 3]`
   ↳ > **Salgado:** "She wasn't able to see you that day. The petition is still here. I'll ask the office for an answer we can give her."
4. **"Has anyone answered the petition?"** `[show if: !flag.files_petition]`
   ↳ > **Salgado:** "Not yet. The request is with us. I'll ask the registry what it can establish before we reply."

→ questions
## decision

1. **"Commission an independent legal study."** `[flag: files_study = true]` `→ study`
2. **"Issue a statement acknowledging the families' right to seek answers, but defer the study."** `[flag: files_statement = true]` `→ statement`
3. **"Leave the existing arrangements in place. No new initiative."** `[flag: files_shelved = true]` `→ shelve`

## study

> **Salgado:** I will prepare the terms of reference and identify the necessary specialists.

Voss leans back.

> **Voss:** I would ask that the military be informed before any change to the handling of its records.

> **Salgado:** We can consult the institutions responsible for the archives. The conclusions must remain independent.

→ referrals

## statement

Salgado takes a note.

> **Salgado:** I can prepare a statement. It will not settle the legal questions, but the families deserve an accurate account of what we intend to do.

→ referrals

## shelve

Salgado looks at the photographs for a moment.

> **Salgado:** I will respond to the petition. I cannot promise the families that the question will disappear.

Voss gives a small nod.

→ referrals

## referrals | Where the Complaints Go

⚙️ Second item (formerly the separate scene `institution-justice-referrals`). Salgado brings the form a district office uses when it sends Justice a complaint. With the anti-corruption department staffed, she wants the same answer given whoever the complaint names; without it, a clerk can only say which office has the file. Three instructions, none of them urgent; keeping the current ones is a complete answer.

> **Livia Harvan:** "Second item. Renata."

Salgado puts a printed form beside the petition. It is the one a district office uses when it sends Justice a complaint.

> `[if: flag.initiative.anticorruption]` **Renata Salgado:** "The new staff can examine material under the current rules. I want the clerk to give the same answer whether the complaint names a minister or someone in a district office."

> `[if: !flag.initiative.anticorruption]` **Renata Salgado:** "Complaints still come through these offices. A clerk here can confirm which office received a file and which office can decide what follows."

1. **"Keep the current instructions."** `[flag: justice_referral_action = current]`
   ↳ Salgado takes the form back.
2. **"Ask the registry to give every complainant a receipt with a contact office."** `[flag: justice_referral_action = receipt]`
   ↳ Salgado marks the existing form where the contact information goes.
3. **"Show me which files the current offices can review this month."** `[flag: justice_referral_action = capacity]`
   ↳ > **Renata Salgado:** "I'll ask for the numbers and any deadlines the receiving offices have already set."

## invitation | An Invitation

⚙️ Kesht's last item before the river. He is a member of the National Front and a minister of this government, and Senator Daur asked through him. The meeting itself is on the map in Atiaiaba (`party-nf-solano`); here it is only passed on, and nothing is decided. When the meeting has already happened, Kesht reports in one line what the Front made of it.

> **Livia Harvan:** "Darian has something that is not on my agenda."

> `[if: !done.party-nf-solano]` **Darian Kesht:** "Senator Daur asked me to pass on an invitation. The Front would like to receive you at its office in Atiaiaba, with Edvar Solano present. He asked through me because he did not want to ask through the Vice President."

> `[if: !done.party-nf-solano]` **Livia Harvan:** "It is on the way to the Strawberry factory. I will not put it in the diary unless you tell me to."

> `[if: done.party-nf-solano && flag.nf_channel == 'refused']` **Darian Kesht:** "A word on Atiaiaba, since I carried the invitation. Edvar Solano has quoted your refusal at every meeting since. His halls are fuller."

> `[if: done.party-nf-solano && flag.nf_channel != 'refused']` **Darian Kesht:** "A word on Atiaiaba, since I carried the invitation. Senator Daur has told his bench the door is open. He has not told them how wide."

→ close

## close

Salgado leaves the photographs on the table beside the petition.

> `[if: flag.files_study]` **Renata Salgado:** "The registry can acknowledge the petition today. The study will examine the law. It cannot promise that the records are there."

> `[if: flag.files_statement]` **Renata Salgado:** "The statement can recognize the families' request. The registry still owes Rosa an answer in her own name."

> `[if: flag.files_shelved]` **Renata Salgado:** "I'll ask the registry to tell the families which office has the petition. It can't give them a date for a search nobody has authorized."

> **Voss:** "What should I tell the officers who asked whether this meeting changes the rules?"

> **Lara Vento:** "Tell them the rules are still in force. If the cabinet changes them, I'll send your office the decision in writing."

> `[if: compass.FORCE <= -3 || flag.jaguars_defunded]` **Voss:** "One more thing. General Cazal, the Chief of Army Staff, has asked to be kept informed of this cabinet's decisions in writing. I told him I would pass it on."

Salgado gives the clerk the petition and asks her to keep the receipt with it, so the families have a reference for the next reply.

> **Livia Harvan:** "That leaves the river. Darian has brought a map."

1. **Go on to the last item.** `→ END`
