---
id: term-campaign
title: "Before the Hall Opens"
kind: briefing
location: capital
chief_of_staff: true
required: true
scheduled: true
when: "flag.candidate"
order: 1
background: president-office
portraits: [celebrity_communications, independent_defense, independent_justice, independent_intelligence, independent_planning, independent_health, independent_education, porper]
openingCast: []
chapter: 8
turn: 2
---

## opening

`[if: flag.cabinet.education.name == 'nara']` `→ soundcheck`

→ calendar

## soundcheck | One More Song

Nara is sitting on the window sill in stocking feet. Her shoes are under Livia's chair. The radio on her phone is half a second behind the one on your desk. You hear the announcer laugh twice. `[room: celebrity_communications]`

> **Nara Luzia:** "Six stations have picked it up. They'd have given you another two if you'd let them put the cameras in here."

> **Lara Vento:** "How do you know?"

> **Nara Luzia:** "Same man books my interviews. He thinks I should open with the new single."

> `[if: flag.nara_meeting == 'duet']` **Nara Luzia:** "He's got a recording of us at the festival. I've offered him good money to lose it. You might want to put something in."

> `[if: flag.nara_pitch == 'crowd']` **Nara Luzia:** "You wanted people who'd turn the dial as soon as they heard your name. Well, we've got them. How long do you need?"

> `[if: flag.nara_pitch == 'job']` **Nara Luzia:** "I made it through that report. I had to ring three people. One of them had to ring somebody else."

Livia passes you the first question. It's in the presenter's own handwriting.

*Would you hire Nara Luzia to teach your child?*

> `[if: flag.met.independent_education]` **Livia Harvan:** "He's got Marta Leal waiting on the other line. She'll be on as soon as we're off."

> `[if: !flag.met.independent_education]` **Livia Harvan:** "The head of the teachers' association gets the next ten minutes."

> `[if: flag.kaval_resigned]` **Livia Harvan:** "They're going to read from Kaval's resignation letter too."

> `[if: flag.service_public]` **Nara Luzia:** "One of the teachers wants to ask you about the district officers. I said I'd ask you to stay for it."

> **Nara Luzia:** "I know what I'd say. You might want to tell me what you're going to say first."

1. **"You go on first. I'll listen from here."** `[flag: nara_air = solo]` `→ solo`
2. **"Play the single. Then introduce me to your audience."** `[flag: nara_air = single]` `→ single`
3. **"I'll answer that question myself. Stay beside me."** `[flag: nara_air = candid]` `→ answer`
4. **"Cancel the phone-in. Read the statement my office sent you."** `→ script`

## solo

> **Radio presenter:** "Well, would you, Nara?"

> **Nara Luzia:** "I'd hire a teacher. Wouldn't you?"

The presenter laughs. There's a pause long enough for him to realise she's waiting for an answer.

> **Radio presenter:** "Then why on earth are you sitting there?"

> **Nara Luzia:** "The President asked me. I said yes. My manager's still trying to get me to sleep on it."

`[if: flag.kaval_resigned || flag.service_public]` `→ correction`

`[approval +2 @ mognagna, tapira]` `[approval -1 @ ibicui]` By the time Nara gets to the chorus the station has taken twice as many calls as it had during the debate.

> **Campaign aide:** "A caller asked if the President would be on time. Nara said to bring a sandwich. That bit's been on every station since breakfast."

→ calendar

## correction

`[approval -3 @ mognagna, ibicui]` `[approval -1 @ tapira, tekoku, ibira]` `[flag: nara_correction = true]` The station calls the Palace for a comment before Nara is off the air.

> `[if: flag.service_public]` **Nara Luzia:** "I did ask her to stay for your question. She's here. Perhaps someone could open that door."

> `[if: !flag.service_public]` **Nara Luzia:** "No, I hadn't seen the letter. The President told me the job was open. She didn't mention why."

→ calendar

## single

`[approval +3 @ mognagna, tapira]` `[approval +1 @ ibira, tekoku]` The first eight bars are enough. Even the driver waiting in the courtyard has his windows down. Nara cuts the music herself and brings you in just before the chorus.

> **Nara Luzia:** "Lara Vento, ladies and gentlemen. She's asked for three minutes. Time her."

> **Radio presenter:** "Are we going to get an answer about the schools?"

> **Lara Vento:** "You'll have the full programme at the launch on Friday."

