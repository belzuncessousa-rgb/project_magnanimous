---
id: term-forum
title: The Question from the Other Lectern
kind: personal
location: capital
chapter: 8
turn: 2
required: false
when: "flag.campaign_active && !flag.withdrawn && !flag.campaign_stopped"
portraits: [belzens, solano, avros]
background: president-office
---

⚙️ The forum at 8.2, with the green room before it (draft 2 D "8.2" and D3; nationalism dossier N5 `party-nf-endorsement`). Two beats for the two future presidents. Edvar Solano: the two candidates of the last runoff, alone again before the cameras, as they were four years ago; what he says about his party's benches (`nf_pact`: Daur signed a paper with her, he did not) and, if the two have come to respect each other (`bond.solano >= 2`), one act of restraint: he keeps his harder speakers off Tekoku's platforms (`solano_restraint`, read at the Tekoku stop and in the epilogue; no ballot effect). Lucas Belzens: the charge he made across the table at 4.1, now in person and in public (`rival.lucas.charge`), with one sentence first when they have come to know each other (`bond.lucas >= 2`). A personal breach supersedes warmth until addressed. Keep family details off air. Earlier decisions answered for: every warm or cold choice of D3 (`bond.*`), the bench round (4.1), the Front's terms (6.3), the reading room (7.2). Later: the election-night call (8.3) and one epilogue line each.

## corridor | Before the Broadcast

`[if: !flag.lucas_workshop]` `→ green-room`

Lucas Belzens catches you outside the studio. In his trade circular the two sisters from Katanaí are holding an export award.

> **Lucas Belzens:** "Third order. Twelve new jobs, exactly as we worked it out. In June I was still telling audiences what a good living those two made. The younger one sold her half in March."

> **Lara Vento:** "Why?"

> **Lucas Belzens:** "Six o'clock deliveries. Nobody to take her boy to school. She's back doing repairs out of the van."

> `[if: flag.lucas_workshop == 'daughter']` **Lucas Belzens:** "There is a job for my daughter here now. I rang on Sunday to tell her. She asked if I missed her. I said of course I did. She said she'd been trying to get me to say that for six years."

1. **"What will you tell them next time?"** `[flag: lucas_return = account]` `→ green-room`
   ↳ > **Lucas Belzens:** "I asked her that. She wants me to tell them she's taking repairs again. I promised to give out the number."
   ↳ He turns the circular over. He has written it across the back in large figures.
2. **"Twelve jobs is worth defending. I'd use the figures."** `[flag: lucas_return = defend]` `→ green-room`
   ↳ > **Lucas Belzens:** "So would I. I can give you the pay for each one. I couldn't tell you what she used to take home."
3. **"I'll ask on air how many of those owners are still there."** `[flag: lucas_return = attack]` `[flag: lucas_breach = true]` `→ green-room`
   ↳ > **Lucas Belzens:** "She gave me permission to read out her business number. You'll have to ring her for the rest."
   ↳ He writes the number on the circular and hands it to you.
4. **"What I said about your daughter was cruel. I'm sorry."** `[show if: flag.lucas_workshop == 'insult']` `[flag: lucas_return = apology]` `[flag: lucas_breach = false]` `→ green-room`
   ↳ > **Lucas Belzens:** "It was. Thank you for saying so."
   ↳ He folds the paper twice before he speaks again.
   ↳ > **Lucas Belzens:** "My wife made me promise to get through a whole Sunday call without mentioning a vacancy. I've managed two Sundays now."

## green-room | The Green Room

`[if: flag.candidate != 'cp']` The floor manager shows you to the waiting room. Edvar Solano is by the window. He pushes his folded notes into his pocket when you come in.

