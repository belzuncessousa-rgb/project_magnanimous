---
id: term-files-reckoning
title: The Sergeant's Ledger
kind: briefing
location: capital
token: security
required: true
scheduled: true
chief_of_staff: true
portraits: [salgado, voss, kesht, livia]
background: president-office
chapter: 6
turn: 1
---

⚙️ The files come due (armed-forces dossier N1; merged plan 6.1, draft 2 section D). Same room and same people as the security cabinet of 3.3 (`p2-files`): Salgado, Voss, Kesht, with Livia at the door. It plays once on every route. Two openings. The leak (registers still closed): the Katanaí Voice prints pages of a retired sergeant's duty ledger from Sugar Bay, with names, dates and a unit; one name is Rosa Delmar's brother. The backlash (registers opened at 5.2): the reading room is open, a named colonel has given an interview and General Cazal has spoken at a graduation; Voss resigned with the release, so the acting minister sits in his chair. Tone: papers on a table, everybody choosing words; the first meeting where nobody is sure what the others will do. Art: placeholder background for the small cabinet room.
⚙️ What each person wants. Salgado wants the law applied and will not sign a silence. Voss wants the officer corps left out of the newspapers and knows the ledger is real. Kesht has had the ledger for years and offers the tidy version. Livia counts what each answer costs in the Senate. Rosa Delmar wants one name read aloud.
⚙️ Earlier decisions answered for here: how Rosa was received at 1.2 (`files_petition`: in person, through Salgado, or asked to be patient), Lara's word to Voss at 1.2 (`files_promise_voss`), what the cabinet decided at 3.3 (`files_study`, `files_statement`, `files_shelved`, or no position if that sitting never took one), the registry order of 5.2 (`archive_military_registers_open`).
⚙️ Decision: `files_outcome` = opened / compact / curated / sealed / waiting. Who answers for it later: General Cazal, in the barracks warning of 6.2 or 6.3 (the one barracks meter reads the outcome); Rosa at 7.2 (`term-families-close`); the election in Mognagna and the epilogue. `curated` exists only here, and only for a president who kept Kesht's informants in place and his loyalty: it is the corruption road used as a tool (`curated_release` is the hook the case of 7.3 can find). Compass: opening the registers -1 FORCE; sealing and hunting the leak +1 FORCE; the others move nothing. The first option is the non-committal one.
⚙️ When Salgado's department has opened a file touching the presidency (corruption dossier, `institution-salgado-own-file`), she stays behind after the others leave. That beat keeps its own gate, is hers alone, and is the only place in the term where she can resign over it (`salgado_resigned`). The acting minister never inherits it.

## opening

The chief of staff has called the security cabinet back to the room where it heard the families' petition. She leaves a copy of today's papers at each place and waits until the door is closed.

`[if: !flag.archive_military_registers_open]` On top is the Katanaí Voice. It has printed six pages of a duty ledger kept by a sergeant at the Sugar Bay barracks during the military government. Alongside each name are a date and the unit that signed for the prisoner.

> `[if: !flag.archive_military_registers_open]` **Renata Salgado:** "Forty-one names. One of them is Elio Delmar. He is Rosa Delmar's brother."

> `[if: !flag.archive_military_registers_open]` **Aldric Voss:** "The officers' clubs are calling it a plot. The Clarion calls it a forgery. I have seen ledgers like it. It is probably real, and I will not say that outside this room."

`[if: flag.archive_military_registers_open]` The registrar has sent the cabinet the reading room's report. The two registers you ordered released are still on its tables. The Justice minister opens the report at a letter of complaint from Defense.

> `[if: flag.archive_military_registers_open]` **Renata Salgado:** "A colonel named in the second register gave an interview after the reading room opened. General Cazal spoke at the academy graduation. He said honour is not for sale."

> `[if: flag.archive_military_registers_open]` **Aldric Voss:** "The service chiefs used to come to Defense every week. Since General Voss left, they've been sending their adjutants. I asked them to put their objections in writing. This is what they've sent."

> `[if: flag.files_promise_voss && !flag.voss_resigned]` **Aldric Voss:** "You gave me your word for the first year. When the chiefs asked about the second, I had to tell them exactly where your promise ended."

> `[if: flag.files_petition == 1]` **Renata Salgado:** "You received Rosa Delmar yourself in the anteroom. When she called Justice this morning she asked for you by name."

> `[if: flag.files_petition == 2]` **Renata Salgado:** "When you sent the Justice Minister to meet the families, you promised to write to them. Rosa Delmar asked this morning if you would put her brother's name in your own hand."