`[if: flag.initiative.basic_education && !flag.kaval_resigned]` `[approval -1 @ ibicui]` The station reads out the list of new teaching posts after your statement. The presenter asks which of them Nara could apply for.

`[if: !flag.initiative.basic_education || flag.kaval_resigned]` `[approval -4 @ ibicui, tekoku]` The teachers' association buys the spot immediately after yours in Katanaí and Atiaiaba. A woman reads out the vacancies to the opening bars of Nara's record.

`[if: flag.service_public]` `→ officers`

→ calendar

## answer

> **Lara Vento:** "I'd hire a teacher."

> **Radio presenter:** "And when you need somebody to run the entire ministry?"

1. **"I wanted her voters. I also expect her to do the job."** `[flag: nara_defence = votes]` `[approval +2 @ mognagna]` `[approval -2 @ tapira]` `→ votes`
2. **"I'll publish the qualifications of the people running the schools. Nara answers to me for their work."** `[flag: nara_defence = directors]` `→ directors`

## votes

> **Radio presenter:** "Did she tell you that when she offered you the job?"

> `[if: flag.nara_pitch == 'crowd']` **Nara Luzia:** "Almost word for word. I made her say the second part twice."

> `[if: flag.nara_pitch != 'crowd']` **Nara Luzia:** "That's the first I've heard of the first part."

`[if: flag.nara_pitch != 'crowd']` `[approval -3 @ mognagna]` After the interview Nara's manager cancels the joint appearance in Sugar Bay.

`[if: flag.service_public]` `→ officers`

→ calendar

## directors

> **Radio presenter:** "Nara, have you ever hired a head teacher?"

> **Nara Luzia:** "No."

She waits. The presenter checks his notes for a follow-up.

> **Nara Luzia:** "I can give you a longer answer if you're short of material."

`[if: flag.initiative.basic_education && !flag.kaval_resigned]` `[approval +2 @ ibicui, mognagna]` The education desk spends the next bulletin on the people who filled the new teaching posts.

`[if: !flag.initiative.basic_education || flag.kaval_resigned]` `[approval -2 @ ibicui]` The education desk asks for the names of the people who'll be doing two jobs until the vacancies are filled.

`[if: flag.service_public]` `→ officers`

→ calendar

## officers

> **Nara Luzia:** "The secretary of the teachers' association has a question. I promised her you'd stay."

1. **"Give her the line. I'll appear before the association."** `[flag: nara_testimony = true]` `[approval -1 @ ibicui]` `→ calendar`
   ↳ > **Nara Luzia:** "I'll come too. You can borrow my car if you'd rather go in without the cavalcade."
2. **"That's a matter for the Senate. Take the next call."** `[flag: nara_exit = officers]` `[approval -3 @ mognagna, ibicui]` `→ quits`

## script

> **Nara Luzia:** "I can cancel the interview. I'll have to tell them why. You know what they'll ask me after that."

1. **"Then let him ask the question. I'll answer it."** `[flag: nara_air = candid]` `→ answer`
2. **"I'll find somebody else for Education."** `[flag: nara_exit = script]` `[approval -2 @ mognagna, ibicui]` `→ quits`

## quits

> **Nara Luzia:** "Take my name off the list before the news. I'd like my mother to hear it from me."

Livia reaches for the telephone. Nara shakes her head and points to the receiver on the desk. The announcer is asking if the line is free.

→ calendar

## calendar

On the table there are five state schedules and the final list of names from the electoral commission. A campaign aide lays the broadcast times beside them.

> **Campaign aide:** "The stations have kept time for a statement if you want it. The commission has already filed the ballot with your name on it."

⚙️ Added in the skeleton pass: the aide opens with the claim chosen at the record review (`record_focus`, 7.1) and with who is standing with her (`coalition_offer.*`, `cv_price`, `fff_endorses`). One line each, read from a clipboard.

> `[if: flag.record_focus == 'services']` **Campaign aide:** "We've put the service record first, as you asked. The district offices can tell us which of the figures people will recognize from their own town."

> `[if: flag.record_focus == 'works' && (flag.project1_operating || flag.project2_operating || flag.project3_operating || flag.project4_operating)]` **Campaign aide:** "Marne has given us the operating notices for the works speech. The sites that still need inspection are listed with the signed orders."

