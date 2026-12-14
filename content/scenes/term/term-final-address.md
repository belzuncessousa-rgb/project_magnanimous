---
id: term-final-address
title: "The Last Address"
kind: briefing
location: capital
required: true
scheduled: true
order: 8
when: "flag.retired || flag.withdrawn || (done.term-campaign && !flag.campaign_stopped)"
background: president-office
portraits: [late_face_1, late_face_2]
openingCast: []
chapter: 8
turn: 2
---

⚙️ The last address, assembled from the designed spheres (endings dossier; great-powers and foreign dossiers for "Kunasai abroad"; draft 1 section 4: one foreign verdict, `record.abroad`, and one flag for the topic, `address.abroad`). A sitting president defends a record; the player should recognise both the truth and the spin. The topic hub offers only spheres with something to say, each once: what has opened, the economy, the constitutional package and the institutions, accountability, services, safety, Kunasai abroad. Each topic plays the line that matches the term's record in words (`record.*`, engine: src/game/record.ts) and writes `address.<sphere>`. Every topic in which she states a position also writes `address_programme`; only then may a candidate close by asking for the vote (`address_asked`: a modest campaign act, the same in every state, applied by the engine). A president who is leaving closes without asking for anything. The brief address is a complete answer and moves nothing. Tone: plain sentences into a microphone; no figures.
⚙️ Earlier decisions answered for: all of them; this is where the term is said aloud. In particular `record_focus` (7.1: the aide has put that page on top), the Great Projects by name, the package and its clauses, the files (`files_outcome`, `files_next_term`), the hearing (`hearing_closed`, `case_source`), the debt (`record.debt`, `record.debt_holder`), the cartels (`record.cartels`), Strawberry (`strawberry_status`). Later: `term-other-lectern` (the rival answers the weakest sphere she addressed), `term-epilogue` (callbacks), the count (only through `address_asked`).

## opening

`[if: flag.candidate && !flag.withdrawn]` The hall staff leave one glass of water on the lectern. A campaign volunteer comes back for a copy of the schedule she left there. Through the curtain you can hear her asking whether the doors at the back are open.

`[if: flag.retired || flag.withdrawn]` An aide sets a second copy of the remarks by the microphone and tells you when the broadcast will begin.

`[if: flag.record_focus == 'services']` The aide has put the page on the clinics and schools on top, as you decided in February.

`[if: flag.record_focus == 'works']` The aide has put the page on the works on top, as you decided in February.

`[if: flag.record_focus == 'reforms']` The aide has put the page on the new rules on top, as you decided in February.

`[if: flag.record_focus == 'honest']` The first page is the one headed "What we did not finish". You asked for it to be first.

1. **"Keep it brief."** `[flag: final_address = brief]` `→ close`
   ↳ > **Lara Vento:** "Thank you for giving me a few minutes. There are people waiting to speak after me. I'll keep this short."
2. **"I'll speak about the government's record."** `[flag: final_address = full]` `→ topics`
   ↳ > **Lara Vento:** "Four years ago I stood before you and asked you to take my word for what I would do in office. Today you have my record. I'd like to give you my account of it."

## topics

⚙️ The hub of spheres. Each topic once; "Close the address" is always there and is the default. A topic is listed only when the record has something to say in it.