> `[if: flag.files_petition == 3]` **Renata Salgado:** "In your first year we asked the families to be patient. Rosa Delmar says they have been."

> `[if: flag.files_study && !flag.archive_military_registers_open]` **Renata Salgado:** "The legal study says that the cleared registers can be opened under the Amnesty Act as it stands. An individual file would still go through the registry."

> `[if: flag.files_study && flag.archive_military_registers_open]` **Renata Salgado:** "The authority for inspection covers the two registers on the tables. Requests for individual files still go through the registry."

> `[if: flag.files_statement]` **Renata Salgado:** "We never commissioned the study. The families have been quoting our own statement back to us."

> `[if: flag.files_shelved && !flag.voss_resigned]` **Aldric Voss:** "Last time we discussed this, we agreed to keep the rules as they were. I'd still prefer that."

> `[if: !flag.files_study && !flag.files_statement && !flag.files_shelved && !flag.archive_military_registers_open]` **Renata Salgado:** "This cabinet has yet to take a position on the petition. The registry has its number and the addresses to write to. We still owe it an instruction."

⚙️ The registry's three small decisions of chapter 5 come back here, one line each, from the person who lived with it (armed-forces dossier, review round 2): the family meeting Lara asked the registry about (`archive_reply == 'meeting'`, `term-archives`), the replies made traceable (`archive_search_reply == 'traceable'`, `institution-archive-reply`), and the military registers left under their rules (`archive_military_release_held`).

> `[if: flag.archive_reply == 'meeting']` **Renata Salgado:** "The registry held the meeting you asked about. The families brought a list of names, with spellings and dates where they knew them. The registrar has put it with their requests."

> `[if: flag.archive_search_reply == 'traceable']` **Renata Salgado:** "Each reply carries an office and a reference number, as you instructed. The families have been comparing the letters. They can tell us which offices still owe them a reply."

> `[if: flag.archive_military_release_held && !flag.archive_military_registers_open]` **Aldric Voss:** "Defense told the service chiefs that the registers would stay under the existing rules. They've asked if that decision still stands after what the Voice printed."

> `[if: !flag.archive_military_registers_open]` **Darian Kesht:** "My service has had copies of that ledger for a long time. There are others. I can tell you what is in them before anyone prints it."

> `[if: flag.archive_military_registers_open]` **Darian Kesht:** "The clubs have circulated the colonel's interview. There are copies outside the reading room this morning. The families have asked the staff to keep the entrance clear."

→ questions

## questions

⚙️ Information only. Each person says what they want and what they will not do.

1. **"What does the law let us do?"** `[once]` `→ questions`
   ↳ `[if: !flag.archive_military_registers_open]` > **Renata Salgado:** "The government can open the cleared registers. They give names, dates and places of burial where those were recorded. The Amnesty Act still bars prosecutions."
   ↳ `[if: flag.archive_military_registers_open]` > **Renata Salgado:** "The two registers can stay open under the existing order. The board hasn't cleared the service files. We can ask the registrar to tell families which office can answer a request for one."
2. **"What will the barracks do?"** `[once]` `→ questions`
   ↳ `[if: !flag.archive_military_registers_open]` > **Aldric Voss:** "The service chiefs are waiting to hear what you intend to confirm. General Cazal hasn't told Defense what he plans to do. I can take him the decision when we've made it."
   ↳ `[if: flag.archive_military_registers_open]` > **Aldric Voss:** "General Cazal has spoken through the academy. If he's called here, he can tell you in person whether his objections are to the inspection order or to what the paper printed from the registers."
3. **"Darian, what are you offering?"** `[once]` `→ questions`
   ↳ `[if: !flag.archive_military_registers_open]` > **Darian Kesht:** "My service can prepare a box of copies. We can include the entries that tell the families where people were held. I would leave out the pages that show which officers signed them in."
   ↳ `[if: flag.archive_military_registers_open]` > **Darian Kesht:** "I can tell you which clubs sent people to the reading room. The registrar says the staff have kept the queues moving so far."
4. **"What does the Senate make of it?"** `[once]` `→ questions`
   ↳ `[if: !flag.archive_military_registers_open]` > **Livia Harvan:** "The Vanguard wants the registers open. The Front wants the leak found. The other benches have asked for the government's position before they decide what to say."
   ↳ `[if: flag.archive_military_registers_open]` > **Livia Harvan:** "The Vanguard asked us to keep the room open. The Front wants Defense heard in the Senate. If you invite Cazal here, I'd tell the benches what he's been asked to discuss."
