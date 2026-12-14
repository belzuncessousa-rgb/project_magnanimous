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
portraits: [livia, mertens, salgado, amanda, celia]
openingCast: []
chapter: 8
turn: 3
follows: [term-election, term-runoff, term-last-afternoon]   # merged by meeting (revision, December 2026): election night runs into the epilogue
---

## opening

> `[if: flag.return_outcome == 'installed']` **Livia Harvan:** "They've booked you in for the oath at ten. The Senate wants you at eleven. I've kept the car."

`[if: flag.return_outcome == 'installed' && flag.return_winner == 'lucas']` The election desk at KTV has left Lucas Belzens ahead in its tables. Underneath them, in smaller type, it gives your name as president.

`[if: flag.return_outcome == 'installed' && flag.return_winner == 'solano']` Edvar Solano opens his speech by reading out the returns of the five states. He sends a copy to every senator.

`[if: flag.return_outcome == 'installed' && flag.return_winner == 'pm']` The Popular Movement's headquarters still displays the figures from election night. The photograph of the swearing-in goes up on the opposite wall.

`[if: flag.return_outcome == 'refused']` The transfer papers include a summons to give evidence about your claim to the presidency.

> `[if: flag.term_ending == 'reelected' && flag.return_outcome != 'installed']` **Livia Harvan:** "We have the certificate. I’ve started your new diary, and I'm afraid somebody's already booked the first meeting." `[room: livia]`

> `[if: flag.return_outcome == 'conceded']` **Caio Mertens:** "I heard you on the telephone. Do you want me to sit in on the handover?"

> `[if: flag.term_ending == 'defeated' && flag.return_outcome != 'conceded']` **Caio Mertens:** "The commission's announced the winner. I've got their office on the line for you." `[room: mertens]`

⚙️ The list for the run on a defeat (author, 2 December 2026): one line, only when she settled a chair herself (`cabinet_listed`).

`[if: flag.term_ending == 'defeated' && flag.cabinet_listed]` The cabinet list for the next term is still in its folder. It was never used.

`[if: flag.term_ending == 'defeated' && flag.cabinet.education.name == 'nara']` Nara confirms the dates of her autumn tour. Livia finds two tickets in the last envelope to arrive at the residence. Someone has written in the margin, “The seats behind the piano are yours.”

`[if: flag.term_ending == 'defeated' && flag.cabinet.health.name == 'porper']` Governor Porper calls the new president's office about the hospital bus. When the switchboard puts him through he asks whether you left the timetable behind.


> `[if: flag.term_ending == 'handover']` **Livia Harvan:** "The signed handover notice is on the first page. The transfer date is printed underneath." `[room: livia]`

`[if: flag.term_ending == 'handover' && flag.handover_notice == 'public']` The date has been up outside the palace since you cleared your desk. This morning the clerk went out with a strip of paper bearing the name.

`[if: flag.term_ending == 'handover' && flag.handover_notice == 'certification']` The clerk waited for the seal on the return. The name and the date went up together.

> `[if: flag.term_ending == 'removed']` **Renata Salgado:** "The removal took effect at the time on the notice. The acting office has its copy." `[room: salgado]`

