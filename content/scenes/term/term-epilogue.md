---
id: term-epilogue
title: "The Last Page"
kind: briefing
location: capital
chief_of_staff: true
required: true
scheduled: false
when: "flag.term_ending"
order: 3
background: president-office
portraits: [livia, mertens, salgado, amanda]
chapter: 8
turn: 3
---

## opening

> `[if: flag.term_ending == 'reelected']` **Livia Harvan:** "The certification came through. I’ve opened the new diary. The first meeting is already in it."

> `[if: flag.term_ending == 'defeated']` **Caio Mertens:** "The commission has named the winner. Their office is waiting by the telephone."

> `[if: flag.term_ending == 'handover']` **Livia Harvan:** "The signed handover notice is on the first page. The transfer date is printed underneath."

> `[if: flag.term_ending == 'removed']` **Renata Salgado:** "The removal took effect at the time on the notice. The acting office has its copy."

> `[if: flag.term_ending == 'resigned']` **Renata Salgado:** "The clerk recorded when your signature ceased to bind the office. I've separated the committee's exhibits from the files the acting president needs today."

`[if: flag.election_winner == 'lucas']` The certified return names Lucas Belzens.

`[if: flag.election_winner == 'solano']` The certified return names Edvar Solano.

⚙️ Why the country voted as it did (election dossier 7.2 item 6): two or three lines, one per decisive state. `election.decisive.<region>` marks up to three states that weighed most in the certified count; `election.leader.<region>` and `election.reason.<region>` say who carried each and the largest term in Lara's margin there. Only for an election Lara contested. No figures. Tone: the first paragraph of the morning paper. A writer may split the lines by reason (growth, scandal, the foreign papers, the campaign) later; the skeleton separates only "the record there" from the rest.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.ibicui && flag.election.leader.ibicui == 'lara' && (flag.election.reason.ibicui == 'col' || flag.election.reason.ibicui == 'approval' || flag.election.reason.ibicui == 'project' || flag.election.reason.ibicui == 'local')]` Ibicuí voted for what changed there in four years.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.ibicui && flag.election.leader.ibicui == 'lara' && !(flag.election.reason.ibicui == 'col' || flag.election.reason.ibicui == 'approval' || flag.election.reason.ibicui == 'project' || flag.election.reason.ibicui == 'local')]` Ibicuí stayed with you.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.ibicui && flag.election.leader.ibicui == 'lucas']` Ibicuí stayed with Lucas Belzens.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.ibicui && flag.election.leader.ibicui == 'solano']` Ibicuí went to Edvar Solano.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.mognagna && flag.election.leader.mognagna == 'lara' && (flag.election.reason.mognagna == 'col' || flag.election.reason.mognagna == 'approval' || flag.election.reason.mognagna == 'project' || flag.election.reason.mognagna == 'local')]` Mognagna voted for what changed there in four years.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.mognagna && flag.election.leader.mognagna == 'lara' && !(flag.election.reason.mognagna == 'col' || flag.election.reason.mognagna == 'approval' || flag.election.reason.mognagna == 'project' || flag.election.reason.mognagna == 'local')]` Mognagna stayed with you.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.mognagna && flag.election.leader.mognagna == 'lucas']` Mognagna stayed with Lucas Belzens.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.mognagna && flag.election.leader.mognagna == 'solano']` Mognagna went to Edvar Solano.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.tekoku && flag.election.leader.tekoku == 'lara' && (flag.election.reason.tekoku == 'col' || flag.election.reason.tekoku == 'approval' || flag.election.reason.tekoku == 'project' || flag.election.reason.tekoku == 'local')]` Tekoku voted for what changed there in four years.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.tekoku && flag.election.leader.tekoku == 'lara' && !(flag.election.reason.tekoku == 'col' || flag.election.reason.tekoku == 'approval' || flag.election.reason.tekoku == 'project' || flag.election.reason.tekoku == 'local')]` Tekoku stayed with you.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.tekoku && flag.election.leader.tekoku == 'lucas']` Tekoku stayed with Lucas Belzens.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.tekoku && flag.election.leader.tekoku == 'solano']` Tekoku went to Edvar Solano.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.tapira && flag.election.leader.tapira == 'lara' && (flag.election.reason.tapira == 'col' || flag.election.reason.tapira == 'approval' || flag.election.reason.tapira == 'project' || flag.election.reason.tapira == 'local')]` Tapira voted for what changed there in four years.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.tapira && flag.election.leader.tapira == 'lara' && !(flag.election.reason.tapira == 'col' || flag.election.reason.tapira == 'approval' || flag.election.reason.tapira == 'project' || flag.election.reason.tapira == 'local')]` Tapira stayed with you.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.tapira && flag.election.leader.tapira == 'lucas']` Tapira stayed with Lucas Belzens.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.tapira && flag.election.leader.tapira == 'solano']` Tapira went to Edvar Solano.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.ibira && flag.election.leader.ibira == 'lara' && (flag.election.reason.ibira == 'col' || flag.election.reason.ibira == 'approval' || flag.election.reason.ibira == 'project' || flag.election.reason.ibira == 'local')]` Ibira voted for what changed there in four years.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.ibira && flag.election.leader.ibira == 'lara' && !(flag.election.reason.ibira == 'col' || flag.election.reason.ibira == 'approval' || flag.election.reason.ibira == 'project' || flag.election.reason.ibira == 'local')]` Ibira stayed with you.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.ibira && flag.election.leader.ibira == 'lucas']` Ibira stayed with Lucas Belzens.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.ibira && flag.election.leader.ibira == 'solano']` Ibira went to Edvar Solano.

