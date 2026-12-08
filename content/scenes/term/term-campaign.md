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
portraits: []
chapter: 8
turn: 2
---

## opening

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

⚙️ The Communications secretariat (`cabinet.communications == 'celebrity'`, slot `celebrity_communications`): two clipboard lines, the effect and the risk. The effect is the campaign point already written at 8.1; the second line is the small risk and moves nothing.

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

1. **"Continue with the public appearances."** `[flag: campaign_active = true]`
   ↳ The aide takes the state schedules to the door and asks the driver to wait for the first address.
2. **"End the appearances. Keep my name on the ballot."** `[flag: campaign_stopped = true]`
   ↳ The aide turns over the broadcast schedule and calls the stations to cancel the appearances.