1. **"Close the address."** `→ close`
2. **"Tell them what has opened."** `[show if: flag.project1_operating || flag.project2_operating || flag.project3_operating || flag.project4_operating]` `[once]` `[flag: address_projects = true]` `[flag: address.opened = true]` `→ topics`
   ↳ > **Lara Vento:** "Some of you can use what we built. Others are still waiting for work we announced. Let me tell you how far we got."
   ↳ > `[if: flag.project.1 == 'operating' && flag.project1_operating == 1 && flag.taua_award_scope == 'road']` **Lara Vento:** "At Tauá the survey road and landing are in use. An ore yard there would still need its own order."
   ↳ > `[if: flag.project.1 == 'operating' && !(flag.project1_operating == 1 && flag.taua_award_scope == 'road')]` **Lara Vento:** "At Tauá the cleared yard is in use. Any work across its boundary has to go back to the title office."
   ↳ > `[if: flag.project.2 == 'operating']` **Lara Vento:** "Students in Tekoku can now use the first part of the research hub. The university can tell you which courses have places left and when there's room in the laboratory."
   ↳ > `[if: flag.project.3 == 'operating']` **Lara Vento:** "In Mognagna the first water service is open. The district office has the list of connections in that order and the requests still waiting."
   ↳ > `[if: flag.project.4 == 'operating']` **Lara Vento:** "In Tapira the first railway junction is taking freight. Growers can ask the freight office what it costs to load there and which services are running."
   ↳ > `[if: flag.project.5 == 'operating']` **Lara Vento:** "On the Ibira river the first landings are open. The posted timetable tells you which stops you can use."
   ↳ > `[if: flag.project.6 == 'operating']` **Lara Vento:** "In Vila Tamarin we've connected the first streets to the sewer. If your street is still waiting, the utility can tell you whether we need another order to reach your house."
   ↳ > `[if: (flag.project3_awarded && !flag.project3_operating) || (flag.project4_awarded && !flag.project4_operating)]` **Lara Vento:** "The additional works that are still under way have signed orders. Their opening dates come after inspection."
3. **"Talk about the economy."** `[once]` `[flag: address.economy = true]` `[flag: address_programme = true]` `→ topics`
   ↳ > `[if: flag.record.economy_direction == 'state']` **Lara Vento:** "The next budget should show what each public service brings in and what it costs to keep it open. Those are the figures I want used before anyone votes to extend one."
   ↳ > `[if: flag.record.economy_direction == 'market']` **Lara Vento:** "Where we brought in private firms, I want the next review to show you what you were promised under each contract and how much of it you've received."
   ↳ > `[if: flag.record.economy_direction == 'mixed']` **Lara Vento:** "The public accounts should show the receipts the Treasury keeps and the payments due under each partnership. That is what the next budget has to work with."
   ↳ > `[if: flag.tax_reformed == 1]` **Lara Vento:** "We raised the tax on higher incomes. Treasury can show the receipts collected under the new law."
   ↳ > `[if: flag.tax_reformed == 2]` **Lara Vento:** "We lowered the rates. The accounts show what we have to spend under those rates."
   ↳ > `[if: flag.record.economy_outcome == 'growth']` **Lara Vento:** "National output rose over the term. The state returns show where it rose and where work is still scarce."
   ↳ > `[if: flag.record.economy_outcome == 'stagnation']` **Lara Vento:** "National output has barely moved. I want the next budget to start with what the states can actually put to work."
   ↳ > `[if: flag.record.economy_outcome == 'contraction']` **Lara Vento:** "National output fell. We've already committed some of next year's income. The Treasury forecast shows how much we expect to have left for new work."
   ↳ > `[if: flag.record.debt == 'less']` **Lara Vento:** "The balance we owe is lower than the one we inherited."
   ↳ > `[if: flag.record.debt == 'more']` **Lara Vento:** "We owe more today than we did when I took office. Whoever signs the next budget will have those payments to make."
   ↳ > `[if: flag.record.debt_holder == 'savers']` **Lara Vento:** "Some of you bought government bonds with your savings. When those payments fall due, it’s you the Treasury owes."
   ↳ > `[if: flag.record.debt_holder == 'repudiated']` **Lara Vento:** "We refused to pay the disputed part of the sanitation loan. The rest is on the schedule."
   ↳ > `[if: flag.record.debt_holder == 'default']` **Lara Vento:** "We suspended payments. The balance still belongs in the handover."
   ↳ > `[if: flag.arrears > 0]` **Lara Vento:** "We still owe people who did the work we ordered. Some know when they’ll be paid. The others have handed over the goods and are still waiting for a date."
   ↳ > `[if: flag.minimum_wage == 'raised' || flag.minimum_wage == 'indexed']` **Lara Vento:** "We set a national wage floor. The labour offices can tell workers which rate belongs on their next pay slip."