⚙️ Two resignations, two openings (endings review round 2, B29): `resignation_reason` = hearing (Salgado, with the committee's exhibits) / delegation (Mertens, who brought the senators up the stairs; there are no exhibits). An unset reason reads as the hearing's.

> `[if: flag.term_ending == 'resigned' && flag.resignation_reason == 'delegation']` **Caio Mertens:** "The Senate's clerk recorded the hour. The delegation asked me to say that it was done with dignity. The acting office has the files it needs today." `[room: mertens]`

> `[if: flag.term_ending == 'resigned' && flag.resignation_reason != 'delegation']` **Renata Salgado:** "The clerk recorded when your signature ceased to bind the office. I've separated the committee's exhibits from the files the acting president needs today." `[room: salgado]`

`[if: flag.election_winner == 'vando']` The certified return names Vando Trembolo, for the Capital Party.

`[if: flag.election_winner == 'daur']` The certified return names Henrick Daur, for the National Front.

`[if: flag.election_winner == 'lucas']` The certified return names Lucas Belzens.

`[if: flag.election_winner == 'solano']` The certified return names Edvar Solano.

`[if: flag.election_winner == 'pm' && !flag.avros_charged && flag.avros_outcome != 3]` The certified return names Pelan Avros, for the Popular Movement.

`[if: flag.election_winner == 'pm' && (flag.avros_charged || flag.avros_outcome == 3)]` The certified return names the leader of the Popular Movement's bench.

⚙️ The election-night call for a president who was not on the ballot (D3): she telephones the winner herself. Tone by `bond.lucas` / `bond.solano`. NEUTRAL SKELETON; personal detail: author and ChatGPT.

> `[if: flag.term_ending == 'handover' && flag.election_winner == 'lucas' && flag.bond.lucas >= 2 && !flag.lucas_breach]` **Lucas Belzens:** "I'm glad you called, Lara. I'll come by for the folder myself. Perhaps we could go through the first few pages together?"

> `[if: flag.term_ending == 'handover' && flag.election_winner == 'lucas' && !(flag.bond.lucas >= 2) && !flag.lucas_breach]` **Lucas Belzens:** "Thank you, Madam President. I will come for the handover myself, on the date your office names."

> `[if: flag.term_ending == 'handover' && flag.election_winner == 'lucas' && flag.lucas_breach]` **Lucas Belzens:** "Thank you. Send the list to the party office. I'd like both our secretaries there for the transfer."

> `[if: flag.term_ending == 'handover' && flag.election_winner == 'solano' && flag.bond.solano >= 2 && !flag.solano_breach]` **Edvar Solano:** "Lara. I'm glad it's you on the line. I'll come for the folder myself. I'd like ten minutes with you before everybody starts coming through the door."

> `[if: flag.term_ending == 'handover' && flag.election_winner == 'solano' && !(flag.bond.solano >= 2) && !flag.solano_breach]` **Edvar Solano:** "Thank you, Madam President. Let me know what day suits you for the handover and I'll be there."

> `[if: flag.term_ending == 'handover' && flag.election_winner == 'solano' && flag.solano_breach]` **Edvar Solano:** "I'll see you at the transfer, Madam President. Anything you'd like to say to me can wait until the doors are open."

⚙️ Why the country voted as it did (election dossier 7.2 item 6): two or three lines, one per decisive state. `election.decisive.<region>` marks up to three states that weighed most in the certified count; `election.leader.<region>` and `election.reason.<region>` say who carried each and the largest term in Lara's margin there. Only for an election Lara contested. No figures. Tone: the first paragraph of the morning paper. A writer may split the lines by reason (growth, scandal, the foreign papers, the campaign) later; the skeleton separates only "the record there" from the rest.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.ibicui && flag.election.leader.ibicui == 'lara' && (flag.election.reason.ibicui == 'col' || flag.election.reason.ibicui == 'approval' || flag.election.reason.ibicui == 'project' || flag.election.reason.ibicui == 'local')]` Ibicuí voted for what changed there in four years.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.ibicui && flag.election.leader.ibicui == 'lara' && !(flag.election.reason.ibicui == 'col' || flag.election.reason.ibicui == 'approval' || flag.election.reason.ibicui == 'project' || flag.election.reason.ibicui == 'local')]` Ibicuí stayed with you.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.ibicui && flag.election.leader.ibicui == 'lucas']` Ibicuí stayed with Lucas Belzens.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.ibicui && flag.election.leader.ibicui == 'vando']` Ibicuí went to Vando Trembolo.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.ibicui && flag.election.leader.ibicui == 'pm']` Ibicuí stayed with the Movement and its own candidate.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.ibicui && flag.election.leader.ibicui == 'solano']` Ibicuí went to Edvar Solano.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.ibicui && flag.election.leader.ibicui == 'daur']` Ibicuí went to Henrick Daur.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.mognagna && flag.election.leader.mognagna == 'lara' && (flag.election.reason.mognagna == 'col' || flag.election.reason.mognagna == 'approval' || flag.election.reason.mognagna == 'project' || flag.election.reason.mognagna == 'local')]` Mognagna voted for what changed there in four years.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.mognagna && flag.election.leader.mognagna == 'lara' && !(flag.election.reason.mognagna == 'col' || flag.election.reason.mognagna == 'approval' || flag.election.reason.mognagna == 'project' || flag.election.reason.mognagna == 'local')]` Mognagna stayed with you.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.mognagna && flag.election.leader.mognagna == 'lucas']` Mognagna stayed with Lucas Belzens.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.mognagna && flag.election.leader.mognagna == 'vando']` Mognagna went to Vando Trembolo.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.mognagna && flag.election.leader.mognagna == 'pm']` Mognagna stayed with the Movement and its own candidate.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.mognagna && flag.election.leader.mognagna == 'solano']` Mognagna went to Edvar Solano.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.mognagna && flag.election.leader.mognagna == 'daur']` Mognagna went to Henrick Daur.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.tekoku && flag.election.leader.tekoku == 'lara' && (flag.election.reason.tekoku == 'col' || flag.election.reason.tekoku == 'approval' || flag.election.reason.tekoku == 'project' || flag.election.reason.tekoku == 'local')]` Tekoku voted for what changed there in four years.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.tekoku && flag.election.leader.tekoku == 'lara' && !(flag.election.reason.tekoku == 'col' || flag.election.reason.tekoku == 'approval' || flag.election.reason.tekoku == 'project' || flag.election.reason.tekoku == 'local')]` Tekoku stayed with you.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.tekoku && flag.election.leader.tekoku == 'lucas']` Tekoku stayed with Lucas Belzens.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.tekoku && flag.election.leader.tekoku == 'vando']` Tekoku went to Vando Trembolo.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.tekoku && flag.election.leader.tekoku == 'pm']` Tekoku stayed with the Movement and its own candidate.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.tekoku && flag.election.leader.tekoku == 'solano']` Tekoku went to Edvar Solano.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.tekoku && flag.election.leader.tekoku == 'daur']` Tekoku went to Henrick Daur.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.tapira && flag.election.leader.tapira == 'lara' && (flag.election.reason.tapira == 'col' || flag.election.reason.tapira == 'approval' || flag.election.reason.tapira == 'project' || flag.election.reason.tapira == 'local')]` Tapira voted for what changed there in four years.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.tapira && flag.election.leader.tapira == 'lara' && !(flag.election.reason.tapira == 'col' || flag.election.reason.tapira == 'approval' || flag.election.reason.tapira == 'project' || flag.election.reason.tapira == 'local')]` Tapira stayed with you.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.tapira && flag.election.leader.tapira == 'lucas']` Tapira stayed with Lucas Belzens.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.tapira && flag.election.leader.tapira == 'vando']` Tapira went to Vando Trembolo.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.tapira && flag.election.leader.tapira == 'pm']` Tapira stayed with the Movement and its own candidate.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.tapira && flag.election.leader.tapira == 'solano']` Tapira went to Edvar Solano.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.tapira && flag.election.leader.tapira == 'daur']` Tapira went to Henrick Daur.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.ibira && flag.election.leader.ibira == 'lara' && (flag.election.reason.ibira == 'col' || flag.election.reason.ibira == 'approval' || flag.election.reason.ibira == 'project' || flag.election.reason.ibira == 'local')]` Ibira voted for what changed there in four years.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.ibira && flag.election.leader.ibira == 'lara' && !(flag.election.reason.ibira == 'col' || flag.election.reason.ibira == 'approval' || flag.election.reason.ibira == 'project' || flag.election.reason.ibira == 'local')]` Ibira stayed with you.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.ibira && flag.election.leader.ibira == 'lucas']` Ibira stayed with Lucas Belzens.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.ibira && flag.election.leader.ibira == 'vando']` Ibira went to Vando Trembolo.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.ibira && flag.election.leader.ibira == 'pm']` Ibira stayed with the Movement and its own candidate.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.ibira && flag.election.leader.ibira == 'solano']` Ibira went to Edvar Solano.

`[if: (flag.term_ending == 'reelected' || flag.term_ending == 'defeated') && flag.election.decisive.ibira && flag.election.leader.ibira == 'daur']` Ibira went to Henrick Daur.

`[if: flag.project1_operating || flag.project2_operating || flag.project3_operating || flag.project4_operating]` Planning has filed the opening notices for the sections already in use.

`[if: !flag.project1_operating && !flag.project2_operating && !flag.project3_operating && !flag.project4_operating]` Planning has filed its work in progress with the dates the offices last confirmed.

`[if: flag.legacy.handover == 'owed' && !flag.legacy.reserve]` The works' outstanding payments are attached to the handover. The next Treasury inherits the bill.

`[if: flag.legacy.handover == 'owed' && flag.legacy.reserve]` The handover lists the outstanding payments beside the reserve. The next Treasury can see how much falls due before the first receipts come in.

`[if: flag.legacy.handover == 'unbuilt']` Marne has fitted the whole of Planning's handover onto one page. Beside the list of projects that never got past an appraisal, he's marked the explanation he'd refuse to accept a second time.

`[if: flag.legacy.handover == 'running']` The next minister will find instructions for a service that's already running and a note about the decision still to be made.

`[if: flag.legacy.handover == 'pending']` The appraisal for the next investment is attached. The next office starts the review from Planning's figures.

`[if: flag.address_projects]` The final address named the works already open. Planning has filed the same list, so the next office can be held to the published areas.

`[if: flag.interview_record == 'requests']` When the interviewer asked about the unanswered requests, you read from the handover list. Each request now has the name of the office handling it beside it.

`[if: flag.interview_record == 'delivery']` In the last interview you told a listener where to find the operating notice. It names the office in charge of the first phase.

`[if: flag.interview_record == 'dates']` On the recording of your last interview you can hear the rustle of paper as the interviewer puts her second question away. You gave her the dates already announced.

`[if: flag.project1_access_reply == 'docket']` The first project's uncovered requests have a docket reference. The next office still owes an estimate.

`[if: flag.project1_access_review && !flag.project1_access_reply]` Planning has left the access review with the operating notice. The office still needs instructions for its reply.

`[if: flag.export_terms == 'revised']` The grocer in the capital has a standing booking again. This time he sent Marne a crate full of beans.

`[if: flag.export_terms == 'retained']` The grocer kept his place on the waiting list. His next order went to a warehouse in the capital.

`[if: flag.river_freight_shipping]` The soap works has sent the presses a cake from the latest batch. Six names fit on the wrapper in very small type.

`[if: flag.river_freight_shared && !flag.river_freight_shipping]` At the quay the oil drums are waiting their turn behind the ore.

`[if: flag.river_bus == 'connected']` The market bus waits for the boat. The driver still puts the board in the window.

`[if: flag.river_bus == 'missed']` The market women take the afternoon bus. They send their eggs ahead with relatives.

`[if: flag.river_freight_agreement == 'declined']` The market boat still leaves at the same hour. The six presses have found buyers closer to home.

`[if: flag.rail_export_dispatched && flag.rail_export_order == 'reserved' && flag.rail_export_review != 'released']` Planning has filed the buyer's receipt and the reserved morning timetable. The cooperatives' missed deliveries are on the same file.

`[if: flag.rail_export_review == 'released' && !flag.rail_export_suspended]` The rail operator has filed the buyer's reduced order and the restored cooperative bookings.

`[if: flag.rail_export_suspended]` The port file lists the loads still awaiting a working berth. The original order remains with the buyer.

`[if: flag.rail_export_dispatched && flag.rail_export_order == 'shared']` The rail operator has filed the buyer's first receipt and the shared customs timetable.

`[if: flag.grain_milestone]` The Tapira exchange prints the two overseas bids side by side on its opening sheet. The millers at home have asked for a third column.

`[if: flag.grain_plan == 'estates' && flag.grain_shipped > 0]` The dealers order a second consignment of combines. The labour office in the valley opens on Saturdays to register the seasonal crews looking for work.

`[if: flag.grain_plan == 'cooperative' && flag.grain_shipped > 0]` The cooperative buys the workshop next door. Its first apprentice is the daughter of a tenant who used to bring her father's rent to that address.

`[if: flag.grain_plan == 'public' && flag.grain_shipped > 0 && flag.grain_hold != 'arrears']` Planning keeps the depot routes for next season. Seven districts ask to join. Fontes leaves the price of another fleet in the first budget folder.

`[if: flag.grain_plan == 'public' && flag.grain_hold == 'arrears']` The depots return the keys to the district offices. The drivers' outstanding wages go into the next Treasury statement.

`[if: flag.grain_renewed && flag.grain_premium]` At the last auction the only foreign bidder gets the wheat at the price agreed in the spring. The growers collect their guaranteed payment.

`[if: flag.grain_buyer == 'home' || flag.grain_reserve]` The bakers keep the price printed on their September list until the last week in December.

`[if: flag.grain_buyer && flag.grain_buyer != 'home' && flag.grain_shipped == 0 && !flag.grain_reserve]` The exchange returns the sealed sample to Fontes. The space beside the weight received is blank.

`[if: flag.grain_followup && flag.grain_followup != 'home' && flag.grain_shipped > 0 && !flag.grain_milestone]` The export programme closes below the exchange's target. Its final return gives a weight for each delivery, including the part loads.

`[if: flag.sanitation_remaining_published && flag.sanitation_first_service == 'upper_lane']` Planning has published the lower blocks' outstanding connections and the office holding their estimate.

`[if: flag.sanitation_remaining_published && flag.sanitation_first_service == 'lower_blocks']` Planning has put Tamarin's upper lane on the list of streets still waiting for an order. The notice tells residents where to ask for the estimate.

> `[if: flag.midpoint_letters == 'forwarded']` **Handover clerk:** "The district put its return address on the replies this time. People can write back without going through the palace."

> `[if: flag.mertens_petition_result == 'public_register']` **Caio Mertens:** "The clerk gave the district petition a permanent reference. Anyone can look up which office promised to answer."

> `[if: flag.mertens_petition_result == 'district_contacts']` **Caio Mertens:** "The districts asked whether their ministry contacts will carry over. I left the signed list with the people taking the next set of calls."

> `[if: flag.mertens_break_protected && !flag.mertens_petition_result]` **Caio Mertens:** "My wife told me to thank you for that weekend off. She's already asking where we're going next."

> `[if: flag.pec_passed]` **Livia Harvan:** "I put a copy of the published constitutional text in the front. The orders under it have their own index."

⚙️ One line per enacted constitutional area (`constitution.*`, the count as `pec_electoral_effective`), each a plain record of what the next office inherits. Skeleton lines; no judgement.

> `[if: flag.pec_passed && flag.constitution.representation == 'output']` **Livia Harvan:** "The Senate sits by state output. Ibicuí holds forty-eight seats and Ibira four."

> `[if: flag.pec_passed && flag.constitution.representation == 'population']` **Livia Harvan:** "The Senate sits by population. Ibicuí holds thirty-five seats, and Tapira and Ibira eleven each."

> `[if: flag.pec_passed && flag.constitution.representation == 'equal' && !flag.pec_electoral_effective]` **Livia Harvan:** "The package confirmed twenty seats for each state. Senator Lessa's motion is still in the clerk's drawer."

> `[if: flag.vote.term_lessa == 'passed' && flag.constitution.representation == 'output']` **Handover clerk:** "Lessa's amendment carried at its first sitting. The schedule by state output is in the handover."

> `[if: flag.pec_electoral_effective]` **Livia Harvan:** "The presidential count is one vote for each state. The commission has reprinted its forms."

> `[if: flag.constitution.authority == 'state']` **Livia Harvan:** "The states can take over the services listed here. I've marked the ones they've already taken on."

> `[if: flag.constitution.authority == 'shared']` **Livia Harvan:** "The shared-service clause gives both offices a part in the handover. Where they have signed for a route, the file says who provides the drivers and who takes the requests."

> `[if: flag.constitution.finance == 'retention']` **Livia Harvan:** "The states keep the larger share of what they raise. The federal estimate starts from what is left."

> `[if: flag.constitution.finance == 'equalization']` **Livia Harvan:** "The text protects the equalization payments. The next Treasury will have to account for them in its estimates."

> `[if: flag.constitution.veto == 'line_item']` **Livia Harvan:** "The next president can return one line of a bill and sign the rest."

> `[if: flag.constitution.veto == 'restricted']` **Livia Harvan:** "The Senate can override a bill the next president returns."

> `[if: flag.constitution.emergency == 'review']` **Livia Harvan:** "Temporary orders go to the Senate for review."

> `[if: flag.constitution.emergency == 'restricted']` **Livia Harvan:** "There are no temporary orders any more. Urgent spending waits for an allocation."

> `[if: flag.constitution.immunity == 'senate']` **Livia Harvan:** "Investigators need the Senate's permission before they can investigate a sitting senator."

> `[if: flag.constitution.immunity == 'president']` **Livia Harvan:** "The President is protected from investigation while in office. That protection ends with the term."

> `[if: flag.constitution.immunity == 'both']` **Livia Harvan:** "Senators and the President are both protected from investigation while they hold office."

> `[if: flag.constitution.service == 'merit']` **Livia Harvan:** "The rule calls for competitive selection for the senior posts it covers. The appointment files say which vacancies still have to be advertised."

> `[if: flag.pec_second_lapsed]` **Handover clerk:** "The constitutional sitting closed without a text. The file goes to the next office with the sponsors' signatures."

> `[if: flag.vote.civic_submissions == 'passed' && !flag.civic_right_in_force]` **Livia Harvan:** "The Senate approved the submissions bill. The clerk still needs a commencement notice before councils use it."

> `[if: flag.reform_second_vote && !flag.lessa_second_sitting_closed]` **Handover clerk:** "The sponsors still have our promise of a sitting. Their motion has no recorded vote."

> `[if: flag.lessa_second_sitting_closed == 'withdrawn']` **Handover clerk:** "The sponsors filed our withdrawal alongside the order paper."

> `[if: flag.vote.term_lessa_return == 'failed']` **Handover clerk:** "The second division list went to the sponsors. The existing seat schedule stayed in force."

> `[if: flag.vote.term_lessa_return == 'passed' && flag.constitution.representation == 'output']` **Handover clerk:** "The clerk registered the schedule by state output after the second vote. The handover has the new seat list."

> `[if: flag.equalization_schedule_shared]` **Handover clerk:** "The districts have the dates Treasury gave them for the protected payments. I put the next checks and the contact for missing receipts in the handover."

> `[if: flag.labor_compact]` **Handover clerk:** "The inspectorate has the registered pay agreement and the names of the contractors it covers."

> `[if: flag.communion_service_operating == 'two_kitchens']` **Handover clerk:** "Both kitchens sent their first meal registers to the municipality. The other sites still need equipment."

> `[if: flag.communion_service_operating == 'market_kitchen']` **Handover clerk:** "The Communion filed the first market-kitchen register. The second kitchen stayed with the municipality."

> `[if: flag.communion_service_decision == 3]` **Handover clerk:** "The revised Communion schedule is still in the file. The municipal kitchens have their existing instructions."

> `[if: flag.centre_audit_reply_ready && flag.centre_audit_referral == 'referred']` **Handover clerk:** "The auditor issued the recovery notice for the duplicate payment. The supplier owes a reply. Treasury has yet to record the money coming back."

> `[if: flag.centre_audit_reply_ready && flag.centre_audit_referral == 'evidence_requested']` **Handover clerk:** "The audit office has a copy of the dispatch sheet. The request for the original is still open."

> `[if: flag.initiative.labor_compact && !flag.labor_compact]` **Handover clerk:** "Justice has the contractor and union papers. The existing payroll rules still apply."

> `[if: flag.tekoku_federal_settlement_effective]` **Handover clerk:** "Tekoku is taking new registry applications. Existing pensions are still on the federal schedule."

> `[if: flag.tekoku_heritage_delivered == 'museum' && !flag.tekoku_external_jurisdiction]` **Handover clerk:** "The library has the school-loan register and the librarian's dates for the funded period."

> `[if: flag.tekoku_heritage_report == 'next_edition' && !flag.tekoku_external_jurisdiction]` **Handover clerk:** "They've held the first festival. They'll have to wait for the budget to find out if they can afford another."

> `[if: flag.tekoku_external_jurisdiction == 'independent']` **Handover clerk:** "Tekoku's own registry is open. Treasury has removed the state from the domestic receipts and kept the pension obligations in the transfer file."

> `[if: flag.tekoku_external_jurisdiction == 'union']` **Handover clerk:** "Mondrath has taken over the Tekoku passenger desks. Treasury has removed the state from the domestic receipts and kept the pension obligations in the transfer file."

> `[if: flag.tekoku_assembly_return == 'contested']` **Handover clerk:** "The desks are still giving different instructions. The port clerk sent us the hours and the papers each desk has been taking."

> `[if: flag.tekoku_joint_board_suspended && !flag.tekoku_external_jurisdiction && flag.tekoku_assembly_return != 'contested']` **Handover clerk:** "Tekoku's seats on the joint appointments board are still vacant. The port sent us the shifts it can cover with the staff it has."

> `[if: (flag.tekoku_assembly_return == 'federal' || flag.tekoku_assembly_return == 'independent' || flag.tekoku_assembly_return == 'union') && !flag.tekoku_external_jurisdiction && !flag.tekoku_federal_settlement_effective]` **Handover clerk:** "The assembly's text is in the handover. The federal offices are still working under the current instructions."

> `[if: flag.fund_deferral_turn]` **Alexander Fontes:** "The Fund moved one principal instalment to the first payment after the handover. The new balance and the confirmed date are on Treasury's first page."

> `[if: flag.arrears > 0]` **Alexander Fontes:** "The next Treasury has the outstanding balances and the offices we owe. The current payment schedule is on a separate page."

> `[if: flag.arrears_repaid_total > 0 && !(flag.arrears > 0)]` **Alexander Fontes:** "The Treasury has receipts for the repayments. The overdue balance is cleared."

> `[if: flag.arrears_repaid_total > 0 && flag.arrears > 0]` **Alexander Fontes:** "Treasury's receipts are attached to the part we paid. The ledger carries the rest."

> `[if: flag.fiscal_reimbursement == 'paid']` **Alexander Fontes:** "The districts sent in the receipts for the depot reimbursements. We've paid them in full."

> `[if: flag.fiscal_relief_delivered == 'food_and_seed' && !flag.fiscal_relief_seed_planted]` **Handover clerk:** "Two districts sent receipts for baskets and seed. The next team has the dates for the planting reports."

> `[if: flag.fiscal_relief_seed_planted]` **Handover clerk:** "The cooperative filed the planted acreage for the districts that received seed. The harvest figures are still due."

> `[if: flag.fiscal_relief_delivered == 'food']` **Handover clerk:** "Two districts signed for the additional baskets. The cooperative seed requests are still on file."

> `[if: flag.mognagna_arrival_result == 'confirmed']` **Handover clerk:** "The receiving office confirmed one household arrived, collected its room key, and enrolled its child. The other applications stayed with the district."

> `[if: flag.mognagna_arrivals == 'waiting' || flag.mognagna_arrival_result == 'awaiting_authority']` **Handover clerk:** "The receiving office still owes a confirmation. The households remain on their current relief lists."

> `[if: flag.mognagna_repair_result == 'operating']` **Handover clerk:** "The engineer certified both repaired water points. The dispatch office keeps the trucks on the schedule for settlements beyond them."

> `[if: flag.fiscal_relief_order == 'held']` **Handover clerk:** "The districts' additional relief request is still in the papers. The depot has its current schedule."

> `[if: flag.fiscal_relief_contact]` **Handover clerk:** "The districts have the contact you gave the cooperative. The office can match the outstanding requests to the existing receipts."

> `[if: flag.fiscal_reimbursement == 'ordered']` **Alexander Fontes:** "Treasury has set the money aside for the next payment run. The districts are still waiting for the depot reimbursement."

> `[if: flag.fiscal_reimbursement == 'authorized']` **Alexander Fontes:** "The reimbursement authority is on file. The districts are still carrying the balance."

> `[if: flag.fiscal_payment_instruction == 'senate_estimate' && (!flag.fiscal_reimbursement || flag.fiscal_reimbursement == 'outstanding')]` **Alexander Fontes:** "The depots' receipts are verified. The districts still need payment authority and a date."

> `[if: flag.arenza_charter_in_force]` **Celeste Aroun:** "We've exchanged the signed copies of the charter. The embassy has the date of the next council meeting and the list of matters the council can decide."

> `[if: flag.vassel_member]` **Celeste Aroun:** "Vassel deposited its instrument. The operator added the two evening calls to the joint timetable. Changes to those calls need Vassel's consent."

> `[if: flag.arenza_charter_exchange_due && !flag.arenza_charter_in_force]` **Celeste Aroun:** "Our instrument is registered with the embassy. The exchange remains on its calendar."

> `[if: flag.vassel_accession_due && !flag.vassel_member]` **Celeste Aroun:** "Both members have agreed to let Vassel join. We're waiting for Vassel to send the formal papers."

> `[if: flag.mognagna_title_resolution == 'heard']` **Handover clerk:** "The crossing boundary was corrected. The registry has sent out the review dates. The proposed sale still has its own file."

> `[if: flag.mognagna_title_resolution == 'registered']` **Handover clerk:** "The voluntary sale is on the register. The other two files have their old reference numbers."

> `[if: flag.mognagna_title_resolution == 'held' || (flag.mognagna_title && !flag.mognagna_title_resolution)]` **Handover clerk:** "The three land applications are in the district register. The current map still applies."

> `[if: done.region-mognagna-route && !flag.mognagna_title]` **Handover clerk:** "The boundary correction that came up at the water meeting still has its filing number. The district is working from the old map."

> `[if: flag.mognagna_title_report == 'review']` **Handover clerk:** "Justice still owes the estimate for the next docket. I've left the request on the next team's list."

> `[if: flag.mognagna_title_water == 'served']` **Handover clerk:** "The water office logged the first collection under the confirmed address."

> `[if: flag.mognagna_title_water == 'referred' || flag.mognagna_title_water == 'waiting']` **Handover clerk:** "The district received the parcel confirmation. The household is still waiting for its first collection date."

> `[if: flag.celia_priority_decision == 3]` **Renata Salgado:** "The review found that an instruction from our office went straight to the appointments desk. The hospital now sends those calls to its clinical lead and keeps a record of what was requested."

> `[if: flag.archive_military_registers_open]` **Handover clerk:** "The registrar has the reading-room schedule for the two public registers. The acting Defense Minister has Voss's handover papers. Family replies still go through the registry."

> `[if: flag.marco_route_result == 'later_bus']` **Handover clerk:** "The district has the late bus's last service date. Marco asked for the contact who can renew it. I put that person's number in the file and sent him a copy."

> `[if: flag.livia_handoff_release == 'president' && flag.public_record == 'handover']` **Handover clerk:** "The signed replies are in the file. The incoming office still has to give the release its approval."

> `[if: flag.livia_opp_agenda == 'replies']` **Caio Mertens:** "The clerk has the OPP's question on the Senate agenda. It asks which ministries have answered by the dates in the published replies."

> `[if: flag.livia_opp_agenda == 'estimates']` **Caio Mertens:** "The OPP's estimates submission asks the next Treasury which outstanding commitments it intends to fund. Livia left that question for the hearing."

⚙️ One line for every arc of the term (draft 1, 8.3; endings dossier review, section 5), each with a default so that no arc is silent when its flags were never written: a term cut short, a meeting skipped, a branch not taken. Plain record, no judgement, no figures; narration, so it reads the same whoever is still on the staff. The values are the ones the earlier chapters write; the words for the whole term (`record.*`) are computed by the engine whenever the term ends (src/game/record.ts). Order: security, the files, the benches, Tekoku and the Front, faith, labour and the port, the works, the economy, the debt, abroad, schools and the hub, the Ledger, the campaign, then the people: her family, Marco, Amanda, the rivals, and the course she kept. Safe for every `term_ending`, including the coup and the two resignations (their openings are written with their own scenes).

`[if: flag.record.cartels == 'both']` The Red Tree and the Piranhas are in front of judges. Both case files have hearing dates pencilled on the covers.

`[if: flag.record.cartels == 'one']` There is one fewer organisation collecting its own charges. The district offices still send reports about the one that remains.

`[if: flag.record.cartels == 'dominance']` Ibira is quiet. The order on its river is kept by people nobody elected, and the next president inherits their arrangement or the task of ending it.

`[if: flag.record.cartels == 'won']` The war on the river is over, and the state won it. The boats run every day. The names of the dead from the landing posts are on a wall in Porto Jari, and the river office has filed the notices for the crossings that reopened.

`[if: flag.record.cartels == 'war']` The river is still fought over. A list of the dead is clipped to the reports for the next office.

`[if: flag.cartel_hall]` A woman on the Ibira landing has kept the map she took to your campaign meeting. She got as far as circling the path before the extra chairs filled. Her question never made the minutes.

`[if: flag.record.cartels == 'accommodated']` The arrangement on the river holds. Someone will have to explain it to the next president in person. There's no written record.

`[if: flag.record.cartels == 'active' || !flag.record.cartels]` The Red Tree and the Piranhas are where they were when you took office. Their files are both in the handover.

`[if: flag.files_outcome == 'opened']` The registers of the old regime are open on Thursdays. The reading room has a waiting list.

`[if: flag.files_outcome == 'compact']` Families can collect the recorded fates and burial places. At Sugar Bay the clerk has the row and plot numbers. The officers' names stayed sealed.

`[if: flag.files_outcome == 'curated']` The ministry released a selection of the records. Some of the pages have black lines through them. The Families keep a list of what they still need to see.

`[if: flag.files_outcome == 'sealed']` The files were sealed. The Families still stand outside the palace gate on Thursdays.

`[if: (!flag.files_outcome || flag.files_outcome == 'waiting') && !flag.archive_military_registers_open]` The Families' petition was received in the first year. It goes to the next office with the space for a final answer still blank.

`[if: (!flag.files_outcome || flag.files_outcome == 'waiting') && flag.archive_military_registers_open]` The Families' petition was received in the first year. The two registers are still on view. A list of the records the families still want to see is clipped to the petition.

`[if: flag.families_visit == true]` Rosa Delmar read one name aloud while you stood beside her.

`[if: flag.bench_debts == 'honoured']` What was promised to the benches for their votes was paid. Nothing is owed.

`[if: flag.bench_debts == 'renegotiated']` The benches took less than they were promised and signed for it.

`[if: flag.bench_debts == 'broken']` The benches never got everything the government promised them. Their leaders have said they won't take the palace at its word again.

`[if: !flag.bench_debts]` Nothing is recorded as owed to any bench.

`[if: flag.coalition_offer.cv == 'accepted' || flag.coalition_offer.ca == 'accepted' || flag.coalition_offer.fff == 'accepted']` At least one other party stood beside you at the end and expects a place in the next government.

`[if: !flag.pec_passed && flag.constitution.representation != 'output' && !flag.pec_second_lapsed]` The constitution is the one you swore to: twenty seats for each state, and one count for the presidency.

`[if: flag.tekoku_external_jurisdiction]` Tekoku has left the federation. New applications go to the offices named in the transfer notice. Kunasai still pays the pensions it already awarded.

`[if: !flag.tekoku_external_jurisdiction && flag.constitution.finance == 'retention']` Tekoku keeps more of what it raises. The change is in the revenue schedule. The authority for each service is in the separate notice.

`[if: !flag.tekoku_external_jurisdiction && flag.constitution.finance != 'retention']` Tekoku is a state of the Republic and still says that what it earns should stay there. The question goes to the next office unanswered.

`[if: flag.nf_pact]` The National Front's benches kept the paper they signed with you. Edvar Solano never put his name to it.

`[if: flag.solano_restraint]` The Front took its speakers from the capital off the bill in Atiaiaba.

⚙️ Which Front the term leaves behind (nationalism review round 2, B57): `nf_line` = powers / south, derived at 8.1 from `nf_course`. Unset before chapter 8: no line.

`[if: flag.songbook == 'editors']` The producer read the grandmother's name out at the end of the broadcast. She had to read it again the following week. The family rang in to correct the pronunciation.

`[if: flag.songbook == 'printed']` The children sing the printed verse when the red light comes on. By the last verse the grandmother is singing louder than any of them.

`[if: flag.songbook == 'exchange']` The station keeps a map beside the microphone. Each week the children put a pin in the town that sang them in.

`[if: flag.songbook == 'rule']` The station returned the first recording to the family. The boy plays it for visitors and makes them listen for the woman behind him.

`[if: flag.nf_line == 'powers']` The National Front takes its case against the foreign banks and the Fund from one state meeting to the next.

`[if: flag.nf_line == 'south']` Daur got what he wanted from the delegates, a Front that talks about the South and what the North pays for it.

⚙️ The churches (review round 2: author's decision D4; religion review, changes 2 and 3; B24, B66, B67, B68, B69). The arc is the old institution losing ground (the Communion) against the growing, more fervent one (the Tabernacle and its party). "The Front" alone is the National Front; this party is "Faith and Family". Added: one line each for the Communion's payoff, the donations register, the day of prayer, the tour with Elom Durres, the voluntary hour and a vigil that was cleared or met; the default line is silent whenever any church received something.

`[if: flag.constitution.religion == 'communion']` The Communion has the opening service of the Senate by right. The Archbishop's office has named a former headmistress to speak for it at the syllabus hearings.

`[if: flag.constitution.religion == 'tabernacle']` The Tabernacle is the state church. Pastor Baal has asked for the opening service to be televised. Muul has put the night school on the agenda for the first hearing at Education.

`[if: flag.constitution.religion == 'secular']` The new edition of the constitution guarantees a secular Republic. The Education ministry has returned both churches' requests for a permanent place at the syllabus hearings.

`[if: flag.family_hour_moved && flag.curriculum_answer == 'kept']` The late vote moved the family hour past the final bell. Kaval's letter of resignation predates the vote.

`[if: flag.faith_concession == 'after_school' && flag.curriculum_answer != 'voluntary' && flag.curriculum_answer != 'kept']` The head keeps two sets of keys in her drawer. On Thursdays a volunteer from the Tabernacle collects one after the last class.

`[if: !flag.constitution.religion && flag.faith_table == 'parish' && flag.communion_service_operating && flag.holy_visit == 'state']` The Senate clerk returns the vicar's draft order of service. He encloses a copy of the rule that leaves the invitation to the chair. The parish meal contract goes through on the same day's post.

`[if: !flag.constitution.religion && flag.fff_endorsement_announced && !flag.cabinet_betrayed.fff && flag.pulpit_tour && flag.faith_table == 'tabernacle']` Asked how his church came to run the meal service, Muul brings a municipal agreement and the conference circular to the interview. The constitution stays on the shelf behind him.

`[if: flag.holy_visit == 'state']` The invitation to the Holy Father went out in the name of the Republic. Faith and Family's leaders still refer to the date it was issued.

`[if: flag.rival_dead == 'solano' && flag.fff_endorses == 'solano']` Some halls read out Daur's name. In others the pastors put the last letter from Solano back in the drawer and leave the choice to the congregation.

`[if: flag.rival_dead != 'solano' && flag.fff_endorses == 'solano' && !(flag.fff_endorsement_announced && flag.cabinet_betrayed.fff)]` Faith and Family's pastors read Solano's name from their pulpits.

`[if: flag.rival_dead != 'solano' && flag.fff_endorsement_announced && flag.cabinet_betrayed.fff]` The first Faith and Family circular backs your ticket. The second, issued after the cabinet change, tells the halls to campaign for Solano. Muul has kept both in the folder with the meal-centre bill.

`[if: flag.fff_endorsement_announced && !flag.cabinet_betrayed.fff]` Faith and Family endorsed you on written terms. The meal-centre appropriation it was promised is the first item it will ask the next Senate for.

`[if: flag.curriculum_answer == 'kept' && flag.faith_concession == 'curriculum']` The family hour is on the school timetable. A head teacher has written to ask how to mark the register when a parent takes a child home.

`[if: flag.curriculum_answer == 'withdrawn' && flag.faith_concession == 'withdrawn']` The family hour came off the timetable. The head sent the ordinary school hours home in every child's bag.

`[if: flag.curriculum_answer == 'voluntary']` The family hour became a voluntary hour after class, in a room the school lends. Faith and Family counts it as a promise half kept.

`[if: flag.faith_concession == 'holiday']` There is a national day of prayer on the calendar. The schools close for it.

`[if: flag.faith_concession == 'kitchens']` The church meal halls pay no municipal fees. The parish kitchens were freed by the same signature.

`[if: flag.pulpit_tour]` Eleven congregations in Tapira and Mognagna saw you in their pulpit beside Elom Durres. He is preaching on Wednesday nights now.

`[if: flag.church_donations_position == 'register' || flag.vote.church_donations == 'passed' || flag.vote.church_donations == 'watered']` Each congregation has to enter its donations in the public register. The halls have continued to object to the rule.

`[if: flag.vigil_response == 'cleared']` The Esplanade was cleared once, on a Wednesday night. The Tabernacle keeps the date.

`[if: flag.vigil_response == 'muul' || flag.vigil_response == 'concession']` People took the government's offer home from the Esplanade. They haven't gathered there for another vigil.

`[if: flag.vigil_response == 'run']` The Wednesday vigil still gathers on the Esplanade. The police keep the road open.

⚙️ The year's count at Sugar Bay (`party-faith-count`, 7.2): the one room of the term where the old church and the Tabernacle sat together. One line by what Lara signed there (`faith_table`); a president who signed nothing has no line.

`[if: flag.meal_route == 'estate']` The estate office sends the kitchens a list of stops every month. The tenants at the bend still have to collect their meals in town.

`[if: flag.meal_route == 'bend']` The cook sends a second crate down to the bend. The council pays a local driver for that stretch. Almeida still supplies the water trucks.

`[if: flag.constitution.religion == 'secular' && flag.tabernacle_visit_status == 2 && !flag.tabernacle_spoke && !flag.pulpit_tour]` The clerk files a photograph of you at your mother's church under family visits. There is no speech to attach to it.

`[if: flag.vote.church_donations == 'passed' && flag.faith_table == 'law']` After you refuse their joint exemption request, the Archbishop and Baal file a single appeal against the tax. They have agreed to split the solicitor's bill.

`[if: flag.faith_table == 'common']` In Sugar Bay there is a hall by the bus station with two names over the door. The Tabernacle serves there on Wednesdays and the parish on Thursdays. Pastor Baal has not been inside.

`[if: flag.faith_table == 'tabernacle']` In the south the municipal meals pass through the Tabernacle's halls. The parish kitchens still open at noon and are in no book.

`[if: flag.faith_table == 'parish']` The parishes kept the first line of the municipal meal book for another year. The halls are still asking for the second.

`[if: flag.faith_table == 'open']` The municipal meal book is one list now. Any kitchen that admits whoever comes may be entered in it, and both churches are.

`[if: flag.faith_table == 'law' && flag.vote.church_donations != 'passed']` The Archbishop and Pastor Baal signed one paper together, and you refused it. They have not signed another.

`[if: flag.faith_table == 'exempt']` A sack of beans given to a church kitchen is not entered in the register. The cheques still are.

`[if: flag.faith_table == 'trucks']` The state's trucks are promised to both churches' kitchens for the next dry season. The order is in the Health ministry's file.

`[if: !done.party-faith-count && (flag.centre_grant_request == 'municipal' || flag.centre_grant_request == 'costed') && chapter == 8]` The clerk in Sugar Bay has carried last year's list forward. The cook at the depot must wait for the next count to apply in her own name.

`[if: flag.faith_table == 'direct']` At the town hall in Sugar Bay, the chapel cook and the woman from the bus depot queue at the same window with their receipts. Alzira counts hers before she leaves. On the way back to the depot she stops at the grocer’s.

`[if: flag.faith_table == 'municipal']` The town hall pays for a second sitting at the municipal kitchen. The depot still buys its own beans. Drivers finishing late can eat at the municipal hall.

`[if: flag.meal_receipt == 'runner']` The name beside a meal carried home is the runner's. The first time the auditor checks the book, the cook can account for every plate that went upstairs.

`[if: flag.meal_receipt == 'return']` The kitchens keep the returned slips from meals taken home. On the top one a woman has written that her father would like a smaller helping of rice.

`[if: flag.meal_receipt == 'council']` The council has the driver’s copy of the form on its agenda. In the space for a witness his father has written the time the plate arrived.

`[if: flag.fff_meals_separate]` Copies of the cooks’ accounts are available at the town hall. The chapel cook keeps one on the shelf with the scales. People who stop by to ask him about the election sometimes stay to look at what a lunch costs.

`[if: flag.fff_endorsement_counteroffer && !flag.fff_endorsement_announced]` The conference keeps the programme Lara sent back. The press copy in Muul's folder still has two empty spaces for signatures.

`[if: flag.faith_table == 'witness']` Your name is in the Sugar Bay meal book for one year, as a witness, under the Archbishop's and Pastor Muul's.

⚙️ Checked against the year's count on 3 December (the endings reviewer's job, done by the fixer). Two pairs could contradict each other and no longer can: a president the Communion thought well of who then signed the municipal meals over to the Tabernacle on Baal's camera (`faith_table == 'tabernacle'`) does not read that she "did not hurry that along"; and where the Archbishop signed the common hall or kept the parishes' place (`communion_stood`), he is not also said to have stopped asking for an audience.

`[if: flag.faith_table != 'tabernacle' && (flag.communion_stood || (opinion.communion >= 2 && (flag.holy_visit == 'state' || flag.communion_service_operating)))]` The Communion's parishes are emptier than they were four years ago. They say this government did not hurry that along.

`[if: (flag.fff_endorsement_announced || flag.pulpit_tour || flag.faith_concession == 'curriculum' || flag.faith_table == 'tabernacle') && opinion.communion <= -1 && !flag.communion_stood]` Archbishop Therecio has not asked for an audience since the Tabernacle was given what it asked.

`[if: !flag.constitution.religion && (!flag.holy_visit || flag.holy_visit == 'pastoral' || flag.holy_visit == 'declined') && !flag.fff_endorses && !flag.fff_endorsement_announced && !flag.curriculum_answer && !flag.faith_concession && !flag.communion_service_operating && flag.communion_kitchens != 'offered' && !flag.pulpit_tour && flag.faith_table != 'common' && flag.faith_table != 'tabernacle' && flag.faith_table != 'open' && flag.faith_table != 'exempt' && flag.faith_table != 'trucks' && flag.faith_table != 'direct' && flag.faith_table != 'municipal' && flag.faith_table != 'parish']` The churches are where they were. No church was given state money or a say in the timetable.

⚙️ Crises that were survived (endings review round 2, B31): one plain line each, so a crisis the president came through is on the last page and not only in the address. Each reads a flag its own scene wrote.

`[if: flag.authority_survived]` The Senate archive holds the order issued the night the officers tried to remove you and backed down.

`[if: flag.delegation_answer == 'refused']` A delegation of senators once asked for your resignation and was shown the door. They brought no case.

`[if: flag.delegation_answer == 'programme']` A delegation of senators once asked for your resignation and left with a programme that both sides signed.

`[if: flag.palace_incident_outcome == 'guard' || flag.palace_incident_outcome == 'safeguard' || flag.palace_incident_outcome == 'survived']` Someone tried to kill you in the palace and failed. The review of that day is filed with the guard's roster.

`[if: flag.crisis_nf_mobilization && flag.nf_rally_response == 'answered']` When the National Front filled the square in Atiaiaba, you went up and answered it.

`[if: flag.crisis_nf_mobilization && flag.nf_rally_response == 'policed']` When the National Front filled the square in Atiaiaba, federal police emptied it by ten.

`[if: flag.crisis_nf_mobilization && flag.nf_rally_response != 'answered' && flag.nf_rally_response != 'policed']` The National Front filled the square in Atiaiaba once, and the government let the day pass.

`[if: flag.strait_crisis_resolved]` The port of Katanaí has the instructions from the settlement of the Strait dispute.

`[if: flag.port_settlement == 'compact' || flag.port_settlement == 'strike_deal']` The port works under an agreement both sides signed.

`[if: flag.port_settlement == 'indexed' || flag.port_settlement == 'sectoral' || flag.port_settlement == 'wage_floor']` The port payroll office has posted the agreed rates and the date of the next review.

`[if: flag.port_settlement == 'plain']` The port kept the existing agreement. The dockers' grievance went into the handover with it.

`[if: flag.port_settlement == 'lapsed' || flag.port_settlement == 'held_out' || flag.strike_unresolved]` The port's dispute was never settled. It is the first file on the next Labour desk.

`[if: !flag.port_settlement && !flag.strike_unresolved]` The port loaded its ships and nobody signed anything new.

`[if: flag.minimum_wage == 'raised']` There is a higher national wage floor.

`[if: flag.minimum_wage == 'indexed']` The national wage floor is tied to output. The first increase depends on the figures.

`[if: flag.compact_enforced == 'waived']` The one time the labour compact was tested, the contractor paid nothing.

`[if: flag.occupation == 'settled']` Forty families in Mognagna hold titles to a corner that was fallow for eleven years.

`[if: flag.occupation == 'evicted']` Forty families were cleared from a corner of an estate in Mognagna a week before their harvest.

`[if: flag.occupation == 'left' || (flag.coronel_pact && !flag.occupation)]` Forty families are still camped on a corner of an estate in Mognagna. The Governor has the file.

`[if: flag.water_keys == 'municipal']` The cistern plan assigns keys to the municipalities' well-keepers. The water office's notices give the sites people can use.

`[if: flag.water_keys == 'state']` The cistern plan assigns the keys to the state utility. Its dispatch office answers for the opening dates.

`[if: flag.water_keys == 'estates']` Under the signed plan the keys to the cisterns hang in the estates' houses. The district list gives the address for each site as it opens.

`[if: flag.project1_operating == 1 || flag.project2_operating == 1 || flag.project.1 == 'operating']` At Tauá the site notice marks which part of the signed work is in use. The access papers still carry the boundaries for each landing.

`[if: (flag.project1_operating == 2 || flag.project2_operating == 2 || flag.project.2 == 'operating') && (!flag.hub_missing || flag.hub_missing == 'none')]` The hub in Atiaiaba has students in its classrooms.

`[if: flag.hub_missing == 'both']` The hub in Atiaiaba has students in its lecture rooms. The university still needs a preparatory course and a partner to run the laboratories.

`[if: flag.hub_missing == 'training']` The laboratories in Atiaiaba have staff. A shortage of trained students leaves places empty each term.

`[if: flag.hub_missing == 'partner']` Students in Atiaiaba finish their coursework and go elsewhere for laboratory placements.

`[if: flag.project1_operating == 3 || flag.project2_operating == 3 || flag.project.3 == 'operating']` Water reaches villages in Mognagna that used to wait for a truck.

`[if: flag.project1_operating == 4 || flag.project2_operating == 4 || flag.project.4 == 'operating']` Trains run from Tapira on the section listed in the freight notice. The yard has booking hours for the growers.

`[if: flag.project1_operating == 5 || flag.project2_operating == 5 || flag.project.5 == 'operating']` The Ibira river office publishes the stops the boats can use. The landings still waiting have their own list.

`[if: flag.project1_operating == 6 || flag.project2_operating == 6 || flag.project.6 == 'operating']` The first streets of Vila Tamarin are connected to the sewer.

`[if: flag.record.economy_direction == 'state']` Public ownership and the tax decisions are filed separately. The public-service estimates start from the shares the government kept or took on.

`[if: flag.record.economy_direction == 'market']` The outgoing Treasury puts the private operators' contracts beside the tax schedules. The next budget has to account for both.

`[if: flag.record.economy_direction == 'mixed']` Some of the contracts leave the public offices in charge. On the others the estimates say what the private operators are meant to pay.

`[if: flag.record.economy_direction == 'none' || !flag.record.economy_direction]` Who owns what, and who is taxed, is as you found it.

`[if: flag.record.economy_outcome == 'growth']` Kunasai produces more than it did when you took office.

`[if: flag.record.economy_outcome == 'stagnation']` National output is close to where it was at the start of your term.

`[if: flag.record.economy_outcome == 'contraction']` Kunasai produces less than it did when you took office.

`[if: flag.record.education == 'rose']` The school returns show improvement over the numbers Education filed when you came to office.

`[if: flag.record.education == 'fell']` The school returns are worse than the ones Education filed at the start of the term. The districts have sent their plans for the next year.

`[if: flag.record.debt == 'less']` The balance is less than you found.

`[if: flag.record.debt == 'more']` The balance is more than you found.

`[if: flag.record.debt == 'same' || !flag.record.debt]` The balance is about what you found.

`[if: flag.record.debt_holder == 'zharan']` The next Treasury inherits the share refinanced by Zharan's bank. The terms for the terminal are attached.

`[if: flag.record.debt_holder == 'federation']` The next Treasury inherits the share refinanced by the Federation. The river cooperation clause has its own file.

`[if: flag.record.debt_holder == 'savers' && !flag.forecast_bonds_published]` A good part of it is owed to Kunasaians who bought the bonds.

`[if: flag.forecast_bonds_published]` The bus drivers’ pension committee has filed the public schedule beside its bond statements. At its last meeting a driver used the two sheets to check what the Treasury had paid his fund.

`[if: flag.record.debt_holder == 'repudiated' || flag.record.debt_holder == 'default']` Treasury has filed the notice about the disputed debt alongside the amounts lenders still claim.

`[if: flag.record.debt_holder == 'fund' || !flag.record.debt_holder]` It is owed to the Fund, on the Fund's schedule.

`[if: flag.treasury_kept == 'reserve']` Fontes left a reserve on the first page of the handover.

`[if: flag.creditor_answer == 'default']` The creditor's request went unanswered. Treasury has the terms the creditor can invoke.

`[if: flag.record.abroad == 'limited' || !flag.record.abroad]` Abroad, Kunasai signed little and owes little.

`[if: flag.record.abroad == 'balanced']` Abroad, Kunasai dealt with the Federation and with Zharan and belongs to neither.

`[if: flag.record.abroad == 'federation']` Abroad, Kunasai is counted among the Federation's friends.

`[if: flag.record.abroad == 'zharan']` Abroad, Kunasai is counted among Zharan's partners.

`[if: flag.record.abroad == 'dependent']` Abroad, Kunasai's terms are set by those it owes.

`[if: flag.record.abroad == 'bloc']` Abroad, Kunasai sits at one table with its neighbours.

`[if: flag.record.abroad.mondrath]` Relations with Mondrath remain strained. The first week's papers for the next president include the file on the Strait.

`[if: flag.strait_outcome == 'mediated']` The neighbours helped settle the inspection dispute. The port has the terms under which passage resumed.

`[if: flag.strait_outcome == 'rerouted']` Katanaí's operators sent cargo by other berths during the inspections. The port has filed what that cost per tonne.

`[if: flag.strait_outcome == 'conceded']` The port has the terms accepted to end the dispute with Mondrath. The next office can see which charges went on the shipping accounts.

`[if: flag.strait_outcome == 'standoff']` The file on passage through the Strait stays open. The last instructions for shipping are clipped to the front.

`[if: flag.veldmoor_member]` The Federal University of Tekoku has a seat on the council of the Royal Academy of Veldmoor.

`[if: flag.veldmoor_terms == 'academy' && flag.veldmoor_condition && !flag.veldmoor_member]` The joint programme has its own agreement. The council's reply on the university's seat is filed separately.

`[if: flag.tarev_outcome == 'held']` Tarev reopened the river crossings when it chose to. The traders of Ibira remember the weeks on the wrong bank, and whose line they were waiting on.

`[if: flag.tarev_outcome == 'zharan']` Tarev's crossings opened in a week, on a telephone call from Zharan. The favour is not written anywhere.

`[if: flag.tarev_outcome == 'regional']` Tarev's crossings opened after the neighbours spoke together. Nobody in Tarev could say which of them had asked.

`[if: flag.arenza_freeze == 'lapsed']` Arenza's new government left the charter off its legislature's agenda. Earlier customs papers stay in their own file.

`[if: flag.sugar_bay_saturday == 'waiting']` At Sugar Bay the packing house has put a chair beside the office telephone for anyone waiting for the clinic to ring.

`[if: flag.sugar_bay_saturday == 'extra']` The last patient through the door on Saturday came back on Thursday with her father. He had kept his appointment.

`[if: flag.sugar_bay_saturday == 'moved']` The packing house got its Saturday. One Thursday patient came on the bus anyway. The number on his card belonged to the previous tenant.

`[if: flag.hill_schools == 'local']` On Sundays the two teachers meet halfway along the ridge. The appointments board has asked the district to send the names of everyone it passed over.

`[if: flag.hill_schools == 'relief']` The relief teachers left the keys with the driver at the end of term. He took the children down to the valley again on Monday.

`[if: flag.hill_schools == 'bus']` The valley school has moved breakfast half an hour earlier for the children who come down from the ridge.

`[if: flag.hub_intake == 'full']` The hub's first class started on the day it was promised.

`[if: flag.hub_intake == 'reduced' && !flag.hub_evening]` The hub's first class is small and meets in borrowed rooms.

`[if: flag.hub_evening]` By the end of term the evening class had repaired three of the university's old instruments. The man on the factory floor heard his name over the loudspeaker in the last week of term. A day place had come open.

`[if: flag.hub_intake == 'returnees']` The hub's first class meets in borrowed rooms. The researchers who came home from Veldmoor took turns teaching it. Their names are on the timetable beside the door.

`[if: flag.strawberry_status == 'leaving' || flag.strawberry_status == 'relocated']` Strawberry moved its engineers abroad. Graduates in Tekoku are now applying for jobs overseas.

`[if: flag.strawberry_status == 'retained']` Strawberry stayed, and hires from Tekoku's university.

`[if: flag.late_service_public]` A head teacher puts the district return on the gate. Each time somebody comes to mend something she lets the children cross it off.

`[if: flag.late_service_followup]` In the handover box the district replies are filed by the date each office promised to write back. The first folder is marked Monday.

`[if: flag.kaval_resigned]` Helena Kaval left the cabinet before the end.

`[if: flag.initiative.basic_education]` There are teachers in classrooms that had none, and most of them have asked to stay.

⚙️ The physics student of 1.3 (education review round 2, B22; education specialist, 3 December): what Lara told her in January of the first year, answered by where she is now. Exactly one line by `grad_student`, and none for the president who answered the class with the children who never reached it (`floor_first`). An older block of three lines about "the graduate" printed beside this one on every route and contradicted it for "come back" with a hub; it was removed.

`[if: flag.grad_student == 'come_back' && flag.hub_intake]` The physics student you told to go and come back is in the hub's first class.

`[if: flag.grad_student == 'come_back' && !flag.hub_intake]` The physics student you told to go and come back writes to the ministry once a year. She has not come back.

`[if: flag.grad_student == 'asked_stay' && (flag.strawberry_status == 'leaving' || flag.strawberry_status == 'relocated')]` The physics student you asked to stay left with Strawberry's engineers.

`[if: flag.grad_student == 'asked_stay' && !(flag.strawberry_status == 'leaving' || flag.strawberry_status == 'relocated')]` The physics student you asked to stay is still in Atiaiaba.

`[if: flag.syllabus_answer == 'kept' || (flag.curriculum_answer == 'kept' && flag.nf_pact == 'curriculum')]` The history teachers have had to set the exam again. The chapters the National Front struck out are still in the children's books.

`[if: flag.syllabus_answer == 'withdrawn' || flag.history_list_withdrawn || (flag.curriculum_answer == 'withdrawn' && flag.faith_concession != 'withdrawn')]` At Sugar Bay the history teachers give the exam they set in the spring. The questions on the disputed chapters are on the back.

`[if: flag.veldmoor_terms == 'academy']` Two rooms at the university in Atiaiaba have the Veldmoor Academy's name on the door, and its rules on the wall.

`[if: flag.veldmoor_terms == 'places']` Kunasaian researchers hold places at the Veldmoor Academy. Some have written that they mean to come home.

`[if: flag.market_access_reply == 'legislate' || flag.market_access_reply == 'original']` The draft handset pilot went to the legislative offices. The tariff schedule has no commencement date for it.

`[if: flag.market_access_reply == 'close']` The handset talks with the Federation were closed.

⚙️ The default line about the schools, and the housekeeper's niece (education and personal-arc specialists, 3 December). When Lara asked the housekeeper about her family on the first morning (`household_asked`) the line is carried by the niece, and it reads Lara's own Education choices: the inherited total, a raised total that stayed free, a school that families pay for, or a cut. The public version follows the same budget and fee decisions when Lara never asked about the family.

`[if: !flag.hub_intake && !flag.strawberry_status && !flag.kaval_resigned && !flag.initiative.basic_education && !flag.household_asked && flag.budget.education != 'cut' && flag.budget.education != 'regular' && flag.budget.education != 'high' && flag.control.education != 'mixed' && flag.control.education != 'private']` The schools ran as before. The vacant posts are still vacant.

`[if: !flag.hub_intake && !flag.strawberry_status && !flag.kaval_resigned && !flag.initiative.basic_education && !flag.household_asked && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private']` The larger Education budget kept teachers on the payroll. In September the district sent parents the names beside the classes their children would take.

`[if: !flag.hub_intake && !flag.strawberry_status && !flag.kaval_resigned && !flag.initiative.basic_education && !flag.household_asked && flag.budget.education != 'cut' && (flag.control.education == 'mixed' || flag.control.education == 'private')]` The enrolment forms for the later years now come with a bill. The district office takes payment on the same morning it gives out the timetables.

`[if: !flag.hub_intake && !flag.strawberry_status && !flag.kaval_resigned && !flag.initiative.basic_education && !flag.household_asked && flag.budget.education == 'cut' && !((flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private')]` The district timetable still lists the schools that lost their final two years. Beside each address someone has written the bus that goes on to the next school.

`[if: !flag.hub_intake && !flag.strawberry_status && !flag.kaval_resigned && !flag.initiative.basic_education && flag.household_asked && flag.budget.education != 'cut' && flag.budget.education != 'regular' && flag.budget.education != 'high' && flag.control.education != 'mixed' && flag.control.education != 'private']` The schools ran as before. The housekeeper's niece finished the year without a mathematics teacher.

`[if: !flag.hub_intake && !flag.strawberry_status && !flag.kaval_resigned && !flag.initiative.basic_education && flag.household_asked && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private']` No new school programme was begun, and the larger Education budget kept the posts filled. The housekeeper's niece has her mathematics teacher.

`[if: !flag.hub_intake && !flag.strawberry_status && !flag.kaval_resigned && !flag.initiative.basic_education && flag.household_asked && flag.budget.education != 'cut' && (flag.control.education == 'mixed' || flag.control.education == 'private')]` The schools ran as before, and families now pay for the later years. The housekeeper's sister pays for her girl.

`[if: !flag.hub_intake && !flag.strawberry_status && !flag.kaval_resigned && !flag.initiative.basic_education && flag.household_asked && flag.budget.education == 'cut' && !((flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private')]` The Education budget was cut and stayed cut. The housekeeper's niece takes two buses to a school that still has its last two years.

`[if: flag.press_story == 'published']` The Ledger printed the document it obtained. The next office has the clipping with the government's correspondence.

`[if: flag.press_pressured]` The Ledger held a story because its owner was asked to. He has not kept the request to himself.

`[if: flag.forum_publication_undertaking]` The forum transcript carries your promise to publish when applications reached each office and when applicants should expect a decision.

`[if: flag.lectern_answer == 'correct']` The station received your correction with the source for it. The campaign clerk put a copy beside the rival's broadcast.

`[if: flag.lectern_answer == 'restated']` The station received the same paragraph you read in your address. The campaign file has the marked transcript.

`[if: flag.lectern_answer == 'unanswered']` The last item in the campaign file is your rival's reply to the address. Your office issued no further statement.

`[if: flag.campaign.boast.ibicui || flag.campaign.boast.mognagna || flag.campaign.boast.tekoku || flag.campaign.boast.tapira || flag.campaign.boast.ibira]` At one of your meetings, people in the audience challenged a promise they said your record gave them little reason to believe.

`[if: flag.record_focus == 'honest']` The campaign opened with a list of the work still to be done.

`[if: flag.celia_died]` Your mother did not see the end of the term.

`[if: flag.sister_application == 'receipt']` Your sister sends you a photograph of the interview notice. Beside the number in print is the one she copied down at lunch.

`[if: flag.sister_application == 'independent']` Your sister rang the office on Monday. They had her application. She tells you this herself, a fortnight later, when you remember to ask.

`[if: !flag.celia_died && flag.late_family_visit == true]` In Vila Tamarin your mother has kept a place at the Saturday table.

`[if: !flag.celia_died && flag.late_family_visit != true]` In Vila Tamarin your mother still waits for a Sunday visit.

⚙️ The household voice (author, 2 December 2026): one line for the housekeeper of the residence (`household_1`, a placeholder; `household-first-morning` and the four moments after it), only when Lara sat down with her on the first morning and asked about her family or her street (`household_asked`; personal-arc specialist, 3 December: a president who took her cup and left does not read about the housekeeper's mother as if she knew her). It is the epilogue's line about how ordinary people live, carried by the one ordinary person Lara knew: the same six faces as `household-election-eve`, read from the real state of the country (order and fear, a cut service, a state that delivered, a market boom, a middle road, a quiet term). Exactly one prints. Plain record, no figures.

`[if: flag.household_asked && (done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60)]` The housekeeper's mother does not open her door after dark. Her brother's boy meets the housekeeper at the bus stop every night.

`[if: flag.household_asked && !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && (flag.budget.health == 'cut' || flag.budget.education == 'cut')]` The housekeeper stopped saying at the market where she works. Her mother goes to the clinic before it is light, on the days it opens.

`[if: flag.household_asked && !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && (flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private')]` The housekeeper's mother sees a doctor on the day she needs one and comes home with the medicine. Her sister's girl has her teachers and her books. On her street they say your name the way they say a neighbour's.

`[if: flag.household_asked && !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && output@ibicui >= 1100]` The housekeeper's brother has a shop by the port gate with the family's name over the door. Her mother says the money went to the other side of the road.

`[if: flag.household_asked && !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && output@ibicui < 1100 && flag.state_provision >= 1.5]` At the housekeeper's house things are better than when you came, and some of it now has a price. Her mother says you did not lie to her.

`[if: flag.household_asked && !(done.term-palace-incident || flag.cartel_war == true || flag.cartel_dominance || stability@mognagna < 60) && !(flag.budget.health == 'cut' || flag.budget.education == 'cut') && !(flag.state_provision >= 3.5 && (flag.budget.health == 'regular' || flag.budget.health == 'high') && flag.control.health != 'mixed' && flag.control.health != 'private' && (flag.budget.education == 'regular' || flag.budget.education == 'high') && flag.control.education != 'mixed' && flag.control.education != 'private') && output@ibicui < 1100 && flag.state_provision < 1.5]` At the housekeeper's house things are as they were on the first morning. Her mother says you kept the roof on.

`[if: flag.marco_on_stage]` Marco Prestes stood on a platform with you and reminded you what the kitchen had asked for.

`[if: flag.rival_order == 'referred']` The district officers named in your referral stand down. Justice sends the same notice to each of the parties contesting the election.

`[if: flag.rival_order == 'debate' && flag.service_closed]` The district boards ask the broadcasters for a copy of the pledge you made in the last debate.

`[if: flag.rival_dead == 'lucas']` `[flag: legacy.capital_leader = vando]` The Capital Party enters Lucas Belzens's last programme in its minutes. Vando Trembolo has the delegates vote separately on every clause about land.

`[if: flag.rival_dead == 'solano']` `[flag: legacy.front_leader = daur]` The National Front returns to its founder. The first circular under Henrick Daur's name goes to the state chairs in Tekoku.

`[if: flag.succession_response == 'inquiry']` `[flag: legacy.political_inquiry = sworn]` The Senate publishes your undertaking to appear under oath. The former officers will give evidence at the same sitting.

`[if: flag.succession_response == 'defy']` `[flag: legacy.political_inquiry = summons]` The Senate votes to summon you. The motion carries with votes from both opposition benches.

`[if: flag.appeal_result == 'carried']` The panel's decision is the first entry in the new register of appeals. The first names underneath it belong to three dock delegates.

`[if: flag.appeal_result == 'lost']` Two of the delegates you reinstated are still negotiating with the shipping line. The third has gone back to working Fridays.

`[if: flag.appeal_result == 'files']` The association secretaries publish their files, including the district office's endorsements in the last union election.

`[if: flag.quay_rate]` The Saturday supplement survives the election. It appears on the pay sheets at all three gates.

`[if: flag.quay_voice == 'commission' && !flag.service_closed]` When the next dock elections fall due, the port posts the date for a meeting with the appointed committee instead.

`[if: flag.quay_voice == 'ballot' && flag.quay_ratified]` The Saturday agreement comes up for renewal. The crews ask for the same three delegates.

`[if: flag.service_closed && flag.quay_voice == 'commission']` Back at the port, the elected delegates put their first motion to the crews. The question is whether to restore the Saturday sailing.

`[if: flag.valadares_dead]` The independent bench keeps the working copy of Irene Valadares's budget amendment. Her successor moves it at the next sitting.

`[if: flag.bench_answer == 'floor' && !flag.valadares_dead]` Irene Valadares wins a second ballot, this time for a seat on the budget committee.

`[if: flag.marco_platform_signed && !flag.marco_on_stage && flag.marco_bond != 'broken']` Marco Prestes kept the sheet with your signature in the kitchen.

`[if: flag.cv_price == 'warned' || flag.marco_bond == 'broken']` Marco Prestes spoke for another candidate.

`[if: !flag.marco_platform_signed && flag.cv_price != 'warned' && flag.marco_bond != 'broken' && !flag.marco_on_stage]` Marco Prestes voted and did not say for whom.

`[if: flag.candidate == 'cp' && !((flag.port_settlement == 'strike_deal' || flag.port_settlement == 'compact' || flag.port_settlement == 'indexed' || flag.port_settlement == 'sectoral') && flag.marco_bond == 'held')]` The Workers' Confederation printed the Movement's candidate on its posters.

`[if: flag.candidate == 'cp' && (flag.port_settlement == 'strike_deal' || flag.port_settlement == 'compact' || flag.port_settlement == 'indexed' || flag.port_settlement == 'sectoral') && flag.marco_bond == 'held']` The Workers' Confederation printed no name on its posters.

`[if: flag.amanda_status == 'witness']` Amanda Troes kept every notebook. She has said she will give them to whoever has a right to ask.

`[if: flag.amanda_status == 'shield']` Amanda Troes kept every notebook, and has said nothing about what is in them.

`[if: flag.amanda_status == 'resigned' || flag.amanda_status == 'estranged' || flag.amanda_status == 'moved_on']` Amanda Troes left before the end. Her notebooks went with her.

`[if: flag.amanda_status == 'her_call']` Amanda Troes stayed to the last day, on terms she set herself.

`[if: !flag.amanda_status || flag.amanda_status == 'stayed']` Amanda Troes stayed to the last day.

`[if: flag.rival_dead != 'lucas' && flag.candidate != 'cp' && !(flag.lucas_return && (flag.lucas_workshop == 'daughter' || flag.lucas_return == 'apology')) && flag.bond.lucas >= 2 && !flag.lucas_breach]` Lucas Belzens opposes you in public and still takes your calls.

`[if: flag.rival_dead != 'lucas' && flag.candidate != 'cp' && !(flag.lucas_return && (flag.lucas_workshop == 'daughter' || flag.lucas_return == 'apology')) && !(flag.bond.lucas >= 2) && !flag.lucas_breach]` When someone asks Lucas Belzens about you in an interview, he calls you President Vento. He answers the question and takes the next one.

`[if: flag.rival_dead != 'lucas' && flag.candidate != 'cp' && flag.lucas_breach]` Lucas Belzens has a standing instruction for his office. When you call, a secretary stays on the line.

⚙️ On a Capital Party run Lucas Belzens was her running mate (author's decision, 1 December 2026), and the Movement ran its own candidate against her. One line for him by the result and `bond.lucas`, one for the Movement. NEUTRAL SKELETON; personal detail: author and ChatGPT.

`[if: flag.running_mate == 'lucas' && flag.term_ending == 'reelected']` Lucas Belzens will take the oath as Vice President on the same morning as you. The clerks already call him Vice President-elect Belzens.

`[if: flag.running_mate == 'lucas' && flag.term_ending == 'reelected' && flag.lucas_breach]` His first request is for a secretary to sit in on your weekly breakfast.

`[if: flag.rival_dead != 'lucas' && (flag.lucas_workshop == 'daughter' || flag.lucas_return == 'apology') && !flag.lucas_breach && flag.lucas_return]` Lucas Belzens sends you a photograph from Arenza. His daughter is showing him round the plant. On the back he has written, "She designed the whole line."

`[if: flag.candidate == 'cp' && !flag.withdrawn && flag.term_ending != 'reelected' && flag.bond.lucas >= 2 && !flag.lucas_breach]` Lucas Belzens stood second on your ticket and has said he would do it again.

`[if: flag.candidate == 'cp' && !flag.withdrawn && flag.term_ending != 'reelected' && !(flag.bond.lucas >= 2) && !flag.lucas_breach]` Lucas Belzens stood second on your ticket. He has gone back to his party.

`[if: flag.candidate == 'cp' && !flag.withdrawn && flag.term_ending != 'reelected' && flag.lucas_breach]` Lucas Belzens stood second on your ticket. His office sends you the minutes of your last meeting together for signature.

`[if: flag.candidate == 'cp' && !flag.withdrawn && flag.election_winner != 'pm']` The Popular Movement ran its own name against you. Its bench sits where it sat, and has not said how it will vote.

⚙️ Review round 2 (B30; author's decisions D2 and D3). No scene lets her withdraw after filing. If a story event ever takes her name off the ballot (`withdrawn`), the field left behind on this route is Lucas Belzens and Edvar Solano: the two lines above are false then and are gated out, and one line says what happened. Then Vice President Mertens and the OPP, by `opp_ticket` (written at the nomination).

`[if: flag.candidate == 'cp' && flag.withdrawn]` Once your name was off the ballot Lucas Belzens stood in his own right. The Popular Movement withdrew its filing and endorsed nobody.

`[if: flag.opp_ticket == 'turned']` Caio Mertens served as Vice President to the last day. The OPP carried the Movement's posters, and has not said where it will sit now.

`[if: flag.opp_ticket == 'stayed']` Caio Mertens served as Vice President to the last day. The OPP sat the campaign out, as Odel said it would.

`[if: flag.rival_dead != 'solano' && flag.bond.solano >= 2 && !flag.solano_breach && !flag.solano_uncle]` Edvar Solano attacks you in public. In private he has done you a courtesy.

`[if: flag.rival_dead != 'solano' && !(flag.bond.solano >= 2) && !flag.solano_breach && !flag.solano_uncle]` Edvar Solano speaks of you as he did four years ago.

`[if: flag.rival_dead != 'solano' && flag.solano_uncle && !flag.solano_breach]` Edvar Solano calls once from the station. "My sister's here. She'd like to thank you herself."

`[if: flag.rival_dead != 'solano' && flag.solano_breach]` Edvar Solano returns your first private letter unopened. His office asks you to use the official address.

`[if: flag.record.corruption == 'clean']` No arrangement of this government has been found that it would not sign in public.

`[if: flag.record.corruption == 'mixed' || !flag.record.corruption]` Arrangements were made to pass what needed passing. They are on the record for anyone who looks.

`[if: flag.record.corruption == 'scandal']` The government's arrangements were printed and argued over. The handover has the published record of what was alleged and any official response.

`[if: flag.record.corruption == 'captured']` More was arranged than was ever voted. The offices that should have stopped it did not, or could not.

`[if: flag.hearing_requested && !flag.hearing_closed && flag.term_ending != 'removed' && flag.term_ending != 'resigned']` The committee's case is still open after the term.

⚙️ The Vanguard's ending (author's decision D5, review round 2): one of Lara's special endings, not available to Lucas or Solano. Only for `candidate == 'cv'` and a win. What it must convey: a clear shift of power to the left, achieved by a vote, by a president who had already governed that way; it should feel good to have achieved. It reads what she did (`record.economy_direction`, `labor_compact`, `minimum_wage`, `term_districts`), what Keln was given (`cv_terms`, written at the nomination) and Marco. It points to what a second term could become and promises no mechanics; `legacy.vanguard` is the seed a later term may read. People who answer for earlier decisions: Ziara Keln (the price), Marco Prestes (the kitchen at 6.3). Tone: quiet and large; the country noticing what it has just done.

`[if: flag.candidate == 'cv' && flag.term_ending == 'reelected' && flag.return_outcome != 'installed']` `[flag: legacy.vanguard = true]` For the first time in Kunasai, a president has won a majority on the Communist Vanguard's ticket. No one has challenged the count.

`[if: flag.candidate == 'cv' && flag.term_ending == 'reelected' && flag.record.economy_direction == 'state']` By election day, voters had seen the government take over the projects and the companies. The first bills for the higher taxes had already gone out to the wealthiest households.

`[if: flag.candidate == 'cv' && flag.term_ending == 'reelected' && (flag.labor_compact || flag.minimum_wage == 'raised' || flag.minimum_wage == 'indexed')]` The people who load the ships and cut the cane voted for a government that had already signed their paper.

`[if: flag.candidate == 'cv' && flag.term_ending == 'reelected' && flag.cv_terms == 'ministries' && flag.cv_security != 'intelligence']` Ziara Keln has sent two names, for Justice and for Defense. It is the first cabinet list the Vanguard has ever written.

`[if: flag.candidate == 'cv' && flag.term_ending == 'reelected' && flag.cv_terms == 'ministries' && flag.cv_security == 'intelligence']` Ziara Keln has sent two names, for Justice and for Intelligence. It is the first cabinet list the Vanguard has ever written.

`[if: flag.candidate == 'cv' && flag.term_ending == 'reelected' && flag.cv_terms == 'labour']` Ziara Keln has sent one name, for Justice, Interior and Labour. It is the first cabinet chair the Vanguard has ever held.

`[if: flag.candidate == 'cv' && flag.term_ending == 'reelected' && flag.cv_terms == 'all']` Ziara Keln has sent three names, for Justice, for Defense and for Intelligence. No party in this country has ever held those three chairs at once.

> `[if: flag.candidate == 'cv' && flag.term_ending == 'reelected' && flag.return_outcome != 'installed']` **Ziara Keln:** "For forty years I've listened to people tell us we'd have to seize power if we ever wanted to govern. Do you know how many times I've checked that count tonight, Madam President? We've got four years ahead of us."

`[if: flag.candidate == 'cv' && flag.term_ending == 'reelected' && flag.marco_platform_signed && flag.marco_bond != 'broken']` In the kitchen in Vila Tamarin, Marco Prestes has pinned the return beside the sheet you signed.

⚙️ Engineered crisis 1, the variant of the Vanguard's ending (docs/story/arcs/_ENGINEERED-CRISES.md; author, 2 December 2026: "a very rewarding ... end and arc for the player, if it managed to do that"). Only when the orders of 7.1 were signed again at 7.3 (`orders_status == 'renewed'`) and she then won on the Vanguard's ticket. What it must convey: this president reached the Vanguard's ending by a road the Vanguard never planned, through the Fund's own sale list, and the vote was taken with the orders still in force, so the country ratified what the Senate was never asked. It should feel like a discovery. The two lines replace nothing: the block's other lines still play.

`[if: flag.candidate == 'cv' && flag.term_ending == 'reelected' && flag.orders_status == 'renewed']` The companies you sold were public again on the day of the vote, under orders the Senate was never asked to pass. The people who voted knew both halves of that. The return is the only ratification the orders have had.

> `[if: flag.candidate == 'cv' && flag.term_ending == 'reelected' && flag.orders_status == 'renewed']` **Ziara Keln:** "I've read every plan our party ever wrote for coming to power. I must say, Madam President, I never expected to get here with the woman who sold the port."

`[if: flag.candidate == 'cv' && flag.term_ending == 'reelected']` The election gives the Vanguard four years in government.

⚙️ Engineered crisis 1, every other ending (one line by `orders_status`, whatever the ending and the ticket): what became of the orders. Renewed and not ratified by a win on the Vanguard's ticket: they are still in force and belong to whoever holds the office next. Struck: the Senate gave the companies back. A term that ended before the ninetieth day (a coup, a delegation) has its own line. Then Amanda's page, when she is still here.

`[if: flag.orders_status == 'renewed' && !(flag.candidate == 'cv' && flag.term_ending == 'reelected')]` The orders are still in force on the day the term ends. Whoever sits at this desk next has the companies, the former owners' lawyers and a Senate that was never asked.

`[if: flag.emergency_orders == 'signed' && !flag.orders_status]` The orders had not reached their ninetieth day when the term ended. Nobody has yet said what becomes of the companies.

`[if: flag.orders_status == 'struck']` The Senate struck the orders. The companies went back to the people who had bought them, and the suppliers kept what the companies' accounts had paid.

`[if: flag.emergency_orders == 'signed' && flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` One page of Amanda's notebook has only an hour of the night at the top, and under it the names of the people who were in the room.

⚙️ The kind of country she leaves (endings review round 2, T30): one closing line by `record.country` (engine, src/game/record.ts `countryCourse`; the same word is written to `legacy.course`). It names the country, never her motives. `balance` is the default and is not a failure: the median government is a path worth playing (author). The `vanguard` value has its own block above. A market record that ended with the emergency orders still in force (`orders_status == 'renewed'`, not on the Vanguard's ticket) has its own wording, so the line does not contradict the one about the orders two lines above it (3 December).

`[if: flag.record.country == 'welfare']` The country you leave is one where the state answers for how people live, and where it can still be voted out.

`[if: flag.record.country == 'market' && flag.orders_status != 'renewed']` The country you leave is one where more is decided by those who own and invest, and less by the ministries.

`[if: flag.record.country == 'market' && flag.orders_status == 'renewed']` The country you leave is one where those who own and invest decided more every year, until the night of the orders. Nobody can yet say which of the two it is.

`[if: flag.record.country == 'balance' || !flag.record.country]` The country you leave kept its balance: no side took everything, and none was shut out.

⚙️ D9. The ownership and tax mix alone cannot establish a funding gap. Describe the settlement actually handed on.

`[if: flag.arrears > 0]` The bill arrives in the next term. Treasury has listed the unpaid balances in the order they fell due.

`[if: flag.record.incoherent && !(flag.arrears > 0) && flag.tax_reformed == 1]` The handover lists the private operators alongside the new rates on high incomes and estates. The last column, for overdue bills, is blank.

`[if: flag.record.incoherent && !(flag.arrears > 0) && flag.tax_reformed == 2]` The next cabinet inherits public enterprises and a lower tax schedule. Treasury has no overdue bills to pass on.

`[if: flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` Amanda sets a last folder on the corner of your desk.

> `[if: flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` **Amanda Troes:** "This one can stay here until you’re ready. I’ve put the letters people answered in the back."

`[if: flag.amanda_status == 'resigned' || flag.amanda_status == 'estranged' || flag.amanda_status == 'moved_on']` A clerk from the secretariat sets a last folder on the corner of your desk. The letters people answered are in the back.

⚙️ The course she kept (personal-arc dossier; review round 2, T32 and N19): `record.personal` = `lara_course_locked ?? lara_course`. It is no longer the narrator's verdict on her motives: it is the one line Amanda Troes wrote on the folder's first page (she named the course at 4.3 and at 6.3), in her hand whether or not she is still on the staff. `open` is the default and is not a failure.

`[if: flag.record.personal == 'hold']` On the first page, in Amanda's hand: "I used to keep a list of the things Lara wouldn't agree to. I checked it this morning. I could still use the one I wrote in January."

`[if: flag.record.personal == 'harden']` On the first page, in Amanda's hand: "I stopped putting extra time in the diary for people to come back and make their case. By then Lara usually had a way of going ahead without them."

`[if: flag.record.personal == 'corrupt']` On the first page, in Amanda's hand: "Every time Lara asked for an exception, I wrote down the date and who agreed to it. Those are the entries I've marked."

`[if: flag.record.personal == 'open' || !flag.record.personal]` On the first page, in Amanda's hand: "I tried to write down what I thought Lara would do if she had it all to do again. After four years I still have to ask her."

1. **"Leave the signed papers for the first meeting."** `[show if: flag.term_ending == 'reelected']` `→ new-term`
2. **"Put the outstanding requests at the front of the handover."** `[show if: flag.term_ending != 'reelected']` `→ requests`
3. **"Read the certified election return."** `[show if: flag.election_winner]` `[once]` `[open: election-result]` `→ opening`

## new-term

`[if: flag.return_commitment == 'agreed' && !flag.service_closed && !flag.service_public && !flag.legacy.appointments]` `→ appointments`

→ cabinet-papers

## appointments | The Second List

The secretary has put a list of district appointments under the oath of office. Its corners have gone soft. You last saw it at the meeting before the nominations.

> `[if: flag.political_service == 'vanguard']` **Ziara Keln:** "The conference has elected seven people to sit on the appointments board. Four of them voted against me for leader."

> `[if: flag.political_service == 'presidency']` **Caio Mertens:** "All thirty-one want to stay on. The governors have sent their own list. I checked for you. There's one name in common."

> `[if: flag.return_outcome == 'installed']` **Caio Mertens:** "Those are also the people the Senate has called to give evidence on the certificate."

> `[if: flag.return_outcome != 'installed']` **Lara Vento:** "We won the vote. I never had to ask them to do anything."

> `[if: flag.return_outcome != 'installed']` **Caio Mertens:** "I tried that argument on the telephone. They sent me your signature."

1. **"Keep the appointments as promised."** `[flag: legacy.appointments = honoured]` `→ honour`
2. **"Give appointments back to the districts. I'm breaking the agreement."** `[flag: legacy.appointments = revoked]` `[flag: legacy.district_office_closed = true]` `→ revoke`

## honour

`[if: flag.political_service == 'presidency']` `[flag: legacy.works_boards = delayed]` The governors take their list home. The first repair contracts in Tapira and Mognagna go back on the pile for your signature.

`[if: flag.political_service == 'vanguard']` `[flag: legacy.vanguard_board = true]` The board fills two vacancies before you leave the room. Keln asks for the same right of appeal as everyone else.

→ cabinet-papers

## revoke

> `[if: flag.political_service == 'vanguard']` `[flag: legacy.budget_split = cv]` **Ziara Keln:** "Then I have to release my bench on the budget. If you want their votes, you'll have to speak to them individually."

> `[if: flag.political_service == 'presidency']` `[flag: legacy.budget_split = pm]` **Caio Mertens:** "Three of our state chairs have asked me to postpone the budget vote. I told them to ask you themselves."

`[if: flag.return_outcome == 'installed']` `[flag: legacy.certificate_witnesses = true]` That evening the Senate adds three district officers to its list of voluntary witnesses.

→ cabinet-papers

## cabinet-papers

`[if: flag.return_outcome == 'installed']` `[flag: legacy.disputed = true]` At the first sitting, the chair separates the challenge to your election from the appropriations bill. The Senate will vote on both. The Treasury has authority to spend only what the chamber approves.

`[if: flag.political_service == 'presidency' && !flag.service_closed && !flag.legacy.appointments]` The first two governors through your door bring a stack of appointment papers. Each has a blank line at the bottom where a district official used to sign.

`[if: flag.political_service == 'vanguard' && !flag.service_closed && flag.service_renewal == 'bound' && !flag.legacy.appointments]` The Vanguard's district conference sends its own list of appointments. The covering letter asks for a reply from the President before the Vanguard senators vote on the budget.

⚙️ The cabinet she would form (author, 2 December 2026: every post a party asked for has a person behind it, and somebody comes back for it). Only here, for a re-elected Lara; on defeat, removal or retirement nothing is said. One line per slot, by her answer (`nominee.<ask>` = accepted / other_name / refused; unset when she never engaged, and then nothing is said). The slots are PLACEHOLDERS and are named by chair: `nominee_cv_justice`, `nominee_cv_defense`, `nominee_cv_intelligence`, `nominee_cp_planning`, `nominee_ca_audit`, `nominee_nf_commission`, `nominee_fff_centres`, `nominee_opp_works`, `nominee_opp_health`. The ministers who lose a chair get one line (Salgado, Voss, Kesht, Marne), reading whether they are still in office. Tone: a list on a desk, read once. No mechanics are promised for a second term. When the identities are written, each line should name the person and add one detail of what they do first.

`[if: flag.cabinet_listed || flag.cabinet_closed || flag.nominee.cv_justice || flag.nominee.cv_defense || flag.nominee.cv_intelligence || flag.nominee.cp_planning || flag.nominee.ca_audit || flag.nominee.nf_commission || flag.nominee.fff_centres || flag.nominee.opp_works || flag.nominee.opp_health]` The first paper in the diary is the cabinet list. The names that came with promises are at the top.

`[if: flag.nominee.cv_justice == 'accepted' && (!flag.cabinet.justice || flag.cabinet.justice == 'cv')]` Eva Amaro takes Justice, Interior and Labour. The dockworkers have the name of the lawyer who will sit in her chair next Friday.

`[if: flag.nominee.cv_justice == 'other_name' && (!flag.cabinet.justice || flag.cabinet.justice == 'cv')]` The Vanguard's second name is on it, for Justice, Interior and Labour. The first was withdrawn at your request.

`[if: flag.nominee.cv_defense == 'accepted' && (!flag.cabinet.defense || flag.cabinet.defense == 'cv')]` Bruno Sera takes Defense. At the pension society his old chair stays empty until its members elect a successor.

`[if: flag.nominee.cv_defense == 'other_name' && (!flag.cabinet.defense || flag.cabinet.defense == 'cv')]` The Vanguard's second name is on it, for Defense. The first was withdrawn at your request.

`[if: flag.nominee.cv_defense == 'refused' && flag.cabinet.defense != 'cv']` Defense is not on the Vanguard's page. The conference's nominee was never appointed.

`[if: flag.nominee.cv_intelligence == 'accepted' && (!flag.cabinet.intelligence || flag.cabinet.intelligence == 'cv')]` Ada Urbel takes Intelligence. She leaves the letter about her own file with the registrar and asks for a receipt like any other applicant.

`[if: flag.nominee.cv_intelligence == 'other_name' && (!flag.cabinet.intelligence || flag.cabinet.intelligence == 'cv')]` The Vanguard's second name is on it, for Intelligence. The first was withdrawn at your request.

`[if: flag.nominee.cv_intelligence == 'refused' && flag.cabinet.intelligence != 'cv']` Intelligence is not on the Vanguard's page. The conference's nominee was never appointed.

`[if: flag.nominee.cp_planning == 'accepted' && (!flag.cabinet.planning || flag.cabinet.planning == 'cp')]` Lia Veras takes Planning and Development. She asks for the railway estimates with the loading times entered separately for small consignments.

`[if: flag.nominee.cp_planning == 'other_name' && (!flag.cabinet.planning || flag.cabinet.planning == 'cp')]` Planning and Development is the Capital Party's, under the second name Lucas Belzens sent.

`[if: flag.rival_dead != 'lucas' && flag.nominee.cp_planning == 'refused' && flag.cabinet.planning != 'cp']` Lucas asked for an hour on Thursday. The Planning nomination you declined is in his folder.

`[if: flag.nominee.ca_audit == 'accepted' && flag.coalition_offer.ca == 'accepted']` Leonor Paes takes the new audit office. Her first bulletin gives each department a space to print its reply alongside her findings.

`[if: flag.nominee.ca_audit == 'other_name' && flag.coalition_offer.ca == 'accepted']` The audit office will be filled by competition. Leonor Paes has entered it. Roan Telves tells the selection clerk to send him the list on the day everybody else can read it.

`[if: flag.nominee.ca_audit == 'refused']` There is no audit office on it, and the Alliance's name is on no list of yours.

`[if: flag.nominee.nf_commission == 'accepted' && flag.curriculum_answer != 'withdrawn' && flag.syllabus_answer != 'withdrawn' && flag.nf_pact_withdrawn != 'curriculum']` Tomás Veiga signs the history commission's first report. In the back, after the reading list, are the questions the Sugar Bay pupils sent in.

`[if: flag.nominee.nf_commission == 'other_name' && flag.curriculum_answer != 'withdrawn' && flag.syllabus_answer != 'withdrawn' && flag.nf_pact_withdrawn != 'curriculum']` The history commission's first report is signed by the chair appointed in place of the Front's first name.

`[if: flag.nominee.nf_commission == 'refused']` The Front's nominee for the history commission was passed over.

`[if: flag.nominee.fff_centres == 'accepted']` Joana Reis has sent a sample page for the national meal register. There is a narrow column for meals carried home. She is still doing lunches at the community centre while the appropriation waits for a vote.

`[if: flag.nominee.fff_centres == 'other_name']` The meal centres' coordinator will be chosen by the ministry. Joana Reis asks the ministry to send the application to her home. Letters addressed to the kitchen have a way of getting grease on them.

`[if: flag.nominee.fff_centres == 'refused']` The list leaves out Faith and Family's nominee to run the meal centres.

`[if: flag.nominee.opp_works == 'accepted']` Rui Saldan stays at regional works. The district engineers receive the next round of road orders with the date of each council's first application printed beside its name.

`[if: flag.nominee.opp_works == 'other_name']` The regional works secretariat stays with the OPP, under the name Odel sent second.

`[if: flag.nominee.opp_works == 'refused']` Odel's candidate never took up the post he'd been promised at the secretariat.

`[if: flag.nominee.opp_health == 'accepted' && flag.cabinet.health != 'independent' && flag.cabinet.health != 'pm']` Dr. Ivo Valim stays at Health. He asks the district nurses to send somebody who has worked a night shift to the first staffing meeting.

`[if: flag.nominee.opp_health == 'other_name' && flag.cabinet.health != 'independent' && flag.cabinet.health != 'pm']` Health stays with the OPP's second doctor.

`[if: flag.nominee.opp_health == 'refused' && !flag.cabinet.health]` Owin Dara's deputy signs the Health handover. The file still has the OPP doctor's application and the date the department answered it.

⚙️ The list for the run, read back (author, 2 December 2026; `term-nomination`, beat `list`, and the late faces of `term-final-address`). One line per chair that Lara settled herself (`cabinet.<ministry>` = independent, by `cabinet.<ministry>.name`: the person met during the term, or a late face), one line for the sitting minister who is replaced or kept, one for Communications, and one per chair given to a party that asked for it (`cabinet.<ministry>` = a party id), and one per party by its outcome (`cabinet_deal.<party>` second; `cabinet_broken.<party>` when it got nothing; `cabinet_betrayed.<party>` after the announcement). The people are PLACEHOLDER slots and are named by where she met them. Words only: nothing here moves an index.

`[if: flag.cabinet.defense == 'independent' && flag.cabinet.defense.name == 'independent_defense']` Davi Rios takes Defense. He asks the depots to correct his copy of the inventory before the new minister signs for what is in it.

`[if: flag.cabinet.defense && flag.cabinet.defense != 'sitting' && !flag.voss_resigned]` Aldric Voss heard it from you, in person, and asked only for the date.

`[if: flag.cabinet.defense == 'sitting' && !flag.voss_resigned]` Aldric Voss keeps Defense.

`[if: flag.cabinet.defense.name == 'late_face_2']` Teresa Aral takes Defense. Her first statement includes a correction to the figures your campaign distributed at the last address.

`[if: flag.cabinet.justice == 'independent' && flag.cabinet.justice.name == 'independent_justice']` Rosa Vilar takes Justice, Interior and Labour. The cases she declined to sign go to her successor with her reasons on the covers.

`[if: flag.cabinet.justice && flag.cabinet.justice != 'sitting' && !flag.salgado_resigned]` Renata Salgado heard it from you, in person. She had the handover notes ready.

`[if: flag.cabinet.justice == 'sitting' && !flag.salgado_resigned]` Renata Salgado keeps Justice, Interior and Labour.

`[if: flag.cabinet.justice.name == 'late_face_1']` Lídia Foz takes Justice, Interior and Labour. She asks that the front desk keep a plain-language copy of each new circular for people who come in off the street.

`[if: flag.cabinet.intelligence == 'independent' && flag.cabinet.intelligence.name == 'independent_intelligence']` Nuno Sá takes Intelligence. His first staffing return leaves a vacancy on one team that used to be filled on paper by somebody working on the other.

`[if: flag.cabinet.intelligence && flag.cabinet.intelligence != 'sitting']` Darian Kesht returned his pass without a word about it.

`[if: flag.cabinet.intelligence == 'sitting']` Darian Kesht keeps Intelligence.

`[if: flag.cabinet.planning == 'independent' && flag.cabinet.planning.name == 'independent_planning']` Iara Melo takes Planning and Development. For the first site meeting she sends the district three clean copies of the drawing and asks for all three back.

`[if: flag.cabinet.planning && flag.cabinet.planning != 'sitting']` Tobias Marne has asked which of his contracts the new minister will read first.

`[if: flag.cabinet.planning == 'sitting']` Tobias Marne keeps Planning and Development.

`[if: flag.cabinet.health == 'independent' && flag.cabinet.health.name == 'independent_health']` Inês Vidal takes Health and Social Programmes. The first thing she asks the ministry for is the number of people who came to an appointment last month and found the clinic shut.

`[if: flag.cabinet.health && flag.cabinet.health != 'sitting' && flag.cabinet.health != 'pm' && !flag.dara_resigned]` Owin Dara heard it from you, and asked for a word in Mognagna.

`[if: flag.cabinet.health == 'sitting' && !flag.dara_resigned]` Owin Dara keeps Health and Social Programmes.

`[if: flag.cabinet.education == 'independent' && flag.cabinet.education.name == 'independent_education']` Marta Leal takes Education. Her first circular asks each district to give parents a telephone number where somebody knows which teaching posts are still vacant.

`[if: flag.cabinet.education && flag.cabinet.education != 'sitting' && !flag.kaval_resigned && flag.cabinet.education.name != 'nara' && !flag.nara_exit]` Helena Kaval heard it from you. She asked who would hold the line on the curriculum.

`[if: flag.cabinet.education == 'sitting' && !flag.kaval_resigned]` Helena Kaval keeps Education.

`[if: flag.cabinet.defense == 'nf']` Bento Prado comes out of retirement to take Defense. The pension office is the first stop on his printed schedule.

`[if: flag.cabinet.intelligence == 'opp']` Gil Arantes takes Intelligence. He signs for the same archive he once handed over to Kesht.

`[if: flag.cabinet.justice == 'opp']` Cecília Moura takes Justice, Interior and Labour. Her former clients are sent copies of their briefs and the name of the lawyer who will appear for them.

`[if: flag.cabinet.justice == 'ca']` Vera Domar takes Justice, Interior and Labour. She asks the appointments board for the number of applicants still waiting to hear their appeals.

`[if: flag.cabinet.justice == 'fff']` Samuel Orta takes Justice, Interior and Labour. Both kitchens whose appeals he handled receive a letter naming their new solicitor.

`[if: flag.cabinet.justice == 'cp']` João Faria takes Justice, Interior and Labour. The carriers have retained another lawyer for their cases with the inspectorate.

`[if: flag.cabinet.education == 'ca']` Maria Curite takes Education. The first examination notice gives candidates the right to see their marked paper.

`[if: flag.cabinet.education == 'fff']` Dina Salém takes Education. She gives her replacement the keys to the night school before she leaves for the capital.

`[if: flag.cabinet.education == 'nf']` Ana Vilas takes Education. Her opening meeting is with the colleges that train the people who will have to teach the syllabus.

`[if: flag.cabinet.planning == 'pm']` Elisa Monte takes Planning. The next call for road applications asks each district to state when its last request was made.

`[if: flag.cabinet.health == 'pm' && !flag.dara_resigned]` The Movement gets its first choice for Health. Owin Dara goes back to his office and opens the district returns that came in over the weekend.

`[if: flag.cabinet.health == 'pm' && flag.dara_resigned]` Julio Porper takes Health for the Movement. His new office circulates its Sunday number to the district offices in all five states.

`[if: flag.cabinet.justice == 'cv' && !flag.nominee.cv_justice]` Eva Amaro takes Justice, Interior and Labour for the Vanguard. The clients from her Friday sessions are sent the name of the lawyer who will handle their cases.

`[if: flag.cabinet.defense == 'cv' && !flag.nominee.cv_defense]` Bruno Sera takes Defense for the Vanguard. The pension society has set a date to elect a new chair.

`[if: flag.cabinet.defense == 'cv' && flag.nominee.cv_defense == 'refused']` The Vanguard sends a new name for Defense. The appointment notice gives the date the new minister takes over.

`[if: flag.cabinet.intelligence == 'cv' && !flag.nominee.cv_intelligence]` Ada Urbel takes Intelligence for the Vanguard. The registrar receives her letter asking for the service file kept in her name.

`[if: flag.cabinet.intelligence == 'cv' && flag.nominee.cv_intelligence == 'refused']` The Vanguard sends a new name for Intelligence. The registrar holds the files for the incoming minister.

`[if: flag.cabinet.planning == 'cp' && !flag.nominee.cp_planning]` Lia Veras leaves the freight exchange for Planning and Development. She asks which freight estimates are due for review before she signs the first order.

`[if: flag.rival_dead != 'lucas' && flag.cabinet.planning == 'cp' && flag.nominee.cp_planning == 'refused']` The Capital Party puts another name forward for Planning and Development. Lucas sends the name with the appointment papers.

`[if: flag.cabinet.education.name == 'nara' && flag.return_outcome != 'installed' && !flag.rival_dead]` `[flag: legacy.education = nara]` Nara Luzia takes Education. On her first morning a photographer asks her to hold up the appointment letter. She waits for him to leave before asking the permanent secretary which of the other papers she has to sign today.

`[if: flag.legacy.education == 'nara' && !flag.kaval_resigned]` Helena Kaval's last contribution to the ministry is a list of the five decisions that cannot wait. She has written the telephone number of a head teacher beside each one.

`[if: flag.legacy.education == 'nara' && flag.nara_defence == 'directors']` The names of the school directors go into the Gazette with a page of qualifications for each. The minister insists on putting her own page in first. It takes up four lines.

`[if: flag.legacy.education == 'nara' && flag.nara_defence == 'votes']` At her first committee hearing a senator asks how many votes she brought you. Nara gives him the attendance at her last three concerts. He writes it all down.

`[if: flag.legacy.education == 'nara' && flag.nara_air == 'single']` The first time she visits a school the children have been rehearsing her single for a week. The head teacher has booked her for the morning assembly and given her ten minutes afterwards for the staff.

`[if: flag.legacy.education == 'nara' && flag.nara_testimony]` Nara takes you to the teachers' association in her car. They keep you there until the caretaker asks for his keys.

`[if: flag.cabinet.education.name == 'nara' && flag.return_outcome == 'installed']` `[flag: legacy.education = declined]` The radio station gets Nara's answer before the Palace does. She reads the commission's original totals, declines Education and takes the first call.

`[if: flag.cabinet.education.name == 'nara' && flag.rival_dead && flag.return_outcome != 'installed']` `[flag: legacy.education = pending]` Nara asks the Senate for a date for the inquiry. Her appointment to Education stays unsigned until she hears the President's evidence.

`[if: flag.nara_exit]` `[flag: legacy.education = vacant]` The secretary leaves a gap in the seating plan for Education. Nara adds a second night in Sugar Bay. Both shows sell out by lunchtime.

`[if: flag.cabinet.health.name == 'porper']` Julio Porper resigns the governorship to take Health and Social Programmes. At the first meeting the mayors bring their bus schedules. One of them has also brought the keys to the water depot.

`[if: flag.cabinet.communications == 'celebrity']` Nara Luzia signs for the Communications office in the looping hand she uses on record sleeves. Two members of the palace staff have brought copies for her to sign.

`[if: flag.cabinet_broken.opp && !flag.cabinet_betrayed.opp]` The OPP asked for a chair and was given none. Odel Harvan wrote the date in his diary and closed it.

`[if: flag.cabinet_betrayed.opp]` The OPP lost its chair after the list was public. Odel Harvan wrote the date in his diary and closed it.

`[if: flag.cabinet_deal.opp == 'second' && !flag.cabinet_betrayed.opp]` The OPP took its second choice, and says so whenever it is asked.

`[if: flag.cabinet_broken.nf && !flag.cabinet_betrayed.nf]` The National Front asked for a chair and was given none. Henrick Daur's benches vote against the first budget, line by line.

`[if: flag.cabinet_betrayed.nf]` The National Front lost its chair after the list was public. Henrick Daur's benches vote against the first budget, line by line.

`[if: flag.cabinet_deal.nf == 'second' && !flag.cabinet_betrayed.nf]` The National Front took its second choice, and says so whenever it is asked.

`[if: flag.cabinet_broken.cv && !flag.cabinet_betrayed.cv]` The Vanguard asked for a chair and was given none. Ziara Keln has not answered the invitation to the first meeting.

`[if: flag.cabinet_betrayed.cv]` The Vanguard lost its chair after the list was public. Ziara Keln has not answered the invitation to the first meeting.

`[if: flag.cabinet_deal.cv == 'second' && !flag.cabinet_betrayed.cv]` The Vanguard took its second choice, and says so whenever it is asked.

`[if: flag.cabinet_broken.fff && !flag.cabinet_betrayed.fff]` Faith and Family asked for a chair and was given none. Its pastors read another name, and Pastor Muul has stopped coming on Tuesdays.

`[if: flag.cabinet_betrayed.fff]` Faith and Family lost its chair after the list was public. Its pastors read another name, and Pastor Muul has stopped coming on Tuesdays.

`[if: flag.cabinet_deal.fff == 'second' && !flag.cabinet_betrayed.fff]` Faith and Family took its second choice, and says so whenever it is asked.

`[if: flag.cabinet_broken.ca && !flag.cabinet_betrayed.ca]` The Alliance asked for a chair and was given none. Roan Telves published the letter in which he withdrew his support.

`[if: flag.cabinet_betrayed.ca]` The Alliance lost its chair after the list was public. Roan Telves published the letter in which he withdrew his support.

`[if: flag.cabinet_deal.ca == 'second' && !flag.cabinet_betrayed.ca]` The Alliance took its second choice, and says so whenever it is asked.

`[if: flag.cabinet_broken.pm && !flag.cabinet_betrayed.pm]` The Movement's bench asked for a chair and was given none. Your own delegates came to the inauguration and sat at the back.

`[if: flag.cabinet_betrayed.pm]` The Movement's bench lost its chair after the list was public. Your own delegates came to the inauguration and sat at the back.

`[if: flag.cabinet_deal.pm == 'second' && !flag.cabinet_betrayed.pm]` The Movement's bench took its second choice, and says so whenever it is asked.

`[if: flag.cabinet_broken.cp && !flag.cabinet_betrayed.cp]` The Capital Party's bench asked for a chair and was given none. It will vote the first budget line by line.

`[if: flag.cabinet_betrayed.cp]` The Capital Party's bench lost its chair after the list was public. It will vote the first budget line by line.

`[if: flag.cabinet_deal.cp == 'second' && !flag.cabinet_betrayed.cp]` The Capital Party's bench took its second choice, and says so whenever it is asked.

> `[if: !flag.celia_died && flag.late_family_visit == true && flag.celia_call_status == 2]` **Celia Vento:** "When you have another afternoon, give me a ring. I'll leave your father to his own telephone this time."

> `[if: flag.celia_died && flag.late_family_visit == true]` **Father:** "Come on a Saturday when you can. I still cook too much."

> `[if: !flag.celia_died && flag.celia_move_offer_status == 3]` **Celia Vento:** "We left your father's flask in the guest room. Bring it when you visit. We're back on our usual days at the clinic."

`[if: flag.amanda_lunch_again]` Amanda has sent a message to your own phone. "Same café next Thursday? I can be there in the afternoon."

`[if: flag.amanda_lunch == 'missed']` There's a message from Amanda on your own phone. "I'd still like to see you, Lara. Pick a day you're sure you can make and let me know."

`[if: flag.marco_kitchen_help]` Marco has slipped a note under the diary. "Lara, you left your coat on the kitchen hook. I've hung it up away from the steam."

1. **"Keep the morning free for Celia's appointment."** `[show if: flag.celia_clinic_commitment == 'promised']` `[flag: celia_clinic_commitment = kept]` `→ diary`
   ↳ The chief of staff moves the morning's briefing. At the clinic Celia hands you her appointment card and asks you to come in with her.
2. **"Call Celia so she can arrange another plan."** `[show if: flag.celia_clinic_commitment == 'promised']` `[flag: celia_clinic_commitment = released]` `→ diary`
   ↳ Celia says she'll ask your sister. She takes your number off the clinic's contact sheet for that appointment.
3. **"Open the new diary."** `[show if: flag.celia_clinic_commitment != 'promised']` `→ diary`

## diary

The chief of staff leaves the new diary open. A staff member brings in the same jug of water as yesterday and asks whether you want the blinds drawn before the meeting.

→ END

## requests

`[if: !flag.handover_seen]` You move the requests to the front, with the reply envelopes tucked behind them. The desk clerk initials both copies of the transfer sheet and turns yours so you can read the time.

`[if: !flag.handover_seen && flag.term_ending == 'defeated']` The certified result is in the folder. The clerk has put the decisions still due before the transfer on a separate page for you to initial.

`[if: !flag.handover_seen && flag.term_ending == 'handover']` The desk clerk has filed your notice beside the return. She asks you to check the transfer date on the copy she will send to the incoming office.

⚙️ The handover includes the successor (author addition D3): when Lucas Belzens or Edvar Solano won, he comes for the folder himself, not a clerk. Warm or correct by `bond.*`. One exchange, then the door. NEUTRAL SKELETON: nothing about either man's manner or private life is invented; personal detail: author and ChatGPT (what he looks at first in the office; what he does not ask). A president removed, resigned or overthrown before the count has no successor to hand to: the folder waits in the anteroom for the acting office. `archive_box` (the retirement's last choice) adds one line. Played once (`handover_seen`), though this beat can be returned to.

`[if: !flag.handover_seen && flag.archive_box == 'records']` The grey box went to the archive at six, with your notes in it.

`[if: !flag.handover_seen && flag.archive_box == 'copy']` The archivist has your originals. The brown envelope for your stamped copies has your own address on it.

`[if: !flag.handover_seen && flag.election_winner == 'vando']` Vando Trembolo arrives for the handover with the Capital Party's campaign treasurer. The folder you give him still has the label someone printed for Lucas.

> `[if: !flag.handover_seen && flag.election_winner == 'vando']` **Vando Trembolo:** "Please leave that on. I'll take it as it is."

`[if: !flag.handover_seen && flag.election_winner == 'daur']` Henrick Daur signs for the folder in the presence of the new leader of the National Front bench.

> `[if: !flag.handover_seen && flag.election_winner == 'daur']` **Henrick Daur:** "I founded the party in a room smaller than this. I expected Edvar to be the one to bring me here."

`[if: !flag.handover_seen && flag.election_winner == 'lucas']` On the day of the transfer Lucas Belzens comes up the stairs himself, without his secretary.

> `[if: !flag.handover_seen && flag.election_winner == 'lucas' && flag.bond.lucas >= 2 && !flag.lucas_breach]` **Lucas Belzens:** "I got through the first page. I'll read the rest tonight. Is there anything in here you wish someone had pointed out to you on your first day?"

`[if: !flag.handover_seen && flag.election_winner == 'lucas' && flag.bond.lucas >= 2 && !flag.lucas_breach]` He waits for you to turn the page before taking his pen out.

> `[if: !flag.handover_seen && flag.election_winner == 'lucas' && !(flag.bond.lucas >= 2) && !flag.lucas_breach]` **Lucas Belzens:** "Madam President. Thank you for having it ready. My office will sign for it."

> `[if: !flag.handover_seen && flag.election_winner == 'lucas' && flag.lucas_breach]` **Lucas Belzens:** "Have the clerk stay, please. I'd like a record of what we say about each item."

`[if: !flag.handover_seen && flag.election_winner == 'solano']` On the day of the transfer Edvar Solano comes up the stairs himself, alone.

> `[if: !flag.handover_seen && flag.election_winner == 'solano' && flag.bond.solano >= 2 && !flag.solano_breach]` **Edvar Solano:** "Four years ago you stood where I am standing. Which page do I read first?"

`[if: !flag.handover_seen && flag.election_winner == 'solano' && flag.bond.solano >= 2 && !flag.solano_breach]` He takes the chair beside yours and looks at the page you show him.

> `[if: !flag.handover_seen && flag.election_winner == 'solano' && !(flag.bond.solano >= 2) && !flag.solano_breach]` **Edvar Solano:** "Madam President. I will take it from here."

> `[if: !flag.handover_seen && flag.election_winner == 'solano' && flag.solano_breach]` **Edvar Solano:** "The folder, please. My secretary will come in with me."

`[if: !flag.handover_seen && (flag.election_winner == 'lucas' || flag.election_winner == 'solano')]` You hand him the folder.

⚙️ The successor on a Capital Party run can be the Movement's candidate (`election_winner == 'pm'`; author's decision, 1 December 2026): Pelan Avros while he leads the bench, otherwise the bench's new leader. Correct and short: the party she left takes the office back.

`[if: !flag.handover_seen && flag.election_winner == 'pm' && !flag.avros_charged && flag.avros_outcome != 3]` On the day of the transfer Pelan Avros comes up the stairs himself. He does not need to be shown the way.

> `[if: !flag.handover_seen && flag.election_winner == 'pm' && !flag.avros_charged && flag.avros_outcome != 3]` **Pelan Avros:** "Madam President. The Movement will take it from here."

`[if: !flag.handover_seen && flag.election_winner == 'pm' && (flag.avros_charged || flag.avros_outcome == 3)]` On the day of the transfer the leader of the Movement's bench comes up the stairs with one clerk.

> `[if: !flag.handover_seen && flag.election_winner == 'pm' && (flag.avros_charged || flag.avros_outcome == 3)]` **Movement bench leader:** "Thank you, Madam President. Who needs my signature? I can do it while we’re both here."

`[if: !flag.handover_seen && flag.election_winner == 'pm']` You hand over the folder.

`[if: !flag.handover_seen && !flag.election_winner]` Nobody comes for the folder. It waits on the clerk's desk in the anteroom for the acting office to send for it.

`[if: !flag.handover_seen]` `[flag: handover_seen = true]` The office is quiet after that.

`[if: (flag.term_ending == 'defeated' || flag.term_ending == 'handover' || flag.ending_free_to_travel) && flag.celia_ride_arrangement == 'booked' && flag.personal_balance < 5]` Your private statement includes the payment for Celia's rides. The remaining balance falls short of the passage and rental deposit.

1. **"I'll go home for lunch."** `[show if: (flag.term_ending == 'defeated' || flag.term_ending == 'handover' || flag.ending_free_to_travel) && flag.late_family_visit == true]` `[flag: epilogue_personal = family]` `→ family`
2. **"I'll take Amanda's call this afternoon."** `[show if: (flag.term_ending == 'defeated' || flag.term_ending == 'handover' || flag.ending_private_contact_available) && (flag.amanda_private_contact || flag.amanda_lunch == 'attended' || flag.amanda_lunch == 'missed') && flag.amanda_status != 'estranged']` `[flag: epilogue_personal = amanda]` `→ amanda`
3. **"Ask about working at the constituency office."** `[show if: (flag.term_ending == 'defeated' || flag.term_ending == 'handover') && flag.candidate == 'pm' && opinion.pm >= 0]` `→ constituency`
4. **"Leave the folder with the clerk."** `→ closing`
   ↳ The clerk puts the office copy with the transfer receipts and clears a space on the desk.
5. **"Look over the arrangements for moving abroad."** `[show if: (flag.term_ending == 'defeated' || flag.term_ending == 'handover' || flag.ending_free_to_travel) && flag.personal_balance >= 5]` `→ departure`

## departure

The adviser sets the two travel estimates beside your private statement. Passage and the deposit on the small rental come to five thousand. Passage and the deposit on the longer lease near the waterfront come to twelve thousand. `[room: reset]`

`[if: flag.personal_sale_received]` The buyer's payment appears on the statement as a cleared receipt. The transfer from your neighbour in Ibicuí is for eight thousand.

`[if: flag.personal_declaration == 'filed' && !flag.personal_sale_authorized]` Inside the statement is the photograph you kept when you turned down the offer for the flat. A bus is just coming round the corner below the kitchen window.

`[if: flag.personal_declaration == 'review' && !flag.personal_sale_received]` The statement is folded inside the envelope the registrar used for your private page. The flat in Ibicuí is still yours.

1. **"Book passage and take the small rental."** `[show if: flag.personal_balance >= 5]` `[flag: personal_balance -= 5]` `[flag: epilogue_personal = abroad_rental]` `→ abroad`
2. **"Book passage and take the longer lease."** `[show if: flag.personal_balance >= 12]` `[flag: personal_balance -= 12]` `[flag: epilogue_personal = abroad_lease]` `→ abroad`
3. **"Ask Amanda whether she'd join me for the first week."** `[show if: flag.amanda_private_contact && flag.amanda_status != 'estranged' && !flag.amanda_travel_answer]` `→ invitation`
4. **"Stay in Kunasai."** `[show if: flag.amanda_travel_answer != 'agreed']` `→ requests`
5. **"Stay in Kunasai and tell Amanda the trip is off."** `[show if: flag.amanda_travel_answer == 'agreed']` `[flag: amanda_travel_answer = cancelled]` `→ requests`
   ↳ You call Amanda before either ticket is booked. She says she'll keep her week here.

## invitation

> `[if: flag.amanda_lunch_again]` **Amanda Troes:** "I can come for the first week. I need to be back the following Monday. Send me the sailing you pick and I'll book my own fare."

> `[if: !flag.amanda_lunch_again]` **Amanda Troes:** "I've already made plans here for that week. I can call after you arrive, if you like."

1. **"Confirm the first week with Amanda."** `[show if: flag.amanda_lunch_again]` `[flag: amanda_travel_answer = agreed]` `→ departure`
2. **"Leave her travel plans as they are."** `[flag: amanda_travel_answer = separate]` `→ departure`

## abroad

`[if: flag.epilogue_personal == 'abroad_rental']` The agent gives you the key to a small flat. She shows you which letter box sticks. You write the new postal address on the back of her card.

`[if: flag.epilogue_personal == 'abroad_lease']` The agent reads out the first month's terms and leaves the key beside the signed lease. From the front room you can see the ferry landing.

`[if: flag.amanda_travel_answer == 'agreed']` Amanda sets down her bag. She has already checked the time of her return sailing. She asks whether you want to go out for bread before the shops shut.

→ closing

## family

⚙️ The version without Celia (`celia_died`): her husband cooks. Nothing else in this beat needs her, because the clinic promise is only made at a lunch she was at.

`[if: flag.celia_died]` `→ family-without-her`

Your mother has set a place for you by the window. The sun is in your eyes. When you pull your chair round the corner of the table she passes you her plate as well. `[room: reset celia]`

> **Celia Vento:** "Here, serve me while you're over there. A little of the rice. Your father thinks I still eat as much as he does."

He brings the pot over with a towel round the handle and waits for you to help yourself.

> `[if: flag.celia_move_offer_status == 3]` **Celia Vento:** "When we got home from the residence, your father still had the clinic card in his coat. He was sure he'd left it with you."

> `[if: flag.celia_clinic_commitment == 'promised']` **Celia Vento:** "The clinic gave me Monday morning. Can I tell them you'll be with me?"

> `[if: flag.celia_clinic_commitment == 'declined']` **Celia Vento:** "Your sister checked her shift and said she can come on Monday. I gave the clinic her number in case they need to move it."

1. **"I'll be there. Tell me what time it is."** `[show if: flag.celia_clinic_commitment == 'promised']` `[flag: celia_clinic_commitment = kept]` `→ END`
   ↳ On Monday you take a seat beside her. When the nurse calls her name, Celia turns to you and waits for you to get up.
2. **"Ask my sister if she can go with you."** `[show if: flag.celia_clinic_commitment == 'promised']` `[flag: celia_clinic_commitment = released]` `→ END`
   ↳ She finds your sister's number in the book by the phone. The clinic still has Monday written down.
3. **"Stay for lunch."** `[show if: flag.celia_clinic_commitment != 'promised']` `→ END`
   ↳ Celia takes her plate back and reaches across you for the salt.

## family-without-her

Someone has moved the sugar bowl to make room for another plate. Your father brings lunch over from the stove. Her chair is pushed in at the end of the table. `[room: reset]`

> **Father:** "Your sister is coming at two. Taste this for me, will you? Your mother wrote down how much rice to use. Where the water ought to be it just says 'the usual'."

He gives you a spoon and takes one himself. For a minute the two of you stand at the stove eating out of the pot.

> **Father:** "I think I can give your sister some of that."

He turns the heat off. There's a pencil by the shopping list. Before he sits down he writes the amount of water on the back of the recipe.

1. **"Stay for lunch."** `→ END`
   ↳ Your father leaves the pot on the stove so it will still be warm when your sister comes.

## amanda

Amanda calls your own telephone in the afternoon. You can hear her closing a window before she speaks. `[room: reset]`

> `[if: flag.amanda_lunch == 'missed']` **Amanda Troes:** "I waited for a bit at the café. If we try again, tell me yourself if you have to move it."

> **Amanda Troes:** "Are you free on Thursday? I have the afternoon. There's a place near my mother's with three tables. If we go after one, the people from the shops will have gone back to work."

1. **"Yes. Pick somewhere."** `[flag: amanda_epilogue_plan = thursday]` `→ closing`
   ↳ > **Amanda Troes:** "All right. I'll send you the address."
2. **"I can't Thursday. What about next week?"** `[flag: amanda_epilogue_plan = proposed]` `→ closing`
   ↳ You hear her reach for something on the desk. "Let me check."
3. **"I need some time. I'll call you."** `[flag: amanda_epilogue_plan = deferred]` `→ closing`
   ↳ > **Amanda Troes:** "Of course."
   ↳ She waits a moment before hanging up.

## constituency

The person at reception has left your name off the list of people receiving visitors. He turns the list around when you arrive. `[room: reset]`

> **Receptionist:** "Would you like to start seeing people here next week? They've been asking me all morning and I didn't want to put your name down without checking."

1. **"Put me down for Tuesday afternoon."** `[flag: epilogue_personal = constituency]` `→ constituency-appointments`
   ↳ He checks the room schedule and writes your name down for Tuesday. There is room for three appointments.
2. **"I'd rather work on the programme."** `[flag: epilogue_personal = programme]` `→ constituency-programme`
   ↳ The receptionist calls the coordinator, who brings over the public work list.
3. **"Keep me off the list."** `→ closing`
   ↳ > **Receptionist:** "All right. I'll tell them to use the ordinary appointments."

## constituency-appointments

> **Receptionist:** "I can leave the three appointments open to the district, or give the first one to a group already waiting for an answer."

1. **"Offer the first appointment to the district petitioners."** `[show if: flag.mertens_petition_result == 'public_register' || flag.mertens_petition_result == 'district_contacts']` `[flag: constituency_first_work = petition]` `→ closing`
   ↳ He takes the signatories' contact from the district reply and offers them the first appointment. The other two times go on the notice at the counter.
2. **"Keep all three appointments on the ordinary list."** `[flag: constituency_first_work = appointments]` `→ closing`
   ↳ He posts the times at the counter. The clerks will book them in the order people ask.

## constituency-programme

> **Coordinator:** "I need someone to check the first page against what the offices have already published."

1. **"Start with the operating notices and the streets still waiting."** `[show if: flag.project1_public || flag.project1_access_reply == 'public' || flag.sanitation_remaining_published]` `[flag: constituency_first_work = project_record]` `→ closing`
   ↳ The coordinator takes you to the board where people copy down the public notices. She asks you to start there and puts the first working session in the office diary.
2. **"Start with the questions already lodged at this office."** `[flag: constituency_first_work = district_register]` `→ closing`
   ↳ The coordinator assigns you the district list and arranges a meeting with its clerk.

## closing

`[if: !flag.celia_died && flag.celia_clinic_commitment == 'promised']` On Monday, Celia sends a message after the appointment. She made other arrangements. She asks you to call her if you want to know when she's going back.

→ END