> `[if: flag.record_focus == 'works' && !flag.project1_operating && !flag.project2_operating && !flag.project3_operating && !flag.project4_operating]` **Campaign aide:** "Marne can give us the dates on the signed orders. The works speech can say where the crews are and what the sites still need before opening."

> `[if: flag.record_focus == 'reforms']` **Campaign aide:** "The first page gives the rules you changed and the dates they took effect. The staff put the proposals that stayed in the Senate on the briefing sheet."

> `[if: flag.record_focus == 'honest']` **Campaign aide:** "We're opening with the work we didn't finish, as you asked. One of the volunteers asked me, 'And when they want to know who to ring?' So we've put the numbers beside each item."

> `[if: flag.late_service_public]` **Campaign aide:** "Health's published service record gives the district names and a contact number beside the cases still open. The local desks have that page."

> `[if: flag.late_service_followup]` **Campaign aide:** "Health sent the unresolved cases back to the offices holding them and asked each office for a date it can reply. The campaign brief can say exactly that."

> `[if: flag.coalition_offer.cv == 'accepted' && flag.candidate != 'cv']` **Campaign aide:** "The Vanguard has our dates. We've left room for their speakers alongside ours."

> `[if: flag.coalition_offer.ca == 'accepted']` **Campaign aide:** "Roan Telves has confirmed the Alliance agreement. His office has the programme we're speaking from."

> `[if: flag.fff_endorses == 'solano']` **Campaign aide:** "Faith and Family's pastors are reading Solano's name from the pulpit in Tapira and Mognagna."

⚙️ Nominees who come back here (author, 2 December 2026), one clipboard line each, by chair and not by name (PLACEHOLDER slots): `nominee_cv_justice` and the Vanguard's security chairs on its ticket, `nominee_cp_planning` on the Capital Party's, `nominee_ca_audit` for the Alliance. They move nothing.

> `[if: flag.candidate == 'cv' && flag.nominee.cv_justice == 'accepted']` **Campaign aide:** "Have you seen the Vanguard posters? They've put the person they want for Justice, Interior and Labour right next to you."

> `[if: flag.candidate == 'cv' && flag.nominee.cv_justice == 'other_name']` **Campaign aide:** "People keep asking our speakers who the Vanguard's second choice is for Justice, Interior and Labour. We're still waiting for them to print the name."

> `[if: flag.candidate == 'cv' && (flag.nominee.cv_defense == 'accepted' || flag.nominee.cv_intelligence == 'accepted')]` **Campaign aide:** "You won't find the Vanguard's choice for the security post on any of our platforms. Keln's office says the conference asked to keep it that way."

> `[if: flag.candidate == 'cp' && flag.nominee.cp_planning == 'accepted']` **Campaign aide:** "The Capital Party is drawing quite a crowd in the farm districts. They're telling everyone in Tapira they'll be running Planning."

> `[if: flag.candidate == 'cp' && (flag.nominee.cp_planning == 'other_name' || flag.nominee.cp_planning == 'refused')]` **Campaign aide:** "The Capital Party's bench is campaigning in Tapira on the programme as filed. It does not mention Planning."

> `[if: flag.coalition_offer.ca == 'accepted' && flag.nominee.ca_audit == 'accepted']` **Campaign aide:** "Leonor Paes will speak at two of our halls. She asked us to set aside half her time for questions from the floor."

> `[if: flag.coalition_offer.ca == 'accepted' && flag.nominee.ca_audit == 'other_name']` **Campaign aide:** "Leonor Paes has entered the competition for the audit office. She sent back both invitations. She says she can sit the examination or speak at our halls, and she'd prefer to sit the examination."

⚙️ Preserve the old Communications call for saves that had already filed the old cabinet.

> `[if: flag.cabinet.communications == 'celebrity']` **Campaign aide:** "Nara drew a crowd in Mognagna before we had a platform there. She did the morning radio slot and gave out the address while the announcer was still finding our statement."

> `[if: flag.cabinet.communications == 'celebrity']` **Campaign aide:** "A caller asked if the President would be on time. Nara said to bring a sandwich. That bit's been on every station since breakfast."

⚙️ Where a visit counts (election dossier 7.2 item 2). The aide names the two states where the race is closest (`record.closest.<region>`, engine) and, when `record.first_round_risk`, says the danger is the first round. The calendar allows three stops. No figures. Tone: practical, a list read from a clipboard.

> **Campaign aide:** "The calendar allows three stops. Two states are close enough for a visit to change something."