4. **"Talk about the constitutional package."** `[show if: done.term-pec-vote]` `[once]` `[flag: address_constitution = true]` `[flag: address.institutions = true]` `[flag: address_programme = true]` `→ topics`
   ↳ > `[if: flag.pec_passed]` **Lara Vento:** "The Senate approved our constitutional package. When a government office issues an order under it, I want you to be able to look at that order and see exactly where its authority comes from."
   ↳ > `[if: flag.pec_passed && flag.constitution.representation == 'output']` **Lara Vento:** "The Senate now sits by what each state produces. The states that lost seats have not lost their claim on this government."
   ↳ > `[if: flag.pec_passed && flag.constitution.representation == 'population']` **Lara Vento:** "The published schedule allocates Senate seats by population. A state's delegation now reflects how many people live there."
   ↳ > `[if: flag.pec_passed && flag.constitution.finance == 'retention']` **Lara Vento:** "The states keep a greater share of what they collect. The federal accounts have to show what still comes to Treasury."
   ↳ > `[if: flag.pec_passed && flag.constitution.finance == 'equalization']` **Lara Vento:** "The protected payments to the states have a schedule of their own. The district offices can ask Treasury for the dates."
   ↳ > `[if: flag.pec_passed && flag.constitution.service == 'merit']` **Lara Vento:** "The selection rule is in force. Applicants can ask to see the requirements and where they placed."
   ↳ > `[if: flag.pec_electoral_effective]` **Lara Vento:** "The next president is chosen by the states, one vote each. I asked the Senate for that rule, and I will be counted by it."
   ↳ > `[if: !flag.pec_passed && flag.constitution.representation == 'output' && (flag.vote.term_lessa == 'passed' || flag.vote.term_lessa_return == 'passed')]` **Lara Vento:** "Lessa's amendment changed how Senate seats are distributed. The government package did not take effect. The presidential count keeps its existing rule."
   ↳ > `[if: !flag.pec_passed && flag.vote.term_lessa != 'passed' && flag.vote.term_lessa_return != 'passed' && (flag.vote.term_pec == 'failed' || flag.vote.term_lessa == 'failed' || flag.vote.term_lessa_return == 'failed')]` **Lara Vento:** "I asked the Senate to change those rules. I couldn’t get enough senators to vote with me. The election will go ahead under the rules you already know."
   ↳ > `[if: !flag.pec_passed && !flag.vote.term_pec && !flag.vote.term_lessa && !flag.vote.term_lessa_return]` **Lara Vento:** "We left the rules in force. The clerk can make the proposals available to anyone who wants to see what was considered."
   ↳ > `[if: flag.files_outcome == 'opened']` **Lara Vento:** "Families can go to the registry now and look for a name in the pages we opened. Some of them spent years just trying to find out who kept those records."
   ↳ > `[if: flag.files_outcome == 'compact']` **Lara Vento:** "Under the agreement I signed, families can find out where their relatives were buried. The names of the officers responsible remain sealed."
   ↳ > `[if: flag.files_next_term]` **Lara Vento:** "The files are still closed. I have promised in writing that the next term opens them."
   ↳ > `[if: flag.record.democracy == 'crisis_survived']` **Lara Vento:** "There was a week when I didn't know whether I'd still be here to hand over this office. I intend to see that transfer through."