`[if: flag.project1_operating || flag.project2_operating]` Planning has filed the notices for the parts of the works people are already using.

`[if: !flag.project1_operating && !flag.project2_operating]` Planning has filed its work in progress with the dates the offices last confirmed.

`[if: flag.legacy.handover == 'owed']` The second project's outstanding payments are attached to the handover. The next Treasury inherits the bill.

`[if: flag.legacy.handover == 'running']` The second project's next service decision is attached. The next office inherits a works site that is already running.

`[if: flag.legacy.handover == 'pending']` The appraisal for the next investment is attached. The next office starts the review from Planning's figures.

`[if: flag.address_projects]` The final address named the works already open. Planning has filed the same list, so the next office can be held to the published areas.

`[if: flag.interview_record == 'requests']` Asked who holds the files still waiting, you answered with the handover list. The next office starts from each request and the office that has it.

`[if: flag.interview_record == 'delivery']` Asked the same question, you gave the operating notice. The addresses the first phase covers are public, and the places still waiting are on their own page.

`[if: flag.interview_record == 'dates']` Asked the same question, you stayed with the announced dates. The interviewer's second question went unanswered on air.

`[if: flag.project1_access_reply == 'docket']` The first project's uncovered requests have a docket reference. The next office still owes an estimate.

`[if: flag.project1_access_review && !flag.project1_access_reply]` Planning has left the access review with the operating notice. The office still needs instructions for its reply.

`[if: flag.rail_export_dispatched && flag.rail_export_order == 'reserved' && flag.rail_export_review != 'released']` Planning has filed the buyer's receipt and the reserved morning timetable. The cooperatives' missed deliveries are on the same file.

`[if: flag.rail_export_review == 'released' && !flag.rail_export_suspended]` The rail operator has filed the buyer's reduced order and the restored cooperative bookings.

`[if: flag.rail_export_suspended]` The port file lists the loads still awaiting a working berth. The original order remains with the buyer.

`[if: flag.rail_export_dispatched && flag.rail_export_order == 'shared']` The rail operator has filed the buyer's first receipt and the shared customs timetable.

`[if: flag.sanitation_remaining_published && flag.sanitation_first_service == 'upper_lane']` Planning has published the lower blocks' outstanding connections and the office holding their estimate.

`[if: flag.sanitation_remaining_published && flag.sanitation_first_service == 'lower_blocks']` Planning has published Tamarin's upper lane as still waiting for an order, with the office holding its estimate.

> `[if: flag.midpoint_letters == 'forwarded']` **Amanda Troes:** "The district put its return address on the replies this time. People can write back without going through the palace."

> `[if: flag.mertens_petition_result == 'public_register']` **Caio Mertens:** "The clerk gave the district petition a permanent reference. Anyone can look up which office promised to answer."

