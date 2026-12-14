---
id: term-public-record
title: "The Public Record"
kind: briefing
location: capital
chief_of_staff: true
required: true
scheduled: true
order: 2
background: president-office
portraits: [livia]
chapter: 8
turn: 1
follows: term-nomination   # merged by meeting (revision, December 2026): Livia reads the public record as soon as the papers are filed
---

## opening

`[if: !flag.water_warning && !flag.river_load && !flag.delta_load && !flag.tekoku_external_jurisdiction && flag.outfall_order]` The port has returned its freight book. For the whole of the review period the pilots kept the usual loading marks on the Ibira.

`[if: flag.wells_serving && flag.well_order == 'rotation']` The four towns on the well schedule have asked to keep the morning hours. The packing sheds want the agreement reviewed after the harvest.

`[if: flag.wells_serving && flag.well_order == 'repair']` The district engineer has attached the maintenance dates for the hill tanks. All four towns drew water at noon on the day of the inspection.

`[if: flag.water_register == 'public']` The press copy includes the readings from both rivers, station by station. A reporter has already asked for the returns from your first budget.

`[if: flag.delta_restricted && !flag.tekoku_external_jurisdiction]` The pilots at Atiaiaba are still limiting cargo on the Ibira run. The latest figures list the freight left for the following sailing.

`[if: flag.delta_filters_on && !flag.tekoku_external_jurisdiction]` The water board has kept the town intakes open with the new filters.

`[if: flag.water_recovered]` The district offices have lifted the last water advisory. The handover file keeps the dates of the closures.

`[if: flag.forest_visits]` The councils have attached a list of paid visits to the falls. The ticket office is taking bookings for next year.

`[if: flag.frontier_order == 'corridor' && !flag.forest_visits]` The councils have a permit for the route to the falls. The visitor column reads zero for this month.

`[if: flag.well_short]` Four towns in Mognagna still have dry taps by noon.

`[if: flag.record.abroad.refused == 'both' && flag.vassel_member]` Both embassies have declined the invitation to the trade fair. Vassel wants to know if the three partners can share a stand this year.

`[if: flag.record.abroad.refused == 'both' && !flag.vassel_member]` The trade fair has two empty stands on the main aisle. The Arennian and Zharani delegations declined their invitations a day apart.

`[if: flag.record.abroad.refused == 'federation']` The exporters' association has attached a table of what it costs to land a crate in Moreya since Congress withdrew the preference.

`[if: flag.record.abroad.refused == 'zharan']` The port authority has returned Sadrah's draft lease to the embassy. The covering letter gives the dates of the next public auction for berths.

`[if: flag.record.abroad.refused != 'none' && flag.veldmoor_member && !flag.tekoku_external_jurisdiction]` The rector in Atiaiaba has sent the itinerary for Veldmoor. The university's first vote on the Academy council will concern the cost of sharing laboratory equipment.

`[if: flag.project2_financing == 'both' && flag.project2_operating && !flag.project2_advance_returned]` Two banks have asked to be listed first in the credits for the second project. Marne has put their names side by side.

`[if: flag.tarev_outcome == 'regional' && flag.vassel_member]` The three delegations have asked for a copy of the letter they sent Tarev. It's the first paper in the archive with all three signatures.

> **Livia Harvan:** "The press office wants an account of what we’ve done. I’ve checked what we can publish. Anything we still owe someone an answer on is here, with the name of the office handling it."

> `[if: flag.project1_access_reply == 'public']` **Livia Harvan:** "The district offices have posted the exact area served by the first order, with the contact for people outside it."

> `[if: flag.fiscal_accounts_instruction == 'public_reply' && (flag.project1_operating || flag.project2_operating)]` **Livia Harvan:** "The reply we prepared gives the opening dates we verified and the office responsible for each schedule. An order still awaiting inspection is listed as such."

> `[if: flag.fiscal_accounts_instruction == 'public_reply' && !flag.project1_operating && !flag.project2_operating]` **Livia Harvan:** "The reply we prepared lists the requests and their offices. It gives no opening date for a service that hasn't passed inspection."

`[if: flag.livia_ballot_status == 'elected']` The OPP clerk has filed Livia's election as party leader. Her departure notice has taken effect. The acting chief has the current diary.