5. **"Talk about accountability."** `[show if: flag.record.corruption != 'clean' || flag.anticorruption_formed]` `[once]` `[flag: address.accountability = true]` `→ accountability`
6. **"Review public services."** `[once]` `[flag: address_services = true]` `[flag: address.services = true]` `[flag: address_programme = true]` `→ topics`
   ↳ > `[if: flag.initiative.public_health]` **Lara Vento:** "Some clinics now have a team on duty at hours when their doors used to be shut. If you're still waiting for that extra shift, the district health office can tell you who's on duty and when."
   ↳ > `[if: !flag.initiative.public_health]` **Lara Vento:** "If your clinic still shuts before you can get there after work, ask the district health office who set those hours. You deserve an answer from them."
   ↳ > `[if: flag.initiative.basic_education]` **Lara Vento:** "There are teachers in classrooms that had none."
   ↳ > `[if: flag.initiative.transfers]` **Lara Vento:** "If you're waiting to hear about a family payment, ask the office for the date against your application. They keep a record of payments and a separate list of people still waiting for a decision."
   ↳ > `[if: flag.record.social == 'broad']` **Lara Vento:** "Life has got a little easier for families in much of the country. Some of you will remember the first week in years when you could make plans for Saturday without having to cancel something else. I want more families to have that week."
   ↳ > `[if: flag.record.social == 'limited']` **Lara Vento:** "Some districts have seen improvements. Those of you still waiting should know who to call and when you can expect an answer."
   ↳ > `[if: flag.record.social == 'deteriorated']` **Lara Vento:** "For too many families it's harder to get by now than it was when I took office. You know what you had to give up first. You were entitled to expect better of my government."
   ↳ > `[if: flag.strawberry_status == 'leaving']` **Lara Vento:** "Strawberry has said it plans to move its engineering work abroad. Works should put the notice with the offers we made, so the next team can see what was still open."
   ↳ > `[if: flag.strawberry_status == 'relocated']` **Lara Vento:** "Strawberry moved its engineering work abroad. The next government will have to decide what it can offer the people whose jobs went with it."
   ↳ > `[if: flag.strawberry_status == 'retained']` **Lara Vento:** "We reached terms to keep Strawberry's engineering work here. The university can tell students which places the agreement provides."
   ↳ > `[if: flag.communion_service_operating]` **Lara Vento:** "In some towns the parish feeds people and the municipality pays for the meal. Anyone may eat there."
7. **"Talk about safety."** `[show if: flag.record.cartels != 'active' || flag.palace_attempts || flag.authority_survived]` `[once]` `[flag: address.safety = true]` `[flag: address_programme = true]` `→ topics`
   ↳ > `[if: flag.record.cartels == 'both']` **Lara Vento:** "The Red Tree and the Piranhas were dismantled. Justice still has cases to finish. People should be able to take a complaint to their own district office again."
   ↳ > `[if: flag.record.cartels == 'one' && flag.rt_status == 'dismantled']` **Lara Vento:** "The Red Tree was dismantled. The Piranhas still have people around the port. Those offices need staff who can take statements and keep cases open."
   ↳ > `[if: flag.record.cartels == 'one' && flag.bp_status == 'dismantled']` **Lara Vento:** "The Piranhas were dismantled. The Red Tree still has people on the river. The districts there need to know which offices are taking complaints."
   ↳ > `[if: flag.record.cartels == 'won']` **Lara Vento:** "The war on the river is over. The boats are running again. I have read the names of the people who died making that possible."
   ↳ > `[if: flag.record.cartels == 'war']` **Lara Vento:** "The river is not at peace. People have died there in the service of this Republic, and I know their names."
   ↳ > `[if: flag.record.cartels == 'dominance' || flag.record.cartels == 'accommodated']` **Lara Vento:** "There are places on the river where a family still has to ask who will take its complaint. The district offices need the staff to give those families an answer in writing."
   ↳ > `[if: flag.palace_attempts]` **Lara Vento:** "I survived an attempt on my life here at the palace."
   ↳ > `[if: flag.authority_survived && !flag.palace_attempts]` **Lara Vento:** "When civilian authority was challenged, the government stayed in office. Orders to the services continue to go out under the authority of the Republic."
8. **"Talk about Kunasai abroad."** `[once]` `[flag: address.abroad = true]` `[flag: address_programme = true]` `→ topics`
   ↳ > `[if: flag.record.abroad == 'limited']` **Lara Vento:** "We kept our commitments abroad limited. Kunasai kept its own counsel. The work we chose to finance here still has to fit the money in the Treasury."
   ↳ > `[if: flag.record.abroad == 'balanced']` **Lara Vento:** "We've been able to negotiate with both powers. When we hand over the files I want it to be clear which terms we've accepted and what the next government is still free to negotiate."
   ↳ > `[if: flag.record.abroad == 'federation']` **Lara Vento:** "Our closest partner is the Arennian Federation. The offices carrying out our agreements should show what has been delivered and which obligations still fall to Kunasai."
   ↳ > `[if: flag.record.abroad == 'zharan']` **Lara Vento:** "Our closest partner is Zharan. The agreements this government signed should be read with the construction and payment dates the offices have actually confirmed."
   ↳ > `[if: flag.record.abroad == 'dependent']` **Lara Vento:** "Some decisions now require the consent of our partners. Anyone proposing to change the terms should say which work and payments would have to be renegotiated."
   ↳ > `[if: flag.record.abroad.stage >= 3]` **Lara Vento:** "Vassel has joined the council with Kunasai and Arenza. Each government still answers to its own voters. Where a decision needs each government's consent, the charter says so."
   ↳ > `[if: flag.record.abroad.stage == 2]` **Lara Vento:** "The charter with Arenza is in force. The council can act when our governments agree. Other countries still have a decision to make about joining it."
   ↳ > `[if: flag.record.abroad.stage == 1]` **Lara Vento:** "We have signed operating arrangements with Arenza. The commission can use them now. A wider charter is a separate decision."
   ↳ > `[if: flag.arenza_terms == 'narrow']` **Lara Vento:** "We signed the customs article with Arenza. Customs can tell carriers which forms it accepts under that agreement."
   ↳ > `[if: flag.record.abroad.mondrath]` **Lara Vento:** "The Strait still has questions before both governments. Port and passenger offices can give people the dates and charges they have confirmed."