> `[if: flag.mertens_petition_result == 'district_contacts']` **Caio Mertens:** "The districts asked whether their ministry contacts will carry over. I left the signed list with the people taking the next set of calls."

> `[if: flag.mertens_break_protected && !flag.mertens_petition_result]` **Caio Mertens:** "My wife still remembers that weekend the office let me take. She asked me to thank you before we decide where we're going next."

> `[if: flag.pec_passed]` **Livia Harvan:** "I put a copy of the published constitutional text in the front. The orders under it have their own index."

⚙️ One line per enacted constitutional area (`constitution.*`, the count as `pec_electoral_effective`), each a plain record of what the next office inherits. Skeleton lines; no judgement.

> `[if: flag.pec_passed && flag.constitution.representation == 'output']` **Livia Harvan:** "The Senate sits by state output. Ibicuí holds forty-eight seats and Ibira four."

> `[if: flag.pec_passed && flag.constitution.representation == 'population']` **Livia Harvan:** "The Senate sits by population. Ibicuí holds thirty-five seats, and Tapira and Ibira eleven each."

> `[if: flag.pec_passed && flag.constitution.representation == 'equal' && !flag.pec_electoral_effective]` **Livia Harvan:** "The package confirmed twenty seats for each state. Senator Lessa's motion is still in the clerk's drawer."

> `[if: flag.vote.term_lessa == 'passed' && flag.constitution.representation == 'output']` **Amanda Troes:** "Lessa's amendment carried at its first sitting. The schedule by state output is in the handover."

> `[if: flag.pec_electoral_effective]` **Livia Harvan:** "The presidential count is one vote for each state. The commission has reprinted its forms."

> `[if: flag.constitution.authority == 'state']` **Livia Harvan:** "The states administer the eligible services. Each handover has its own file."

> `[if: flag.constitution.authority == 'shared']` **Livia Harvan:** "Eligible services are shared between the states and the federal offices. Each route has two signatures."

> `[if: flag.constitution.finance == 'retention']` **Livia Harvan:** "The states keep the larger share of what they raise. The federal estimate starts from what is left."

> `[if: flag.constitution.finance == 'equalization']` **Livia Harvan:** "The equalization payments are protected in the text. They are the first line of the next budget."

> `[if: flag.constitution.veto == 'line_item']` **Livia Harvan:** "The next president can return one line of a bill and sign the rest."

> `[if: flag.constitution.veto == 'restricted']` **Livia Harvan:** "The Senate can override a bill the next president returns."

> `[if: flag.constitution.emergency == 'review']` **Livia Harvan:** "Temporary orders go to the Senate for review."

> `[if: flag.constitution.emergency == 'restricted']` **Livia Harvan:** "There are no temporary orders any more. Urgent spending waits for an allocation."

> `[if: flag.constitution.immunity == 'senate']` **Livia Harvan:** "Sitting senators are protected from investigative steps the Senate has not authorized."

> `[if: flag.constitution.immunity == 'president']` **Livia Harvan:** "The President is protected from investigation while in office. That protection ends with the term."

> `[if: flag.constitution.immunity == 'both']` **Livia Harvan:** "Senators and the President are both protected from investigation while they hold office."

> `[if: flag.constitution.service == 'merit']` **Livia Harvan:** "Senior offices are filled by competitive selection. The first lists are published."

> `[if: flag.pec_second_lapsed]` **Amanda Troes:** "The constitutional sitting closed without a text. The file goes to the next office with the sponsors' signatures."

> `[if: flag.vote.civic_submissions == 'passed' && !flag.civic_right_in_force]` **Livia Harvan:** "The Senate approved the submissions bill. The clerk still needs a commencement notice before councils use it."

> `[if: flag.reform_second_vote && !flag.lessa_second_sitting_closed]` **Amanda Troes:** "The sponsors still have our promise of a sitting. Their motion has no recorded vote."

> `[if: flag.lessa_second_sitting_closed == 'withdrawn']` **Amanda Troes:** "The sponsors filed our withdrawal alongside the order paper."

> `[if: flag.vote.term_lessa_return == 'failed']` **Amanda Troes:** "The second division list went to the sponsors. The existing seat schedule stayed in force."

> `[if: flag.vote.term_lessa_return == 'passed' && flag.constitution.representation == 'output']` **Amanda Troes:** "The clerk registered the schedule by state output after the second vote. The handover has the new seat list."