5. **"I've heard enough to decide."** `→ decision`

## decision | The Files

⚙️ One decision. Every option costs something on both sides. Locked options are hidden: the compact needs Voss still in office and either his loyalty or an army that carries weight; the curated release needs Kesht's informants kept in place (2.1), his loyalty and Voss in office.

1. **"We say nothing this week. Keep the room as it is."** `[flag: files_outcome = waiting]` `→ waiting`
2. **"Confirm the ledger and open the cleared registers now."** `[show if: !flag.archive_military_registers_open]` `[flag: files_outcome = opened]` `[approval_rv +2 @ ibicui, tekoku, mognagna]` `[approval_rv -2 @ tapira]` `[-1 FORCE]` `[armed_forces opinion_rv -2]` `[cazal loyalty_rv -2]` `[voss loyalty -2]` `[salgado loyalty +2]` `[cv opinion +1]` `[nf opinion -1]` `[approval +2 @ mognagna]` `→ opened`
3. **"The reading room stays open. General Cazal can come and tell me what he objects to."** `[show if: flag.archive_military_registers_open]` `[flag: files_outcome = opened]` `[approval_rv +2 @ ibicui, tekoku, mognagna]` `[approval_rv -2 @ tapira]` `[flag: barracks_answer = summoned]` `[-1 FORCE]` `[salgado loyalty +1]` `[cv opinion +1]` `→ opened`
4. **"Truth without trials. The fates and the graves are opened; the officers' names stay sealed."** `[show if: !flag.voss_resigned && (loyalty.voss >= 1 || capacity.armed_forces >= 70)]` `[cost: 1 PT]` `[flag: files_outcome = compact]` `[approval_rv +2 @ mognagna]` `[salgado loyalty -2]` `[voss loyalty +1]` `[cv opinion -1]` `[approval +1 @ mognagna]` `→ compact`
5. **"Darian, prepare the release."** `[show if: flag.informants == 2 && loyalty.kesht >= 2 && !flag.voss_resigned]` `[flag: files_outcome = curated]` `[flag: curated_release = true]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[flag: voice += 1]` `[kesht loyalty +1]` `[salgado loyalty -1]` `→ curated`
6. **"The registers are sealed. Find out who gave the ledger to the Voice."** `[show if: !flag.archive_military_registers_open]` `[flag: files_outcome = sealed]` `[+1 FORCE]` `[voss loyalty +2]` `[salgado loyalty -2]` `[cv opinion -2]` `[media opinion -1]` `[approval_rv -2 @ mognagna]` `[flag: path_harden += 1]` `→ sealed`

## waiting

> `[if: !flag.archive_military_registers_open]` **Renata Salgado:** "The registry can answer individual letters. When it gets a question about the ledger, it will still have only the existing rules to cite."

> `[if: !flag.archive_military_registers_open]` **Aldric Voss:** "I'll tell the chiefs the cabinet made no change. They'll ask what we make of the pages in the paper."

> `[if: flag.archive_military_registers_open]` **Renata Salgado:** "The reading room will keep its hours and both registers will stay on the tables. The registrar will still have to answer families who ask about the other files."

> `[if: flag.archive_military_registers_open]` **Aldric Voss:** "I'll tell the chiefs that the inspection order stands. I'll keep their letter on file."

→ rosa

## opened

> `[if: !flag.archive_military_registers_open]` **Renata Salgado:** "I'll send the order for the two registers and the government's confirmation of the ledger. The registrar can give the families the date when the room is ready."

> `[if: !flag.archive_military_registers_open && !flag.voss_resigned]` **Aldric Voss:** "I'll stay until the registers are on the tables. You'll need another minister to speak to the chiefs after that."

> `[if: flag.archive_military_registers_open]` **Renata Salgado:** "I'll tell the registrar to keep the two volumes available. The existing order is enough."

> `[if: flag.archive_military_registers_open && flag.barracks_answer == 'summoned']` **Livia Harvan:** "I'll send General Cazal an invitation with the current inspection order. I'll ask him to bring the objections he wants answered."

→ rosa

## compact

> **Aldric Voss:** "I can take that to General Cazal. The families can learn what happened and where people were buried. The officers' names stay sealed. He'll want those terms in writing."

> **Renata Salgado:** "A family will learn where a man is buried and never who put him there. I will carry it out. I want it recorded that I asked for more."

→ rosa

## curated

> **Darian Kesht:** "A box will reach the registry within the month. It will look complete."

> **Renata Salgado:** "I would like to see the inventory before it leaves your service."

> **Darian Kesht:** "You will see the inventory that goes with the box."