## accountability

⚙️ What she says about her own government's conduct, by `record.corruption` (clean / mixed / scandal / captured). A case still before an institution gets the one sentence a sitting president may say about it. On `captured` the player chooses between the published record and owning it; owning it is the personal course's last public act.

> `[if: flag.record.corruption == 'clean' && flag.anticorruption_formed]` **Lara Vento:** "We set up an office to investigate public contracts. The next government should keep the referrals going through its register and let the investigators finish the work it inherits."

> `[if: flag.record.corruption == 'mixed']` **Lara Vento:** "We made agreements to get legislation through the Senate. The offices that reviewed them should be able to say what was paid, and which commitments still need an answer."

> `[if: flag.record.corruption == 'scandal']` **Lara Vento:** "There have been allegations about this government. A contract file and a newspaper account can raise questions. The offices reviewing the evidence have to be free to answer them."

> `[if: flag.hearing_requested && !flag.hearing_closed]` **Lara Vento:** "The hearing is still open. The committee has to hear the evidence. Whatever it finds, I’ll accept the finding."

> `[if: flag.hearing_closed]` **Lara Vento:** "The Senate left me in office. The committee's report and its exhibits remain on the register."

`[if: flag.record.corruption != 'captured']` `→ topics`

1. **"Keep my remarks to the published record."** `→ topics`
   ↳ > **Lara Vento:** "I'll confine my remarks tonight to what's already on the public record."
2. **"I will answer for the decisions I authorized."** `[flag: address_owned = true]` `[flag: path_hold += 1]` `[flag: address_programme = true]` `→ topics`
   ↳ > **Lara Vento:** "Things were done in this government's name that I would not want done in yours. I authorized some of them. I will answer for those, here or wherever I am asked."

## close

⚙️ A candidate who stated a position may ask for the vote; anyone may simply thank the room. A president who is leaving has nothing to ask for.

1. **"Thank them for listening."**
   ↳ > **Lara Vento:** "Thank you for hearing me out. To those of you who gave up the evening to be here, and to everyone listening at home, good night."
2. **"Ask for their vote."** `[show if: flag.candidate && !flag.withdrawn && !flag.retired && flag.address_programme]` `[flag: address_asked = true]`
   ↳ > **Lara Vento:** "When you vote, I hope you'll think about something my government did that mattered where you live. You know whether it worked. On that record, I'm asking you for four more years."

The light by the microphone goes dark. The aide waits for you to step away before collecting the second copy.

`[if: !flag.candidate || flag.withdrawn || flag.retired]` `→ END`