> `[if: flag.record.closest.ibicui]` **Campaign aide:** "Ibicuí is one of them."

> `[if: flag.record.closest.mognagna]` **Campaign aide:** "Mognagna is one of them."

> `[if: flag.record.closest.tekoku]` **Campaign aide:** "Tekoku is one of them."

> `[if: flag.record.closest.tapira]` **Campaign aide:** "Tapira is one of them."

> `[if: flag.record.closest.ibira]` **Campaign aide:** "Ibira is one of them."

> `[if: flag.record.first_round_risk]` **Campaign aide:** "The canvass has you third. We have to get through the first round before we can ask anyone for their second vote."

⚙️ The second round, read before it happens (election review round 2, T28): `record.runoff_read` (safe / close / at_risk) and `record.runoff_rival` (lucas / pm / solano) come from the same count the commission will make. One line, only when a second round is in sight and it is not safe. No figures. Tone: the same clipboard.

> `[if: flag.record.runoff_read == 'at_risk' && flag.record.runoff_rival == 'solano']` **Campaign aide:** "If we face Solano in a runoff, our canvass puts him ahead. His people expect to pick up more of the voters whose candidate is out."

> `[if: flag.record.runoff_read == 'at_risk' && flag.record.runoff_rival == 'lucas']` **Campaign aide:** "If we face Lucas Belzens in a runoff, he leads on our canvass. We would have to bring some of Solano's voters across."

> `[if: flag.record.runoff_read == 'at_risk' && flag.record.runoff_rival == 'pm']` **Campaign aide:** "If we face the Movement in a runoff, their candidate is ahead on our canvass. We would need more of the people who are voting for Solano first."

> `[if: flag.record.runoff_read == 'close']` **Campaign aide:** "We think a runoff would be close. When we ask people who they'd back if their first choice went out, quite a few still haven't made up their minds."