> `[if: flag.vote.term_lessa_return == 'passed' && flag.constitution.representation != 'output']` **Amanda Troes:** "The second vote carried. The clerk has the new seat schedule for registration."

> `[if: flag.equalization_schedule_shared]` **Amanda Troes:** "The districts have the dates Treasury gave them for the protected payments. I put the next checks and the contact for missing receipts in the handover."

> `[if: flag.labor_compact]` **Amanda Troes:** "The inspectorate has the registered pay agreement and the names of the contractors it covers."

> `[if: flag.communion_service_operating == 'two_kitchens']` **Amanda Troes:** "The municipality has the first meal registers from both kitchens. The other sites remain on the equipment list."

> `[if: flag.communion_service_operating == 'market_kitchen']` **Amanda Troes:** "The Communion filed the first market-kitchen register. The second kitchen stayed with the municipality."

> `[if: flag.communion_service_decision == 3]` **Amanda Troes:** "The revised Communion schedule is still in the file. The municipal kitchens have their existing instructions."

> `[if: flag.centre_audit_reply_ready && flag.centre_audit_referral == 'referred']` **Amanda Troes:** "The municipal auditor issued a recovery notice for the duplicate payment. The next office still needs the supplier's reply and the Treasury receipt."

> `[if: flag.centre_audit_reply_ready && flag.centre_audit_referral == 'evidence_requested']` **Amanda Troes:** "The audit office has a copy of the dispatch sheet. The request for the original is still open."

> `[if: flag.initiative.labor_compact && !flag.labor_compact]` **Amanda Troes:** "Justice has the contractor and union papers. The existing payroll rules still apply."

> `[if: flag.tekoku_federal_settlement_effective]` **Amanda Troes:** "Tekoku is taking new registry applications. Existing pensions are still on the federal schedule."

> `[if: flag.tekoku_heritage_delivered == 'museum' && !flag.tekoku_external_jurisdiction]` **Amanda Troes:** "The library has the school-loan register and the librarian's dates for the funded period."

> `[if: flag.tekoku_heritage_report == 'next_edition' && !flag.tekoku_external_jurisdiction]` **Amanda Troes:** "The festival closed its first edition. A second still needs a budget decision."

> `[if: flag.tekoku_external_jurisdiction == 'independent']` **Amanda Troes:** "Tekoku's own registry is open. Treasury has removed the state from the domestic receipts and kept the pension obligations in the transfer file."

> `[if: flag.tekoku_external_jurisdiction == 'union']` **Amanda Troes:** "Mondrath has taken over the Tekoku passenger desks. Treasury has removed the state from the domestic receipts and kept the pension obligations in the transfer file."

> `[if: flag.tekoku_assembly_return == 'contested']` **Amanda Troes:** "The desks are still giving different instructions. The port clerk sent us the hours and the papers each desk has been taking."

> `[if: flag.tekoku_joint_board_suspended && !flag.tekoku_external_jurisdiction && flag.tekoku_assembly_return != 'contested']` **Amanda Troes:** "Tekoku's seats on the joint appointments board are still vacant. The port sent us the shifts it can cover with the staff it has."

> `[if: (flag.tekoku_assembly_return == 'federal' || flag.tekoku_assembly_return == 'independent' || flag.tekoku_assembly_return == 'union') && !flag.tekoku_external_jurisdiction && !flag.tekoku_federal_settlement_effective]` **Amanda Troes:** "The assembly's text is in the handover. The federal offices are still working under the current instructions."

> `[if: flag.fund_deferral_turn]` **Alexander Fontes:** "The Fund moved one principal instalment to the first payment after the handover. The new balance and the confirmed date are on Treasury's first page."

> `[if: flag.arrears > 0]` **Alexander Fontes:** "The next Treasury has the outstanding balances and the offices we owe. The current payment schedule is on a separate page."

> `[if: flag.arrears_repaid_total > 0 && !(flag.arrears > 0)]` **Alexander Fontes:** "The Treasury has receipts for the repayments. The overdue balance is cleared."

> `[if: flag.arrears_repaid_total > 0 && flag.arrears > 0]` **Alexander Fontes:** "Treasury's receipts are attached to the part we paid. The ledger carries the rest."