`[if: flag.livia_ballot_status == 'deferred']` The OPP conference postponed its leadership ballot. Livia remains Chief of Staff while the clerk waits for a new date.

`[if: flag.livia_ballot_status == 'withdrawn']` The OPP conference withdrew its leadership ballot. Livia has kept the cabinet's appointments in her diary.

`[if: flag.livia_ballot_status == 'other_candidate']` The OPP conference elected another candidate. Livia will finish the term as Chief of Staff.

`[if: flag.port_accounts == 'joint']` The port's accounts show one night tug on the east quay. Two paid crews had been answering the same call. Both orders are attached for publication.

`[if: flag.port_accounts == 'selective']` The Senate docket lists a towage bill from East Quay. A committee member has requested the matching page from Treasury. The request is public.

`[if: flag.port_accounts == 'bargain']` The port has published its new night rota. The board lists the OPP office as the contact for changes.

`[if: flag.port_accounts == 'paid' || (flag.port_service_terms && !flag.port_accounts)]` The port's annual accounts still list two desks with authority to book night cover. Treasury has entered both standby payments against the same six dates.

> `[if: flag.port_assessment_public]` **Livia Harvan:** "The port published how its appointments met the requirements. The press office can send that page with the record of your inaugural commitments."

> `[if: flag.veldra_address_notice && flag.veldra_name_effective]` **Livia Harvan:** "The municipal register uses Estuário. The federal mailrooms have both valid address forms."

> `[if: flag.veldra_address_notice && !flag.veldra_name_effective]` **Livia Harvan:** "The mailrooms have the council's return. They still use St. Veldra."

> `[if: flag.lessa_motion_due && flag.constitution.representation == 'output']` **Livia Harvan:** "Lessa's amendment is in force. The seat schedule is filed on its own. The commission still uses its existing presidential rules."

> `[if: flag.tobacco_signature == 'levy_returned' && flag.tobacco_rules_effective]` **Livia Harvan:** "Health has the advertising notice. Treasury is still collecting at the old rate."

> `[if: flag.registrar_followup == 'copies']` **Livia Harvan:** "The accountant has the reference and the date of our request for the certified copy. That is the entry the registrar can confirm."

> `[if: flag.registrar_followup == 'file']` **Livia Harvan:** "The registrar's reply is on file. I've left the second reference on the list of outstanding records."

> `[if: flag.avros_notice_public]` **Livia Harvan:** "The press office has the registrar's statement about the stayed notice. Any further disclosure goes through the referral office."

> `[if: flag.mertens_petition_result == 'public_register']` **Livia Harvan:** "I can give the press the reference for the Senate reply. The offices have their own list of the cases still open."

> `[if: flag.mertens_petition_result == 'district_contacts']` **Livia Harvan:** "I put the districts' contacts with the case list. The named offices can receive those requests when the next diary opens."

> `[if: flag.livia_handoff_release == 'deputy']` **Livia Harvan:** "The signed replies went out as you directed. The wider record is here for a separate decision."

> `[if: flag.livia_handoff_release == 'president']` **Livia Harvan:** "The ministries signed these replies. The whole packet stays here until you've read them and approved the release."

⚙️ Added in the skeleton pass: three things that are public whatever the canvass says. The committee's schedule (endings dossier: it continues whatever the election brings), Strawberry's departure when the brain-drain meter stood over its threshold and its scene never came (`strawberry_status = 'leaving'`, engine at 8.1; draft 2 B), and the families' petition when it was never answered (`files_outcome = 'waiting'`, engine at 8.1).

> `[if: flag.hearing_requested && !flag.hearing_closed && !flag.hearing_answered]` **Livia Harvan:** "The committee’s going ahead with the hearing on the dates we agreed, whoever wins."

> `[if: flag.hearing_requested && !flag.hearing_closed && flag.hearing_answered]` **Livia Harvan:** "The hearing is on the committee's register. The Senate still has to issue its decision, and the election leaves that date in place."

> `[if: flag.strawberry_status == 'leaving']` **Livia Harvan:** "Strawberry has told its staff it plans to move the engineering work abroad. I've put the announcement with Works' papers."

> `[if: flag.files_outcome == 'waiting']` **Livia Harvan:** "The Families' petition is in its fourth year in the pending tray. Rosa Delmar has asked the press office what she should tell her members. I had no answer for her."