⚙️ No withdrawal (author's decision D3, review round 2): she decided whether to run before she filed. The two answers left are to campaign or to stop appearing; her name stays on the ballot in both.

1. **"Continue with the public appearances."** `[flag: campaign_active = true]` `→ showcase`
   ↳ The aide asks the driver to wait for the first address.
2. **"End the appearances. Keep my name on the ballot."** `[flag: campaign_stopped = true]` `→ END`
   ↳ The aide turns over the broadcast schedule and calls the stations to cancel the appearances.

## showcase | The Regional Hour

`[if: !(flag.cabinet.defense.name == 'independent_defense' || flag.cabinet.justice.name == 'independent_justice' || flag.cabinet.intelligence.name == 'independent_intelligence' || flag.cabinet.health.name == 'independent_health' || flag.cabinet.health.name == 'porper' || flag.cabinet.planning.name == 'independent_planning' || flag.cabinet.education.name == 'independent_education')]` `→ finish`

> **Campaign aide:** "The regional stations offered an hour to one of your new ministers. They get to choose the place and the audience. I've had to turn down a request to do it from a moving bus."

> `[if: flag.cabinet.health.name == 'independent_health']` **Lara Vento:** "Inês Vidal?"

> `[if: flag.cabinet.health.name == 'independent_health']` **Campaign aide:** "She said the whole point was to see if you could get to the clinic in time."

1. **"Leave the hour to the local candidates."** `[flag: regional_hour = local]` `→ finish`
2. **"Davi Rios with the border families in Tekoku."** `[show if: flag.cabinet.defense.name == 'independent_defense']` `[flag: regional_hour = rios]` `→ depots`
3. **"Rosa Vilar with the court reporters in Ibira."** `[show if: flag.cabinet.justice.name == 'independent_justice']` `[flag: regional_hour = vilar]` `→ courts`
4. **"Nuno Sá with the interpreters in Tekoku."** `[show if: flag.cabinet.intelligence.name == 'independent_intelligence']` `[flag: regional_hour = sa]` `→ interpreters`
5. **"Iara Melo at the works exhibition in Tapira."** `[show if: flag.cabinet.planning.name == 'independent_planning']` `[flag: regional_hour = melo]` `→ exhibition`
6. **"Inês Vidal at the clinic in Sugar Bay."** `[show if: flag.cabinet.health.name == 'independent_health']` `[flag: regional_hour = vidal]` `→ clinic`
7. **"Marta Leal with the teachers in Mognagna."** `[show if: flag.cabinet.education.name == 'independent_education']` `[flag: regional_hour = leal]` `→ schools`
8. **"Governor Porper with the mayors in Mognagna."** `[show if: flag.cabinet.health.name == 'porper']` `[flag: regional_hour = porper]` `→ mayors`

## depots

> **Davi Rios:** "I've brought the quartermaster's book. People have a question about the housing allowance on page six. I did too. My wife's the one who rang the newspaper."

`[if: flag.initiative.border_staff]` `[approval +5 @ tekoku]` The station opens a second line for families asking about the new postings. Rios stays an extra half hour.

`[if: !flag.initiative.border_staff]` `[approval +1 @ tekoku]` Rios reads out the vacancies and promises a corrected list. The presenter asks which ones the Treasury has agreed to fill.

→ finish

## courts

> **Rosa Vilar:** "The first file took six months. The second took an afternoon. They were the same file. Somebody had given it another number."

`[if: flag.service_public && !flag.service_closed]` `[approval -3 @ ibira]` Asked who would have access to the district reports, Vilar says she has yet to get a straight answer from the President.

`[if: (!flag.service_public || flag.service_closed) && flag.initiative.judicial]` `[approval +5 @ ibira]` The court clerk reads out the dates of the first sittings. Vilar asks him to go more slowly. People are copying them down.

`[if: (!flag.service_public || flag.service_closed) && !flag.initiative.judicial]` `[approval +1 @ ibira]` Two legal clinics offer to lend Vilar a room for the winter circuit.

→ finish

## interpreters

> **Nuno Sá:** "When I was a boy we had an interpreter at the town hall on Mondays. If your citizenship interview fell on Tuesday you brought a cousin and hoped he liked you."

`[if: flag.political_service && !flag.service_closed]` `[approval -2 @ tekoku]` Sá declines to say which office now employs the interpreters. The station plays his pause in full on the evening news.

`[if: !flag.political_service || flag.service_closed]` `[approval +4 @ tekoku]` The interpreters send Sá their own version of the staffing list. He spends the rest of the hour going from town to town in both languages.

→ finish

## exhibition

> **Iara Melo:** "You can move the road on that drawing. Take my pencil. Now tell me who owns the house you've just driven through."

`[if: flag.project1_operating || flag.project2_operating || flag.project3_operating || flag.project4_operating]` `[approval +5 @ tapira]` The engineers take the reporters out to see the finished work. By supper the radio has found the owner of the house.

`[if: !(flag.project1_operating || flag.project2_operating || flag.project3_operating || flag.project4_operating)]` `[approval +1 @ tapira]` The exhibition closes with a queue at Melo's table. The evening paper runs the dates on the original contracts.

→ finish

## clinic

> **Inês Vidal:** "You'll hear a bus pulling up in a minute. Ask the driver where the last person got on. Then ask the doctor when he's going home."

`[if: flag.initiative.public_health]` `[approval +5 @ mognagna]` The driver rings in from the terminus. He's been taking the late shift home since the new clinic opened.

`[if: !flag.initiative.public_health]` `[approval +1 @ mognagna]` Vidal persuades the company to move the last departure back by twenty minutes on clinic days.

→ finish

## schools

> **Marta Leal:** "You can tell your listeners the post has been filled. I know for a fact he's in the building. I'm looking at his bicycle."

`[if: flag.initiative.basic_education && !flag.kaval_resigned]` `[approval +5 @ mognagna]` `[approval +2 @ ibira]` Leal gets through the whole register. A station in Ibira asks for a copy of the programme to play before the school run.

`[if: !flag.initiative.basic_education || flag.kaval_resigned]` `[approval +1 @ mognagna]` Leal gives out the dates she can confirm and leaves the rest in pencil.

→ finish

## mayors

> **Julio Porper:** "I told the President about that bus. Ask the driver how many nights his passengers have had to spend at the boarding house this month."

`[if: flag.mognagna_route == 'municipal' || flag.mognagna_route == 'shared' || flag.mognagna_route == 'state']` `[approval +4 @ mognagna]` The mayors read out the revised timetable. The transport office has agreed to take bookings at the water depots.

`[if: flag.mognagna_route != 'municipal' && flag.mognagna_route != 'shared' && flag.mognagna_route != 'state']` `[approval +1 @ mognagna]` Three mayors ring to ask who is entitled to a seat. Porper gives them his home number.

→ finish

## finish

→ END