> `[if: flag.fiscal_reimbursement == 'paid']` **Alexander Fontes:** "The districts receipted the depot reimbursements. The balance is cleared."

> `[if: flag.fiscal_relief_delivered == 'food_and_seed' && !flag.fiscal_relief_seed_planted]` **Amanda Troes:** "Two districts sent receipts for baskets and seed. The next team has the dates for the planting reports."

> `[if: flag.fiscal_relief_seed_planted]` **Amanda Troes:** "The cooperative filed the planted acreage for the districts that received seed. The harvest figures are still due."

> `[if: flag.fiscal_relief_delivered == 'food']` **Amanda Troes:** "Two districts signed for the additional baskets. The cooperative seed requests are still on file."

> `[if: flag.mognagna_arrival_result == 'confirmed']` **Amanda Troes:** "The receiving office confirmed one household arrived, collected its room key, and enrolled its child. The other applications stayed with the district."

> `[if: flag.mognagna_arrivals == 'waiting' || flag.mognagna_arrival_result == 'awaiting_authority']` **Amanda Troes:** "The receiving office still owes a confirmation. The households remain on their current relief lists."

> `[if: flag.mognagna_repair_result == 'operating']` **Amanda Troes:** "The engineer certified both repaired water points. The dispatch office keeps the trucks on the schedule for settlements beyond them."

> `[if: (flag.fiscal_relief_instruction == 'budget_review' || flag.fiscal_relief_instruction == 'costed_scope') && !flag.fiscal_relief_delivered]` **Amanda Troes:** "The districts' additional relief request is still in the papers. The depot has its current schedule."

> `[if: flag.fiscal_relief_contact]` **Amanda Troes:** "The districts have the contact you gave the cooperative. The office can match the outstanding requests to the existing receipts."

> `[if: flag.fiscal_reimbursement == 'ordered']` **Alexander Fontes:** "Treasury released the depot payment. The districts' receipts are still due."

> `[if: flag.fiscal_reimbursement == 'authorized']` **Alexander Fontes:** "The reimbursement authority is on file. The districts are still carrying the balance."

> `[if: flag.fiscal_payment_instruction == 'senate_estimate' && (!flag.fiscal_reimbursement || flag.fiscal_reimbursement == 'outstanding')]` **Alexander Fontes:** "The depots' receipts are verified. The districts still need payment authority and a date."

> `[if: flag.arenza_customs_operating]` **Celeste Aroun:** "Both customs offices have begun publishing the waiting times. The next office has the reporting calendar and the contact for corrections."

> `[if: flag.arenza_charter_in_force]` **Celeste Aroun:** "The charter instruments were exchanged. The council's next meeting and the decisions it can take are in the embassy's file."

> `[if: flag.vassel_member]` **Celeste Aroun:** "Vassel deposited its instrument. The operator added the two evening calls to the joint timetable. Changes to those calls need Vassel's consent."

> `[if: flag.arenza_charter_exchange_due && !flag.arenza_charter_in_force]` **Celeste Aroun:** "Our instrument is registered with the embassy. The exchange remains on its calendar."

> `[if: flag.vassel_accession_due && !flag.vassel_member]` **Celeste Aroun:** "The council has both members' consents. Vassel's accession still waits for its instrument."

> `[if: flag.mognagna_coast == 'lease_operating']` **Amanda Troes:** "The coastal lease file has the public boundary, the first sailings, and the date of the land office's next review."

> `[if: flag.mognagna_booking_record == 'access_notice']` **Amanda Troes:** "The land office sent the notice on the blocked path. The next inspector has the queue plan and the date to check that the path is clear."

> `[if: flag.mognagna_booking_record == 'access_restored']` **Amanda Troes:** "At reinspection the public path was clear and the queue was at the operator's gate. The land office filed the photographs with the review."

> `[if: flag.mognagna_title_resolution == 'heard']` **Amanda Troes:** "The crossing boundary was corrected. The registry has sent out the review dates. The proposed sale still has its own file."

> `[if: flag.mognagna_title_resolution == 'registered']` **Amanda Troes:** "The voluntary sale is on the register. The other two files have their old reference numbers."