⚙️ Livia's read of the five states (election dossier 7.2 item 1). `record.read.<region>` (ahead / close / behind), `record.main_rival.<region>` and `record.first_round_risk` are written by the engine (src/game/election.ts electionRead), the same function she read from at the second reading, so the two never disagree. One line per state, in words, no figures. Only when Lara is standing. It must tell the player where a visit can count before the campaign turn, and name the real danger when it exists: finishing third in the first round. Tone: a staff canvass read aloud, flat.

> `[if: flag.candidate]` **Livia Harvan:** "We got the canvass figures this morning. Let’s go through them by state."

> `[if: flag.candidate && flag.record.read.ibicui == 'ahead']` **Livia Harvan:** "Ibicuí is with you."

> `[if: flag.candidate && flag.record.read.ibicui == 'close' && flag.record.main_rival.ibicui == 'lucas']` **Livia Harvan:** "Ibicuí is close. Lucas is the one to beat there."

> `[if: flag.candidate && flag.record.read.ibicui == 'close' && flag.record.main_rival.ibicui == 'solano']` **Livia Harvan:** "Ibicuí is close. Solano is the one to beat there."

> `[if: flag.candidate && flag.record.read.ibicui == 'behind' && flag.record.main_rival.ibicui == 'lucas']` **Livia Harvan:** "Ibicuí is Lucas's."

> `[if: flag.candidate && flag.record.read.ibicui == 'behind' && flag.record.main_rival.ibicui == 'solano']` **Livia Harvan:** "Ibicuí is Solano's."

> `[if: flag.candidate && flag.record.read.ibicui == 'close' && flag.record.main_rival.ibicui == 'pm']` **Livia Harvan:** "Ibicuí is close. The Movement is the one to beat there."

> `[if: flag.candidate && flag.record.read.ibicui == 'behind' && flag.record.main_rival.ibicui == 'pm']` **Livia Harvan:** "Ibicuí is the Movement's."

> `[if: flag.candidate && flag.record.read.mognagna == 'ahead']` **Livia Harvan:** "Mognagna is with you."

> `[if: flag.candidate && flag.record.read.mognagna == 'close' && flag.record.main_rival.mognagna == 'lucas']` **Livia Harvan:** "Mognagna is close. Lucas is the one to beat there."

> `[if: flag.candidate && flag.record.read.mognagna == 'close' && flag.record.main_rival.mognagna == 'solano']` **Livia Harvan:** "Mognagna is close. Solano is the one to beat there."

> `[if: flag.candidate && flag.record.read.mognagna == 'behind' && flag.record.main_rival.mognagna == 'lucas']` **Livia Harvan:** "Mognagna is Lucas's."

> `[if: flag.candidate && flag.record.read.mognagna == 'behind' && flag.record.main_rival.mognagna == 'solano']` **Livia Harvan:** "Mognagna is Solano's."

> `[if: flag.candidate && flag.record.read.mognagna == 'close' && flag.record.main_rival.mognagna == 'pm']` **Livia Harvan:** "Mognagna is close. The Movement is the one to beat there."

> `[if: flag.candidate && flag.record.read.mognagna == 'behind' && flag.record.main_rival.mognagna == 'pm']` **Livia Harvan:** "Mognagna is the Movement's."

> `[if: flag.candidate && flag.record.read.tekoku == 'ahead']` **Livia Harvan:** "Tekoku is with you."

> `[if: flag.candidate && flag.record.read.tekoku == 'close' && flag.record.main_rival.tekoku == 'lucas']` **Livia Harvan:** "Tekoku is close. Lucas is the one to beat there."

> `[if: flag.candidate && flag.record.read.tekoku == 'close' && flag.record.main_rival.tekoku == 'solano']` **Livia Harvan:** "Tekoku is close. Solano is the one to beat there."

> `[if: flag.candidate && flag.record.read.tekoku == 'behind' && flag.record.main_rival.tekoku == 'lucas']` **Livia Harvan:** "Tekoku is Lucas's."

> `[if: flag.candidate && flag.record.read.tekoku == 'behind' && flag.record.main_rival.tekoku == 'solano']` **Livia Harvan:** "Tekoku is Solano's."

> `[if: flag.candidate && flag.record.read.tekoku == 'close' && flag.record.main_rival.tekoku == 'pm']` **Livia Harvan:** "Tekoku is close. The Movement is the one to beat there."

