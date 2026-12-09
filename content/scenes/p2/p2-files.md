---
id: p2-files
title: The Names We Carry
location: capital
portraits: [salgado, voss, kesht, livia, delmar]
openingCast: [salgado, voss, kesht, livia]
background: president-office
chapter: 3
turn: 3
scheduled: true
required: true
---

⚙️ The security cabinet of 3.3 (merged plan; armed-forces-files, corruption and nationalism dossiers). Livia Harvan calls it and keeps the door; Renata Salgado, General Voss and Darian Kesht sit. One meeting, three items in this scene: the families' petition (the seed of the files arc: study, statement or shelve), Salgado's complaint receipts, and Kesht's last item, Henrick Daur's invitation. The river is the next scene in the same room (`term-cartel-truce`, required, right after this one). Salgado has a conscience and a department and wants the families answered in their own names; Voss wants the officers told nothing has changed; Kesht waits. Tone: a calm, procedural room. Required: the same people meet again at 6.1 (`term-files-reckoning`) and must have taken a position here, even if the position is to leave things as they are.
⚙️ Earlier decisions answered for: how Rosa Delmar was received in January (`files_petition`: Salgado says what the office has told her since), the date Lara gave Voss in the courtyard (`files_promise_voss`), the Guard (`jaguars_defunded`: the Chief of Army Staff asks to be informed in writing), and the first budget (`initiative.anticorruption`: who reads a complaint that names a minister). Decisions and who answers for them: `files_study` / `files_statement` / `files_shelved`: Rosa Delmar and the registry at 5.1 (`term-archives`), the same cabinet at 6.1, Rosa's letter in the handover folder. `justice_referral_action` = receipt / capacity / current: the district clerk who hands a complainant a receipt, and the accountant who brings Salgado a file in chapter 4 (`institution-accountant`). No compass: these are seeds; the files decision that moves the compass is at 6.1.

## opening

Livia has called the security cabinet for November. She waits by the door until the others have taken their seats. At the top of her agenda is a petition from the Families of the Disappeared. The complaint offices and the river are further down the page.

Darian Kesht sits at the far end of the table with a closed folder and says nothing yet.

The Justice minister sets out photographs from the families' annual gathering. They have come to ask about relatives who disappeared under the military government. In one photograph Rosa Delmar stands beside a young man holding a portrait of his grandfather. Livia waits while the photographs go round the table.

Salgado turns one of them over. There are a few lines in blue ink on the back.

> **Renata Salgado:** "Mrs Delmar asked me to read you this."

She takes off her glasses and holds the photograph closer.

> **Renata Salgado:** "‘My brother had a bad leg. The morning they took him he was wearing the brace. If you have a list of men who went to the infirmary, would you please look there too? I've put his name both ways on the back.’"

You can see two spellings of the surname below the message.

> **Livia Harvan:** "Before we discuss what the government can do, I'd like Justice to tell us what the families have asked for."

> **Renata Salgado:** "They've renewed the petition asking us to open the archives. Some of the records could establish what happened to the people in these photographs. I want a legal assessment of which records can be searched and who has the authority to release them."

The Defense minister looks at the photograph nearest the edge of the table.

> **Aldric Voss:** "The officer corps will ask whether you intend to reopen prosecutions. They'll ask me before they've seen what you're proposing."

> **Renata Salgado:** "Then we should be precise about its purpose."

→ questions

## questions

1. **"What exactly would the assessment cover?"** `[once]` `→ scope`
2. **"General, what is the military's concern?"** `[once]` `→ concern`
3. **"Have we heard from the families directly?"** `[once]` `→ families`
4. **"I understand. Let's make a decision."** `→ decision`

## scope

> **Renata Salgado:** "Which offices hold the records, what the Amnesty Act protects, and what a family can ask for. A register of people brought into a barracks and an officer's service file may be held under different rules."

The Justice minister moves a blank sheet beside the photographs.

> **Renata Salgado:** "The study can tell us what the law allows. Any search and any release would each need their own authority."

> **Lara Vento:** "Who would give the families an answer while that was going on?"

> **Renata Salgado:** "The registry. I'll ask them what they've already sent and who's supposed to write next."

→ questions

## concern

> **Lara Vento:** "And if a family only wants a date and a place? Is that a question I can take back to them?"

> **Aldric Voss:** "I'd welcome that question. I can't promise you every colonel who sees his name in a duty book will hear it that way. The officers ask whether the government still intends to keep the transition agreements. Some of the service chiefs were in uniform when those were signed. When I tell them the rules still stand, they ask whether they've been asked for a view on changing them."

> **Renata Salgado:** "The study can address those agreements. Some families have gone to the same office for years. We ought to be able to tell them what the law requires that office to do."

The Defense minister looks up from the photograph.

1. **"Ask the General why he wants to speak to the officers himself."** `[show if: flag.files_promise_voss]`
   ↳ > **Aldric Voss:** "You told me in the courtyard that nothing would open this year. I told the chiefs exactly that. When we get to January, they'll ask again. I'd like to give them the government's answer myself."
   ↳ > **Renata Salgado:** "A study can begin under the rules we have now. Whatever it recommends, a release would take a separate decision."
2. **"Keep the assessment separate from any decision to release records."**
   ↳ > **Renata Salgado:** "I'll write that into the terms if we commission the study. The people who hold the records will still have to follow their current rules."

→ questions
## families

> **Renata Salgado:** "Mrs. Delmar asked for information about her brother. Her petition is here with the other requests."

> **Lara Vento:** "What have we told her so far?"

1. **"I met her at the palace. What answer has she received?"** `[show if: flag.files_petition == 1]`
   ↳ > **Renata Salgado:** "She wrote back to say she was glad you'd seen her. She still wants an answer about her brother. I'll check what the registry can put in writing."