> `[if: flag.mognagna_title_resolution == 'held' || (flag.mognagna_title && !flag.mognagna_title_resolution)]` **Amanda Troes:** "The three land applications are in the district register. The current map still applies."

> `[if: done.region-mognagna-route && !flag.mognagna_title]` **Amanda Troes:** "The boundary correction that came up at the water meeting still has its filing number. The district is working from the old map."

> `[if: flag.mognagna_title_report == 'review']` **Amanda Troes:** "Justice still owes the estimate for the next docket. I've left the request on the next team's list."

> `[if: flag.mognagna_title_water == 'served']` **Amanda Troes:** "The water office logged the first collection under the confirmed address."

> `[if: flag.mognagna_title_water == 'referred' || flag.mognagna_title_water == 'waiting']` **Amanda Troes:** "The district received the parcel confirmation. The household is still waiting for its first collection date."

> `[if: flag.ibira_tourism_record == 'route_paused']` **Amanda Troes:** "Ibira sent the restricted map and the review date. The conservation office still has to decide when that section can reopen."

> `[if: flag.celia_priority_decision == 3]` **Renata Salgado:** "The review found that an instruction from our office went straight to the appointments desk. The hospital now sends those calls to its clinical lead and keeps a record of what was requested."

> `[if: flag.archive_military_registers_open]` **Amanda Troes:** "The registrar has the reading-room schedule for the two public registers. The acting Defense Minister has Voss's handover papers. Family replies still go through the registry."

> `[if: flag.marco_route_result == 'later_bus']` **Amanda Troes:** "The district has the late bus's last service date. Marco asked for the contact who can renew it. I put that person's number in the file and sent him a copy."

> `[if: flag.amanda_diary_result == 'meeting']` **Amanda Troes:** "The district clerks have a date to check on each request. I put the same contacts and dates in our copy."

> `[if: flag.amanda_diary_result == 'referral']` **Amanda Troes:** "The clerks have their contacts. The new diary still needs a meeting date for the ones who asked to come in."

> `[if: flag.livia_handoff_release == 'president' && flag.public_record == 'handover']` **Amanda Troes:** "The signed replies are in the file. The incoming office still has to give the release its approval."

> `[if: flag.livia_opp_agenda == 'replies']` **Caio Mertens:** "The Senate clerk has the OPP's question on the ministries' reply dates. The party will put it from its own bench."

> `[if: flag.livia_opp_agenda == 'estimates']` **Caio Mertens:** "Livia left the Treasury question for the estimates hearing. It's in the party's submission."

Amanda sets a last folder on the corner of your desk.

> **Amanda Troes:** "This one can stay here until you’re ready. I’ve put the letters people answered in the back."

1. **"Leave the signed papers for the first meeting."** `[show if: flag.term_ending == 'reelected']` `→ new-term`
2. **"Put the outstanding requests at the front of the handover."** `[show if: flag.term_ending != 'reelected']` `→ requests`
3. **"Read the certified election return."** `[show if: flag.election_winner]` `[once]` `[open: election-result]` `→ opening`

## new-term

> `[if: flag.late_family_visit == true && flag.celia_call_status == 2]` **Celia Vento:** "When you have another afternoon, give me a ring. I'll leave your father to his own telephone this time."

> `[if: flag.celia_move_offer_status == 3]` **Celia Vento:** "We left your father's flask in the guest room. Bring it when you visit. We're back on our usual days at the clinic."

`[if: flag.amanda_lunch_again]` There's a message from Amanda on your own phone. She asks if you can come back to the café next Thursday.

`[if: flag.amanda_lunch == 'missed']` There's a message from Amanda on your own phone. She asks you to send a day you can keep if you still want to meet.

`[if: flag.marco_kitchen_help]` A note from Marco is tucked under the diary. You left your coat on the hook at the kitchen. He has moved it away from the steam.

1. **"Keep the morning free for Celia's appointment."** `[show if: flag.celia_clinic_commitment == 'promised']` `[flag: celia_clinic_commitment = kept]` `→ diary`
   ↳ The chief of staff moves the morning's briefing. At the clinic Celia hands you her appointment card and asks you to come in with her.
2. **"Call Celia so she can arrange another plan."** `[show if: flag.celia_clinic_commitment == 'promised']` `[flag: celia_clinic_commitment = released]` `→ diary`
   ↳ Celia says she'll ask your sister. She takes your number off the clinic's contact sheet for that appointment.