> `[if: flag.candidate && flag.record.read.tekoku == 'behind' && flag.record.main_rival.tekoku == 'pm']` **Livia Harvan:** "Tekoku is the Movement's."

> `[if: flag.candidate && flag.record.read.tapira == 'ahead']` **Livia Harvan:** "Tapira is with you."

> `[if: flag.candidate && flag.record.read.tapira == 'close' && flag.record.main_rival.tapira == 'lucas']` **Livia Harvan:** "Tapira is close. Lucas is the one to beat there."

> `[if: flag.candidate && flag.record.read.tapira == 'close' && flag.record.main_rival.tapira == 'solano']` **Livia Harvan:** "Tapira is close. Solano is the one to beat there."

> `[if: flag.candidate && flag.record.read.tapira == 'behind' && flag.record.main_rival.tapira == 'lucas']` **Livia Harvan:** "Tapira is Lucas's."

> `[if: flag.candidate && flag.record.read.tapira == 'behind' && flag.record.main_rival.tapira == 'solano']` **Livia Harvan:** "Tapira is Solano's."

> `[if: flag.candidate && flag.record.read.tapira == 'close' && flag.record.main_rival.tapira == 'pm']` **Livia Harvan:** "Tapira is close. The Movement is the one to beat there."

> `[if: flag.candidate && flag.record.read.tapira == 'behind' && flag.record.main_rival.tapira == 'pm']` **Livia Harvan:** "Tapira is the Movement's."

> `[if: flag.candidate && flag.record.read.ibira == 'ahead']` **Livia Harvan:** "Ibira is with you."

> `[if: flag.candidate && flag.record.read.ibira == 'close' && flag.record.main_rival.ibira == 'lucas']` **Livia Harvan:** "Ibira is close. Lucas is the one to beat there."

> `[if: flag.candidate && flag.record.read.ibira == 'close' && flag.record.main_rival.ibira == 'solano']` **Livia Harvan:** "Ibira is close. Solano is the one to beat there."

> `[if: flag.candidate && flag.record.read.ibira == 'behind' && flag.record.main_rival.ibira == 'lucas']` **Livia Harvan:** "Ibira is Lucas's."

> `[if: flag.candidate && flag.record.read.ibira == 'behind' && flag.record.main_rival.ibira == 'solano']` **Livia Harvan:** "Ibira is Solano's."

> `[if: flag.candidate && flag.record.read.ibira == 'close' && flag.record.main_rival.ibira == 'pm']` **Livia Harvan:** "Ibira is close. The Movement is the one to beat there."

> `[if: flag.candidate && flag.record.read.ibira == 'behind' && flag.record.main_rival.ibira == 'pm']` **Livia Harvan:** "Ibira is the Movement's."

> `[if: flag.candidate && flag.candidate != 'cp' && flag.record.first_round_risk]` **Livia Harvan:** "If Lucas and Solano both hold their states, we may not reach the second round. We need to get through the first round before we start worrying about the runoff."

⚙️ On a Capital Party run (author's decision, 1 December 2026) the read was rewritten when she filed: Lucas Belzens is on her ticket and the third candidate is the Movement's (`record.main_rival.<region> = pm`). Livia says once whose canvass this now is.

> `[if: flag.candidate == 'cp']` **Livia Harvan:** "That is the Capital Party's canvass, with Lucas's people counting for us. The Movement's own candidate is in every one of those states."

> `[if: flag.candidate == 'cp' && flag.record.first_round_risk]` **Livia Harvan:** "If the Movement and Solano both hold their states, we may not reach the second round. We need to get through the first round before we start worrying about the runoff."

1. **"Release the verified results."** `[show if: flag.livia_handoff_release != 'president']` `[flag: public_record = released]`
   ↳ > **Livia Harvan:** "I'll send the verified pages to the press office for release. The open items stay on the list with their current dates."
2. **"Prepare the record for the next administration."** `[flag: public_record = handover]`
   ↳ > **Livia Harvan:** "I'll leave it in the handover file with my telephone number. Whoever takes this desk will want to know why some people are still waiting to hear from us."
3. **"Read the replies and approve the public release."** `[show if: flag.livia_handoff_release == 'president']` `[cost: 1 PT]` `[flag: public_record = released]`
   ↳ The chief of staff takes the approved replies and gives the press office the dated record for release.