⚙️ Two late faces (author, 2 December 2026): two very capable people Lara only meets here, after the deals are done and the list has gone out with the filing (8.1). Slots `late_face_1` (a candidate for Justice, Interior and Labour) and `late_face_2` (a candidate for Defense), both PLACEHOLDERS — identity to be written by the author and ChatGPT. Only for a president who is running. Each has one short moment (`met.late_face_1`, `met.late_face_2`), and each gives one hidden option to telephone the palace and change the list for that chair: `cabinet.<ministry> = independent`, `cabinet.<ministry>.name = late_face_N`.
⚙️ A chair no party holds is taken at no cost. Where the closed list gave that chair to a party (`cabinet.<ministry>` is a party id: any party, not only the Vanguard), the change after the announcement is a public betrayal, stronger than losing the chair at the list. The scene writes `cabinet_switch` and `cabinet_switch.name`, and the engine does the rest at that choice (src/game/cabinet.ts, `lateCabinetSwitch`): four points of that party's opinion, its support withdrawn at once through what the election already reads (`coalition_offer.<party> = declined`, `nf_pact`, `fff_endorses`, `bench_debts`, as at the list), `cabinet_betrayed.<party>` and `cabinet_betrayed.<ministry>` for the lines that answer (the party's leader on election night, `term-election`; one epilogue line). No new election term. The two chairs stay Justice and Defense: making the second face follow whichever chair a party holds would need the placeholder to be two people.

`[if: flag.candidate && !flag.withdrawn && !flag.retired]` `[flag: met.late_face_1 = true]` At the foot of the platform, a woman is folding the hall's copy of the constitution back along its creases. The organiser introduces Lídia Foz. She runs the legal advice desk at the municipal library and took questions while your car was on the way. `[room: late_face_1]`

> `[if: flag.candidate && !flag.withdrawn && !flag.retired]` **Lídia Foz:** "A woman brought a summons for tomorrow. She thought the debate over immunity meant she needn’t go. I showed her whose offices the article actually names. She’s arranged for her sister to open the shop."

`[if: flag.candidate && !flag.withdrawn && !flag.retired]` `[flag: met.late_face_2 = true]` The other woman is Teresa Aral, a retired officer who now teaches public accounts. On her copy of the campaign sheet she has crossed out a column total in green pencil. `[room: late_face_2]`

> `[if: flag.candidate && !flag.withdrawn && !flag.retired]` **Teresa Aral:** "Your sheet counts the pensioners twice. Once under their old service and again under pensions. My husband’s on both lists. He’d be delighted if it meant he got paid twice."

`[if: flag.candidate && !flag.withdrawn && !flag.retired]` The organiser tells you both women agreed to be considered for the cabinet if you won. Your aide still has the list you published. There is time to telephone the palace before tonight’s edition closes.

> `[if: flag.candidate && !flag.withdrawn && !flag.retired]` **Campaign aide:** "Foz can bring the legal clinics in Ibira out for you. The pension societies in Tekoku have asked Aral to publish her corrections. If we change both names tonight the first question tomorrow will be who else is going."

> `[if: flag.cabinet.justice && flag.cabinet.justice != 'independent' && flag.cabinet.justice != 'sitting']` **Campaign aide:** "Justice is in a signed party agreement. They can still pull their people off the campaign."

> `[if: flag.cabinet.defense && flag.cabinet.defense != 'independent' && flag.cabinet.defense != 'sitting']` **Campaign aide:** "The party that holds Defense has already printed the posters. We'll lose their backing if you do this."

→ last-choices

## last-choices

1. **Leave the list as it stands.** `→ END`
2. **"Telephone the palace: the jurist for Justice, Interior and Labour."** `[show if: flag.met.late_face_1]` `[once]` `[flag: cabinet_switch.name = late_face_1]` `[flag: cabinet_switch = justice]` `→ last-choices`
   ↳ `[if: flag.cabinet_betrayed.justice]` The chief of staff's office takes the call and reads the line back twice. That chair was on a party's page, and the list was already public. Its leader will hear it on the radio.
   ↳ `[if: !flag.cabinet_betrayed.justice]` The chief of staff's office takes the call and writes the name in. No party held that chair.
3. **"Telephone the palace: the specialist for Defense."** `[show if: flag.met.late_face_2]` `[once]` `[flag: cabinet_switch.name = late_face_2]` `[flag: cabinet_switch = defense]` `→ last-choices`
   ↳ `[if: flag.cabinet_betrayed.defense]` The chief of staff's office takes the call and reads the line back twice. That chair was on a party's page, and the list was already public. Its leader will hear it on the radio.
   ↳ `[if: !flag.cabinet_betrayed.defense]` The chief of staff's office takes the call and writes the name in. No party held that chair.

→ END