3. **"Open the new diary."** `[show if: flag.celia_clinic_commitment != 'promised']` `→ diary`

## diary

The chief of staff leaves the diary open. A staff member brings in the same jug of water as yesterday and asks whether you want the blinds drawn before the meeting.

→ END

## requests

You move the requests to the front, with the reply envelopes tucked behind them. The desk clerk initials the transfer sheet and turns it so that you can read the time.

`[if: (flag.term_ending == 'defeated' || flag.term_ending == 'handover' || flag.ending_free_to_travel) && flag.celia_ride_arrangement == 'booked' && flag.personal_balance < 5]` Your private statement includes the payment for Celia's rides. The remaining balance falls short of the passage and rental deposit.

1. **"I'll go home for lunch."** `[show if: (flag.term_ending == 'defeated' || flag.term_ending == 'handover' || flag.ending_free_to_travel) && flag.late_family_visit == true]` `[flag: epilogue_personal = family]` `→ family`
2. **"I'll take Amanda's call this afternoon."** `[show if: (flag.term_ending == 'defeated' || flag.term_ending == 'handover' || flag.ending_private_contact_available) && (flag.amanda_private_contact || flag.amanda_lunch == 'attended' || flag.amanda_lunch == 'missed')]` `[flag: epilogue_personal = amanda]` `→ amanda`
3. **"Ask about working at the constituency office."** `[show if: (flag.term_ending == 'defeated' || flag.term_ending == 'handover') && flag.candidate == 'pm' && opinion.pm >= 0]` `→ constituency`
4. **"Leave the folder with the clerk."** `→ closing`
5. **"Look over the arrangements for moving abroad."** `[show if: (flag.term_ending == 'defeated' || flag.term_ending == 'handover' || flag.ending_free_to_travel) && flag.personal_balance >= 5]` `→ departure`

## departure

The adviser sets the travel confirmation beside the private statement. Passage and the deposit on the small rental come to five thousand. Passage and the deposit on the longer lease near the waterfront come to twelve thousand.

`[if: flag.personal_sale_received]` The buyer's payment appears on the statement as a cleared receipt.

1. **"Book passage and take the small rental."** `[show if: flag.personal_balance >= 5]` `[flag: personal_balance -= 5]` `[flag: epilogue_personal = abroad_rental]` `→ abroad`
2. **"Book passage and take the longer lease."** `[show if: flag.personal_balance >= 12]` `[flag: personal_balance -= 12]` `[flag: epilogue_personal = abroad_lease]` `→ abroad`
3. **"Ask Amanda whether she'd join me for the first week."** `[show if: flag.amanda_private_contact && !flag.amanda_travel_answer]` `→ invitation`
4. **"Stay in Kunasai."** `[show if: flag.amanda_travel_answer != 'agreed']` `→ requests`
5. **"Stay in Kunasai and tell Amanda the trip is off."** `[show if: flag.amanda_travel_answer == 'agreed']` `[flag: amanda_travel_answer = cancelled]` `→ requests`
   ↳ You call Amanda before either ticket is booked.

## invitation

> `[if: flag.amanda_lunch_again]` **Amanda Troes:** "I can come for the first week. I need to be back the following Monday. I can pay my own fare."

> `[if: !flag.amanda_lunch_again]` **Amanda Troes:** "I can call after you arrive. I have commitments here that week."

1. **"Confirm the first week with Amanda."** `[show if: flag.amanda_lunch_again]` `[flag: amanda_travel_answer = agreed]` `→ departure`
2. **"Leave her travel plans as they are."** `[flag: amanda_travel_answer = separate]` `→ departure`

## abroad

`[if: flag.epilogue_personal == 'abroad_rental']` The agent gives you the key to a small flat. You write the new postal address on the card she leaves.

`[if: flag.epilogue_personal == 'abroad_lease']` The agent reads out the first month's terms and leaves the key beside the signed lease. From the front room you can see the ferry landing.

`[if: flag.amanda_travel_answer == 'agreed']` Amanda sets down her bag. She has already checked the time of her return sailing.

→ closing

## family

Someone has moved the sugar bowl to make room for another plate. Your mother brings lunch over from the stove.