The Justice minister leaves the inventory request with the clerk. Kesht keeps his folder closed.

→ rosa

## sealed

> **Aldric Voss:** "Thank you. I'll tell the service chiefs today."

> **Renata Salgado:** "I'll give the registry the instruction. The families will have the same reference numbers when they write again, and the offices still owe them a reply."

→ rosa

## rosa | The Families

⚙️ Rosa Delmar, short. She is told by telephone what was decided, in Livia's office next door, and gives one answer. No speech. `term-families-close` (7.2) is where she and Lara meet again.

The chief of staff calls Rosa Delmar from the next room. She leaves the door open and puts the call on speaker.

> `[if: flag.files_outcome == 'opened' && !flag.archive_military_registers_open]` **Rosa Delmar:** "I'll be there when the doors open. I'll bring my mother's glasses. She always said she would read it herself."

> `[if: flag.files_outcome == 'opened' && flag.archive_military_registers_open]` **Rosa Delmar:** "I'll go back, then. I found the date in the second register. I want to see what it gives for the place."

> `[if: flag.files_outcome == 'compact']` **Rosa Delmar:** "Then I'll come and find out where he's buried. Will you tell the President I still want to know who took him there?"

> `[if: flag.files_outcome == 'curated']` **Rosa Delmar:** "Did you say the whole box? Please thank her for me. Would you tell her yourself?"

> `[if: flag.files_outcome == 'sealed']` **Rosa Delmar:** "Then we will stand outside on Thursdays, as we did before she was elected. She knows where to find us."

> `[if: flag.files_outcome == 'waiting' && !flag.archive_military_registers_open]` **Rosa Delmar:** "I was hoping I'd have something to tell the others this time. I'll let them know we're still waiting."

> `[if: flag.files_outcome == 'waiting' && flag.archive_military_registers_open]` **Rosa Delmar:** "We'll keep going to the room. Can the registrar tell us where to ask for the files that are still closed? Some of us have got as far as a date."

`[if: flag.anticorruption_formed && !flag.salgado_resigned && (flag.lara_benefit > 0 || flag.corruption >= 3 || flag.accountant_review == 'receipt' || flag.celia_priority_decision == 1 || flag.port_service_terms == 'preference' || flag.port_accounts == 'selective' || flag.port_accounts == 'bargain')]` `→ own-file`

→ close

## own-file | Her Own Department

`[if: flag.constitution.immunity == 'president' || flag.constitution.immunity == 'both']` `→ referral`

⚙️ Salgado stays behind (corruption dossier). Shown only when her Anti-Corruption Department exists, she is still minister, and a decision of Lara's own has reached it (`lara_benefit`, government corruption, the accountant's receipt, the priority asked for Celia, or the presidential towage instructions). She names the decision, not its conclusion. Tone: formal and personal at once; two former colleagues. Decision: `own_file` = cooperate / pending / suppressed, read by the case at 7.3 (`term-case`), the press and the epilogue. Asking her to wait, or folding the department, is her red line: she resigns here and nowhere else (`salgado_resigned`), and from then on every scene has an acting Justice minister. The first option keeps her.

The others leave. Salgado stays in her chair and takes a thin folder out of the larger one.

> **Renata Salgado:** "One more item. It isn't on the agenda because it concerns you. The department you let me create has opened a file on a decision of this office."

⚙️ The two files of this morning touch (armed-forces dossier, review round 2): the law applied to the army, then to the presidency. One line, by what Lara has just decided about the registers (`files_outcome`).

> `[if: flag.files_outcome == 'opened' || flag.files_outcome == 'compact']` **Renata Salgado:** "The investigators will be asking this office for records, just as we've asked Defense for theirs."

> `[if: flag.files_outcome == 'sealed' || flag.files_outcome == 'curated']` **Renata Salgado:** "I know you've decided to limit what people can see in the military files. I'd like you to give the department access to everything it needs in this case."

> `[if: flag.files_outcome == 'waiting']` **Renata Salgado:** "We could put off a decision on the registers. I'm afraid the investigators here are already getting ready to write to you."

> `[if: flag.lara_benefit > 0 && flag.lara_offer_from != 'corvel' && flag.lara_offer != 'care']` **Renata Salgado:** "A payment you received from a company that holds federal contracts. It belongs to a senator's cousin."

> `[if: flag.lara_benefit > 0 && flag.lara_offer_from == 'corvel' && flag.lara_offer != 'care']` **Renata Salgado:** "A payment to you from the Corvel Consortium. The department wants the letter from the director and your reply."