⚙️ The Capital Party ticket (author's decision, 1 December 2026): Lucas Belzens is her running mate and has no lectern tonight; the third lectern is the Popular Movement's. One line from Lucas at the door, coloured by `bond.lucas`. NEUTRAL SKELETON; personal detail: author and ChatGPT.

`[if: flag.candidate == 'cp']` The Movement's candidate is still in make-up. Lucas Belzens walks you to the waiting room, where Edvar Solano has his notes out by the window. The floor manager shows Lucas the door to the audience seats.

> `[if: flag.candidate == 'cp' && flag.bond.lucas >= 2 && !flag.lucas_breach]` **Lucas Belzens:** "Answer the Movement as you answered me across the table. I will be in the front row."

> `[if: flag.candidate == 'cp' && !(flag.bond.lucas >= 2) && !flag.lucas_breach]` **Lucas Belzens:** "I will be in the front row. The ticket's answers are the ones we filed."

> `[if: flag.candidate == 'cp' && flag.lucas_breach]` **Lucas Belzens:** "I'm here for the ticket. Send any changes through the party office."

> **Edvar Solano:** "Madam President. The last time we waited in a room like this was the night of the runoff."

> `[if: flag.solano_uncle]` **Edvar Solano:** "My sister asked if you kept it to yourself. I told her you had."

> `[if: flag.solano_reading_room == 'pressed']` **Edvar Solano:** "You wanted a public statement the last time we met. I've given the producer my party's position. That's all anybody gets tonight."

> `[if: flag.solano_ten_minutes == 'cold' && !flag.solano_reading_room]` **Edvar Solano:** "You thought I'd have left politics by now. My sister has a seat in the audience. I promised her I'd ask whether you've changed your mind."

> `[if: flag.nf_pact]` **Edvar Solano:** "Daur's benches signed a paper with you. They will stand where it says. I did not sign it, and I will say so tonight. Once."

> `[if: flag.fff_endorses == 'solano']` **Edvar Solano:** "The pastors of Faith and Family have come to me. I accepted."

1. **Shake his hand and wait for the light** `[flag: forum_green = handshake]` `→ opening`
   ↳ He shakes it. Neither of you sits down.
2. **"Tekoku stays out of tonight. For both of us."** `[show if: !flag.tekoku_external_jurisdiction]` `[flag: forum_green = truce]` `[if: flag.bond.solano >= 2 && !flag.solano_breach]` `[flag: solano_restraint = true]` `→ opening`
   ↳ > `[if: flag.bond.solano >= 2 && !flag.solano_breach]` **Edvar Solano:** "I'll leave the dispute out of my opening. Some of my speakers go further than I do. They will find they are not needed in Atiaiaba this month."
   ↳ > `[if: !(flag.bond.solano >= 2) && !flag.solano_breach]` **Edvar Solano:** "Tekoku is why I am standing, Madam President. Ask me for something else."
   ↳ > `[if: flag.solano_breach]` **Edvar Solano:** "I asked you once to leave a private matter alone. You told me to take it to the papers. We'll each give our own answer tonight."
3. **"I intend to beat you on your own ground."** `[flag: forum_green = challenge]` `→ opening`
   ↳ > **Edvar Solano:** "Then the moderator had better give us both the same time."
4. **"Perhaps your sister should have talked you out of running."** `[show if: flag.solano_ten_minutes == 'cold' && !flag.solano_reading_room]` `[flag: forum_green = insult]` `[flag: solano_breach = true]` `→ opening`
   ↳ > **Edvar Solano:** "She's come a long way for this. When you see her out there, have the decency to leave her out of it."
   ↳ He asks the floor manager to let you go on ahead.
5. **"Shall I tell them whose name you were looking for?"** `[show if: flag.solano_uncle]` `[flag: forum_green = threat]` `[flag: solano_breach = true]` `→ opening`
   ↳ > **Edvar Solano:** "You don't know his name. I told you how we used to meet my mother."
   ↳ He walks over to the floor manager.
   ↳ > **Edvar Solano:** "I need a minute to call my sister. You can take it out of my opening."
6. **"I had no right to ask you to make it public. I'm sorry."** `[show if: flag.solano_reading_room == 'pressed']` `[flag: forum_green = apology]` `[flag: solano_breach = false]` `→ opening`
   ↳ > **Edvar Solano:** "Thank you. I'd still prefer you didn't ask me about it again."
   ↳ He holds the door for you when the floor manager calls.

7. **"I liked you better giving a concession speech."** `[flag: forum_green = taunt]` `[flag: solano_breach = true]` `→ opening`
   ↳ > **Edvar Solano:** "My sister kept a recording. She says it's the only speech I've ever given where I thanked everybody by name."
   ↳ He asks the floor manager to introduce you separately.

## opening

`[if: flag.lucas_return == 'attack']` During introductions you ask how many of the original owners are still at the workshop in Belzens's speech. You hold up two fingers, then fold one down.

> `[if: flag.lucas_return == 'attack' && flag.candidate != 'cp']` **Lucas Belzens:** "One. I know what all twelve employees earn. I can't tell you whether either owner is better off."

`[if: flag.lucas_return == 'attack' && flag.candidate == 'cp']` The camera finds your running mate in the front row. Lucas holds up one finger. The Movement's candidate asks the moderator to keep the camera there.

The moderator sets the clock where all three lecterns can see it. A woman in the last row is still taking off her coat when the moderator explains the lights. The first light comes on before the woman finds her seat.

> `[if: flag.candidate != 'cp']` **Lucas Belzens:** "I can find a date for the budget. The people who have written to my office for building approvals have been given a receipt and nothing else. What date are you prepared to give them?"

⚙️ The third lectern on a Capital Party run: the Movement's candidate, Pelan Avros while he leads the bench (`!avros_charged && avros_outcome != 3`), otherwise the bench's new leader (unnamed). He brings no charge the engine derives. He answers for decisions that already happened and says what the Movement got for four years of its votes: the market measures its delegates counted (`pm_market.tax`, `.veto`, `.retention`), the bench's own request left unpaid (`bench_debt.pm` with `bench_debts = broken`) and, in Avros's mouth, the day the department came for him and the government took no position (`avros_outcome == 2`). One opening question, then only the lines that apply. None of it is a factual error, so no correction is offered: she stands on the programme, answers him, or concedes.

> `[if: flag.candidate == 'cp' && !flag.avros_charged && flag.avros_outcome != 3]` **Pelan Avros:** "For four years the Movement's bench voted this President's budgets. I counted those votes myself. Tonight she stands under another party's name. What did the Movement get for them?"

> `[if: flag.candidate == 'cp' && !flag.avros_charged && flag.avros_outcome != 3 && flag.pm_market.tax]` **Pelan Avros:** "The tax law passed with the Capital Party's votes. Tell the people who elected you who pays less under it."

> `[if: flag.candidate == 'cp' && !flag.avros_charged && flag.avros_outcome != 3 && (flag.pm_market.veto || flag.pm_market.retention)]` **Pelan Avros:** "The clauses went into the constitution with the other side of the chamber. My bench read them in the morning papers."

> `[if: flag.candidate == 'cp' && !flag.avros_charged && flag.avros_outcome != 3 && flag.avros_outcome == 2]` **Pelan Avros:** "When the department came to the Senate for me, her government took no position. I have taken one tonight."

> `[if: flag.candidate == 'cp' && !flag.avros_charged && flag.avros_outcome != 3 && flag.bench_debt.pm && flag.bench_debts == 'broken']` **Pelan Avros:** "My bench asked this government for one thing in four years. It was not paid."

> `[if: flag.candidate == 'cp' && (flag.avros_charged || flag.avros_outcome == 3)]` **Movement bench leader:** "The Movement's bench voted this President's budgets for four years. Tonight she stands under another party's name. What did the Movement get for its votes?"

> `[if: flag.candidate == 'cp' && (flag.avros_charged || flag.avros_outcome == 3) && (flag.pm_market.tax || flag.pm_market.veto || flag.pm_market.retention)]` **Movement bench leader:** "The Capital Party got changes it asked for. Tell the people who elected you which of its proposals you took, and what your old bench got in return."

> `[if: flag.candidate == 'cp' && (flag.avros_charged || flag.avros_outcome == 3) && flag.bench_debt.pm && flag.bench_debts == 'broken']` **Movement bench leader:** "The bench asked this government for one thing in four years. It was not paid."

> `[if: !flag.solano_restraint && !flag.tekoku_external_jurisdiction]` **Edvar Solano:** "People in Tekoku have heard more than one office speak for them. Which instructions would you tell a clerk there to use on Monday?"

> `[if: flag.solano_restraint || flag.tekoku_external_jurisdiction]` **Edvar Solano:** "People are losing a day of work to find out which office takes their papers. Which instructions would you give the people behind the counters on Monday?"

⚙️ Each rival puts the charge recorded for him (`rival.lucas.charge`, `rival.solano.charge`). A scene wrote it when Lara met him during the term (the bench round at 4.1 for Lucas: taxes / seats / count / none); when no scene did, the engine derives it at 8.1 from the larger part of what the term's record gives him (Lucas: arrears / growth / taxes; Solano: sovereignty / neglect / tekoku). The player should recognise an exchange already had. One line each, a question that is also an accusation. No figures. The values `port_case`, `order` and `betrayal` are for scenes still to be written.

⚙️ Added in review round 2 (T27; B57, B59, B72). (1) Which Front speaks tonight: `nf_line` = powers / south, derived once at 8.1 from `nf_course` (the 3.2 meeting, the rally, Daur's list; src/game/record.ts). One sentence from Solano before his charge: the patriot who blames the embassies, or the leader who lets his party talk about the South. (2) If Lucas tempered his bench at the second reading (`lucas_tempered`, 5.2), he does not raise the count charge, and says why in one line. (3) On a careless line Lucas adds what the 7.3 handover showed: nothing was built (`project_handover == 'unbuilt'`). (4) A president who refused Solano to his face at 3.2 hears that, and not the police line: `rival.solano.charge = refused`; `order` is written only when the square was policed. No new weight at the ballot (author's decision D9).

> `[if: flag.nf_line == 'powers']` **Edvar Solano:** "My party's quarrel is with the embassies and the banks. It is not with any Kunasaian, and I will say so tonight."

> `[if: flag.nf_line == 'south']` **Edvar Solano:** "My party will say tonight what the North pays and what the South receives. I have stopped asking it not to."

> `[if: flag.candidate != 'cp' && flag.rival.lucas.charge == 'count' && flag.lucas_tempered == true]` **Lucas Belzens:** "I told my bench to leave the presidential count alone in the Senate. I will leave it alone tonight. I have other questions."

> `[if: flag.candidate != 'cp' && flag.project_handover == 'unbuilt']` **Lucas Belzens:** "Four years of appraisals, and not one site open. Name the work you would have opened first, and say why it is still a drawing."

> `[if: flag.candidate != 'cp' && flag.bond.lucas >= 2 && flag.rival.lucas.charge && flag.rival.lucas.charge != 'none' && !(flag.rival.lucas.charge == 'count' && flag.lucas_tempered == true) && !flag.lucas_breach]` **Lucas Belzens:** "I am going to ask you in public what I asked you in private. You would think less of me if I did not."

> `[if: flag.candidate != 'cp' && flag.rival.lucas.charge == 'taxes' && flag.lucas_tax_pledge_refused]` **Lucas Belzens:** "I asked you for a promise of no new taxes before the election. You said you wouldn't tie the Treasury's hands. The rates and the share the capital keeps are still the same. What did you need that freedom for?"

> `[if: flag.candidate != 'cp' && flag.rival.lucas.charge == 'taxes' && !flag.lucas_tax_pledge_refused]` **Lucas Belzens:** "At the table you told my bench the Treasury could not give up its receipts. It still takes the same share from the states, and the taxes stayed as they were. What did the states get for waiting?"

> `[if: flag.candidate != 'cp' && flag.rival.lucas.charge == 'seats']` **Lucas Belzens:** "You told me you would not redraw the Senate for Ibicuí. It still sits under the old allotment of seats. Tell people at home why you left it there."

> `[if: flag.candidate != 'cp' && flag.rival.lucas.charge == 'count' && flag.lucas_tempered != true]` **Lucas Belzens:** "You told me the presidential count might have to change. Under your rule the winner takes a state's one vote. Tell people whose ballots stopped counting in the national total."

> `[if: flag.candidate != 'cp' && flag.rival.lucas.charge == 'arrears']` **Lucas Belzens:** "The Treasury owes its suppliers. There are bills still past due. Who's getting paid first, and when?"

> `[if: flag.candidate != 'cp' && flag.rival.lucas.charge == 'growth']` **Lucas Belzens:** "After four years the country makes about as much as it did when you took office. Did any of your budgets change that?"

> `[if: flag.candidate != 'cp' && flag.rival.lucas.charge == 'port_case']` **Lucas Belzens:** "There is already public evidence tying your office to the port contracts. What did you know about those contracts when they went through?"

> `[if: flag.rival.solano.charge == 'sovereignty']` **Edvar Solano:** "The foreign banks and embassies have more say here than they had four years ago. Which of the terms they put in front of you would you sign again?"

> `[if: flag.rival.solano.charge == 'neglect']` **Edvar Solano:** "There are states where people live worse than four years ago. Tell them where they were in your budgets."

> `[if: flag.rival.solano.charge == 'tekoku' && !flag.solano_restraint]` **Edvar Solano:** "Whatever the notices say, Tekoku is slipping out of our jurisdiction and families there are no better off. What did our government do with these four years?"

> `[if: flag.rival.solano.charge == 'tekoku' && flag.solano_restraint]` **Edvar Solano:** "My question is about the figures from one of our northern states. Families there are no better off today. What do you have to show them?"

> `[if: flag.rival.solano.charge == 'order']` **Edvar Solano:** "You sent police to stand around my party's meetings. Tell the people who came why they needed watching."

> `[if: flag.rival.solano.charge == 'refused']` **Edvar Solano:** "I asked to speak with you once, in Atiaiaba. You told me to my face that you would oppose my party in every state. Tell the country what it was you would not discuss."

> `[if: flag.rival.solano.charge == 'betrayal']` **Edvar Solano:** "My party's benches signed a paper with you. I did not. Tell the country what they sold."

⚙️ Answers (election dossier 7.2 item 4). "Correct the error" is offered only when the record contradicts the charge (`record.charge_wrong.<rival>`, engine). The engine counts the answer in the closest state where that rival is the main rival (`forum_answer`, read by applyForumAnswer in src/game/term.ts): a correction counts for her, standing on the programme a little, conceding the point against her there. The existing answers stay as they are.

1. **"Publish how long each approval takes."** `[show if: flag.candidate != 'cp']` `[flag: forum_publication_undertaking = true]`
   ↳ > **Lara Vento:** "Applicants should be able to see when a file arrived and when the office expects to decide it."
2. **"Explain which offices have authority now."** `[flag: forum_authority = stated]`
   ↳ > **Lara Vento:** "For the services the state runs, ask at the state counter. If a law moves a service, the notice has to say which desk will take new applications and when. Until that date, keep using the current instructions."
3. **"Enter the existing programme in the record."** `[flag: forum_unchanged = true]` `[flag: forum_answer = programme]`
   ↳ > **Lara Vento:** "I came here with a programme the parties have seen. I'll put it on the broadcast record. On the works, my first obligation is to say which contracts are signed, what we've set aside for them and which towns they reach. You can hold the next budget against that list."
4. **"Read the responsible offices from the Senate register."** `[show if: flag.mertens_petition_result == 'public_register']` `[flag: forum_authority = register]`
   ↳ > **Lara Vento:** "The district petition has a public reference. I'll read the entries for transport and clinic access. Anyone who was sent elsewhere can cite the office listed here."
5. **"Correct the error in Lucas Belzens's charge."** `[show if: flag.candidate != 'cp' && flag.record.charge_wrong.lucas]` `[flag: forum_answer = correct_lucas]`
   ↳ `[if: flag.rival.lucas.charge == 'taxes' && flag.constitution.finance == 'retention']` > **Lara Vento:** "The retention clause changed what comes to the federal Treasury. Under the new rule the states keep more of the revenue they raise. That's the share you asked me about."
   ↳ `[if: flag.rival.lucas.charge == 'taxes' && flag.constitution.finance != 'retention' && flag.tax_reformed == 2]` > **Lara Vento:** "The tax rates didn't all stay where they were. We cut the domestic rate. That is the rate on the new schedule."
   ↳ `[if: flag.rival.lucas.charge == 'seats' && flag.constitution.representation == 'output']` > **Lara Vento:** "The Senate's seats are allocated by state output now. Ibicuí's delegation is counted under that rule, along with the others."
   ↳ `[if: flag.rival.lucas.charge == 'seats' && flag.constitution.representation == 'population']` > **Lara Vento:** "The Senate's seats are allocated by state population now. Ibicuí's delegation is counted under that rule, along with the others."
   ↳ `[if: flag.rival.lucas.charge == 'count']` > **Lara Vento:** "We discussed a vote for each state. The proposal never took effect. The election office still counts the individual ballots in the national total."
   ↳ `[if: flag.rival.lucas.charge == 'arrears']` > **Lara Vento:** "The Treasury's accounts show no outstanding arrears now. That is the balance on overdue bills. The ordinary bills still have their own payment dates."
   ↳ `[if: flag.rival.lucas.charge == 'growth']` > **Lara Vento:** "Total output is higher than it was when we took office. Use the national accounts for those two dates. A household's wages are a separate question."
   ↳ `[if: flag.rival.lucas.charge == 'port_case']` > **Lara Vento:** "No public evidence has tied my office to the port contracts. Any charge against a senator is for the court to hear. My office has to answer for what it signed."
6. **"Correct the error in Edvar Solano's charge."** `[show if: flag.record.charge_wrong.solano]` `[flag: forum_answer = correct_solano]`
   ↳ `[if: flag.rival.solano.charge == 'sovereignty']` > **Lara Vento:** "We signed agreements and answered for their terms here. Over the term the two powers, taken together, gained no greater hold over our decisions. If you want to ask about a particular agreement, name it and I'll answer for its terms."
   ↳ `[if: flag.rival.solano.charge == 'neglect']` > **Lara Vento:** "The living conditions measure is at least where it was at the start of the term in every state still in the Republic. There are households doing worse. I'll answer for them without attributing that fall to a whole state."
   ↳ `[if: flag.rival.solano.charge == 'tekoku' && !flag.solano_restraint]` > **Lara Vento:** "Tekoku is still within Kunasai's jurisdiction. Its living conditions measure is above where it stood four years ago. The registry and pension desks still owe people an answer when a file goes astray."
   ↳ `[if: flag.rival.solano.charge == 'tekoku' && flag.solano_restraint]` > **Lara Vento:** "The returns from the state you mean show a rise in living conditions over the term. A family still waiting at the registry should be given a date and a desk to come back to."
7. **"Concede the point and say what changes next term."** `[flag: forum_answer = concede]`
   ↳ > **Lara Vento:** "People have had to come back to the same offices with the same papers. That's on my government. In the next term I'd give every counter a date for its reply and publish which department has to answer when it misses that date."
8. **"Answer the Movement: its votes built what is in the record."** `[show if: flag.candidate == 'cp']` `[flag: forum_answer = programme]`
   ↳ > **Lara Vento:** "The Movement voted the budgets my government brought here. The votes are on the register. So are the bills it opposed. I'll give the chamber's clerks the list of the services those budgets paid for, with the dates the money reached the districts. Its members can ask me about any of them."

The moderator lifts her hand as the clock runs out. For a moment after the red light goes off, the audience is still watching her. Then someone at the back reaches for a coat.

→ END