> `[if: flag.celia_move_offer_status == 3]` **Celia Vento:** "When we got home from the residence, your father still had the clinic card in his coat. He was sure he'd left it with you."

> `[if: flag.celia_clinic_commitment == 'promised']` **Celia Vento:** "The clinic gave me Monday morning. Can I tell them you'll be with me?"

> `[if: flag.celia_clinic_commitment == 'declined']` **Celia Vento:** "Your sister checked her shift and said she can come on Monday. We've told the clinic."

1. **"I'll be there. Tell me what time it is."** `[show if: flag.celia_clinic_commitment == 'promised']` `[flag: celia_clinic_commitment = kept]` `→ END`
   ↳ On Monday you take a seat beside her. When the nurse calls her name, Celia turns to you and waits for you to get up.
2. **"Ask my sister if she can go with you."** `[show if: flag.celia_clinic_commitment == 'promised']` `[flag: celia_clinic_commitment = released]` `→ END`
   ↳ She finds your sister's number in the book by the phone. The clinic still has Monday written down.
3. **"Stay for lunch."** `[show if: flag.celia_clinic_commitment != 'promised']` `→ END`

## amanda

Amanda calls in the afternoon. You can hear her closing a window before she speaks.

> `[if: flag.amanda_lunch == 'missed']` **Amanda Troes:** "I waited for a bit at the café. If we try again, tell me yourself if you have to move it."

> **Amanda Troes:** "Are you free on Thursday? I have the afternoon. We could have lunch somewhere neither of us has to reserve a room."

1. **"Yes. Pick somewhere."** `[flag: amanda_epilogue_plan = thursday]` `→ closing`
   ↳ > **Amanda Troes:** "All right. I'll send you the address."
2. **"I can't Thursday. What about next week?"** `[flag: amanda_epilogue_plan = proposed]` `→ closing`
   ↳ You hear her reach for something on the desk. "Let me check."
3. **"I need some time. I'll call you."** `[flag: amanda_epilogue_plan = deferred]` `→ closing`
   ↳ > **Amanda Troes:** "Of course."
   ↳ She waits a moment before hanging up.

## constituency

The person at reception has left your name off the list of people receiving visitors. He turns the list around when you arrive.

> **Receptionist:** "They've asked whether you want to start seeing people here next week. I said I ought to ask you first."

1. **"Put me down for Tuesday afternoon."** `[flag: epilogue_personal = constituency]` `→ constituency-appointments`
   ↳ He checks the room schedule and writes your name down for Tuesday. There is room for three appointments.
2. **"I'd rather work on the programme."** `[flag: epilogue_personal = programme]` `→ constituency-programme`
   ↳ The receptionist calls the coordinator, who brings over the public work list.
3. **"Keep me off the list."** `→ closing`
   ↳ > **Receptionist:** "All right. I'll tell them to use the ordinary appointments."

## constituency-appointments

> **Receptionist:** "I can leave the three appointments open to the district, or give the first one to a group already waiting for an answer."

1. **"Offer the first appointment to the district petitioners."** `[show if: flag.mertens_petition_result == 'public_register' || flag.mertens_petition_result == 'district_contacts']` `[flag: constituency_first_work = petition]` `→ closing`
   ↳ He calls the signatories using the address they gave the district. The other two appointments stay open.
2. **"Keep all three appointments on the ordinary list."** `[flag: constituency_first_work = appointments]` `→ closing`
   ↳ He posts the times at the counter. The clerks will book them in the order people ask.

## constituency-programme

> **Coordinator:** "I need someone to check the first page against what the offices have already published."

1. **"Start with the operating notices and the streets still waiting."** `[show if: flag.project1_public || flag.project1_access_reply == 'public' || flag.sanitation_remaining_published]` `[flag: constituency_first_work = project_record]` `→ closing`
   ↳ You agree to use the public copies. The coordinator puts the first working session in the diary.
2. **"Start with the questions already lodged at this office."** `[flag: constituency_first_work = district_register]` `→ closing`
   ↳ The coordinator assigns you the district list and arranges a meeting with its clerk.

## closing

`[if: flag.celia_clinic_commitment == 'promised']` On Monday, Celia sends a message after the appointment. She made other arrangements that morning.

→ END