> `[if: flag.lara_benefit > 0 && flag.lara_offer_from != 'corvel' && flag.lara_offer == 'care']` **Renata Salgado:** "The company owned by Senator Avros's cousin paid for your mother's care. The department wants the letter authorizing that payment."

> `[if: flag.lara_benefit > 0 && flag.lara_offer_from == 'corvel' && flag.lara_offer == 'care']` **Renata Salgado:** "A director of the Corvel Consortium offered to pay for your mother's care. The department wants the letter and the bills the company paid."

> `[if: !(flag.lara_benefit > 0) && flag.celia_priority_decision == 1]` **Renata Salgado:** "A hospital place that was moved forward for your mother, on a request from this building."

> `[if: !(flag.lara_benefit > 0) && flag.celia_priority_decision != 1 && flag.accountant_review == 'receipt']` **Renata Salgado:** "An accountant brought us two payment references. We gave her a receipt. The department wants to know who decided that was as far as we would go."

> `[if: !(flag.lara_benefit > 0) && flag.celia_priority_decision != 1 && flag.accountant_review != 'receipt' && flag.corruption >= 3 && !(flag.port_service_terms == 'preference' || flag.port_accounts == 'selective' || flag.port_accounts == 'bargain')]` **Renata Salgado:** "Favours paid for votes, and papers that were filed without the page that explained them."

> `[if: flag.port_accounts == 'selective']` **Renata Salgado:** "The committee got one towage bill. The Treasury copy lists two. My investigators have asked whoever prepared the return to account for the second one."

> `[if: flag.port_accounts == 'bargain']` **Renata Salgado:** "Both standby claims were paid. The next rota came from a party office. The board secretary wants to know who gave that office the authority."

> `[if: flag.port_service_terms == 'preference' && flag.port_accounts != 'selective' && flag.port_accounts != 'bargain']` **Renata Salgado:** "East Quay got first call on the strength of a letter you signed. A pilot gave us its number. We're asking for the original and the bids available to you that day."

> **Renata Salgado:** "I thought you ought to hear it from me before the investigators start asking for records. That's as much as I can do for you, Madam President."

> `[if: flag.pec_deferred && !flag.pec_passed && !flag.lessa_second_sitting_closed && (flag.pec_immunity == 'president' || flag.pec_immunity == 'both')]` **Lara Vento:** "The clerk still has our draft. Does that affect the date on this?"

> `[if: flag.pec_deferred && !flag.pec_passed && !flag.lessa_second_sitting_closed && (flag.pec_immunity == 'president' || flag.pec_immunity == 'both')]` **Renata Salgado:** "No. I signed it this morning."

1. **"Give the department what it asks for. Keep me out of the room."** `[flag: own_file = cooperate]` `[salgado loyalty +2]` `[flag: path_hold += 1]` `[-1 STRUCT]`
   ↳ > **Renata Salgado:** "Then it will go as any file goes. Thank you."
2. **"Ask them to wait until after the election."** `[flag: own_file = pending]` `[flag: salgado_resigned = true]` `[flag: corruption += 1]` `[flag: voice += 1]` `[media opinion -1]`
   ↳ > **Renata Salgado:** "I can't ask them that, and I can't stay if you do. The file stays where it is. My letter will be on your desk tonight."
3. **"Fold the department back into the ministry."** `[flag: own_file = suppressed]` `[flag: salgado_resigned = true]` `[flag: initiative.anticorruption = false]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[ca opinion -2]` `[media opinion -2]` `[+1 STRUCT]`
   ↳ > **Renata Salgado:** "You have the authority to do that. You'll need someone else to sign for Justice. I'll clear my office by Friday."

→ close

## referral | The Date on the Referral

As the meeting breaks up, Salgado leans over and slides a single sheet across the table.

> **Renata Salgado:** "The department received a referral about you. I brought you the receipt."

> **Lara Vento:** "Just the receipt?"

> **Renata Salgado:** "That's all there is. The presidential clause was in force when it came in. We can keep the papers. We can't open a file on you while you're in office."

> **Lara Vento:** "Who else has a copy?"

> **Renata Salgado:** "Whoever sent it. I can't speak for them."

→ close

## close

`[if: flag.salgado_resigned && flag.own_file]` Salgado leaves the thin folder on the table. She takes the large one with her.

`[if: flag.own_file == 'cooperate']` Salgado puts the folder back in her case. You hold the door for her.

`[if: !flag.own_file]` The room empties in the order of rank. Kesht is last, and closes the door without a sound.

1. **Go back to your office**

→ END