2. **"What did Rosa hear after Justice met with her?"** `[show if: flag.files_petition == 2]`
   ↳ > **Renata Salgado:** "Justice sent an acknowledgment after the meeting. She has the reference number. The office hasn't told her which records can be searched."
3. **"She could not see me that day. Has the office answered her yet?"** `[show if: flag.files_petition == 3]`
   ↳ > **Renata Salgado:** "The office took the petition that day. She wrote afterwards asking for another appointment. I'll have the registry confirm what it holds in her name."
4. **"Has anyone answered the petition?"** `[show if: !flag.files_petition]`
   ↳ > **Renata Salgado:** "The request was filed before we took office. The registry has it. I'll ask for a copy of its correspondence so we know exactly what the families have been told."

→ questions
## decision

1. **"Commission an independent legal study."** `[flag: files_study = true]` `→ study`
2. **"Issue a statement acknowledging the families' right to seek answers, but defer the study."** `[flag: files_statement = true]` `→ statement`
3. **"Leave the existing arrangements in place. No new initiative."** `[flag: files_shelved = true]` `→ shelve`

## study

The Justice minister writes down the instruction.

> **Renata Salgado:** "I'll draw up the terms and ask for specialists from outside the offices that hold the records. I'll have the registry tell the families what the study will cover."

> **Aldric Voss:** "I would ask that the military be informed before any change to the handling of its records."

> **Renata Salgado:** "The specialists can speak to Defense about what it holds. They'll submit their findings independently."

→ referrals

## statement

The Justice minister turns to a fresh page.

> **Renata Salgado:** "I'll prepare a statement that recognises the families' right to seek answers. It can go to the papers. The registry will still need to write to Rosa Delmar about her petition."

→ referrals

## shelve

The Justice minister puts the photographs back beside the petition.

> **Renata Salgado:** "I'll ask the registry to reply under the existing rules. The families should have the name of the office holding their request."

The Defense minister gives a small nod.

→ referrals

## referrals | Where the Complaints Go

⚙️ Second item (formerly the separate scene `institution-justice-referrals`). Salgado brings the form a district office uses when it sends Justice a complaint. With the anti-corruption department staffed, she wants the same answer given whoever the complaint names; without it, a clerk can only say which office has the file. Three instructions, none of them urgent; keeping the current ones is a complete answer.

> **Livia Harvan:** "Second item. The district complaint offices."

The Justice minister puts a printed form beside the petition. It is the one a district office uses when it sends Justice a complaint.

> `[if: flag.initiative.anticorruption]` **Renata Salgado:** "The new staff can examine material under the current rules. I want the clerk to give the same answer whether the complaint names a minister or someone in a district office."

> `[if: !flag.initiative.anticorruption]` **Renata Salgado:** "Complaints still come through these offices. A clerk here can confirm which office received a file and which office can decide what follows."

1. **"Keep the current instructions."** `[flag: justice_referral_action = current]`
   ↳ The minister takes the form back.
2. **"Ask the registry to give every complainant a receipt with a contact office."** `[flag: justice_referral_action = receipt]`
   ↳ The minister marks the existing form where the contact information goes.
3. **"Show me which files the current offices can review this month."** `[flag: justice_referral_action = capacity]`
   ↳ > **Renata Salgado:** "I'll ask for the numbers and any deadlines the receiving offices have already set."

## invitation | An Invitation

⚙️ Kesht's last item before the river. He is a member of the National Front and a minister of this government, and Senator Daur asked through him. The meeting itself is on the map in Atiaiaba (`party-nf-solano`); here it is only passed on, and nothing is decided. When the meeting has already happened, Kesht reports in one line what the Front made of it.

> **Livia Harvan:** "Darian has something that is not on my agenda."

> `[if: !done.party-nf-solano]` **Darian Kesht:** "Senator Daur asked me to pass on an invitation. The Front would like to receive you at its office in Atiaiaba, with Edvar Solano present. He asked through me because he did not want to ask through the Vice President."

> `[if: !done.party-nf-solano]` **Livia Harvan:** "It is on the way to the Strawberry factory. I will not put it in the diary unless you tell me to."

> `[if: done.party-nf-solano && flag.nf_channel == 'refused']` **Darian Kesht:** "A word on Atiaiaba, since I carried the invitation. Edvar Solano has quoted your refusal at every meeting since. His halls are fuller."

> `[if: done.party-nf-solano && flag.nf_channel != 'refused']` **Darian Kesht:** "A word on Atiaiaba, since I carried the invitation. Senator Daur has told his bench the door is open. Several of them have already asked me when you're coming."

→ close

## close

The clerk gathers the photographs and waits for the petition.

> `[if: flag.files_study]` **Renata Salgado:** "The registry can acknowledge the petition today. The study will examine the law. It cannot promise that the records are there."

> `[if: flag.files_statement]` **Renata Salgado:** "The statement can recognize the families' request. The registry still owes Rosa an answer in her own name."

> `[if: flag.files_shelved]` **Renata Salgado:** "I'll ask the registry to tell the families which office has the petition. It can't give them a date for a search nobody has authorized."

> **Voss:** "What should I tell the officers who asked whether this meeting changes the rules?"

> **Lara Vento:** "Tell them the rules are still in force. If the cabinet changes them, I'll send your office the decision in writing."

> `[if: compass.FORCE <= -3 || flag.jaguars_defunded]` **Voss:** "One more thing. General Cazal, the Chief of Army Staff, has asked to be kept informed of this cabinet's decisions in writing. I told him I would pass it on."

The Justice minister gives the clerk the petition and asks her to keep the receipt with it, so the families have a reference for the next reply.

> **Livia Harvan:** "That leaves the river. Darian has brought a map."

1. **Go on to the last item.** `→ END`
