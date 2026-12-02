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
portraits: []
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
   ↳ > **Lara Vento:** "Thank you for listening. There are still decisions due before the end of this term. I want to leave time for the people responsible for those decisions to do their work."
2. **"I'll speak about the government's record."** `[flag: final_address = full]` `→ topics`
   ↳ > **Lara Vento:** "Thank you for joining me. Before this term ends, I want to tell you where the work stands and which decisions are still ahead of us."

## topics

⚙️ The hub of spheres. Each topic once; "Close the address" is always there and is the default. A topic is listed only when the record has something to say in it.

1. **"Close the address."** `→ close`
2. **"Tell them what has opened."** `[show if: flag.project1_operating || flag.project2_operating || flag.project3_operating || flag.project4_operating]` `[once]` `[flag: address_projects = true]` `[flag: address.opened = true]` `→ topics`
   ↳ > **Lara Vento:** "The local offices will publish the areas the works reach today. The remaining work needs its own dates and its own funding."
   ↳ > `[if: flag.project.1 == 'operating']` **Lara Vento:** "In Ibira the mine is working and the yard beside it is hiring."
   ↳ > `[if: flag.project.2 == 'operating']` **Lara Vento:** "In Tekoku the hub has taken its first class."
   ↳ > `[if: flag.project.3 == 'operating']` **Lara Vento:** "In Mognagna the water reaches villages that used to wait for a truck."
   ↳ > `[if: flag.project.4 == 'operating']` **Lara Vento:** "In Tapira the trains run to the port, and the growers can read the charges on the gate."
   ↳ > `[if: flag.project.5 == 'operating']` **Lara Vento:** "On the Ibira river the boats keep a timetable."
   ↳ > `[if: flag.project.6 == 'operating']` **Lara Vento:** "In Vila Tamarin the first streets are connected, and the list of the next ones is public."
3. **"Talk about the economy."** `[once]` `[flag: address.economy = true]` `[flag: address_programme = true]` `→ topics`
   ↳ > `[if: flag.record.economy_direction == 'state']` **Lara Vento:** "We kept in public hands what the country cannot do without, and we asked those who have most to pay most."
   ↳ > `[if: flag.record.economy_direction == 'market']` **Lara Vento:** "We lowered what the state takes and let those who build do the building. I was not elected to do that, and I did it because it worked."
   ↳ > `[if: flag.record.economy_direction == 'mixed']` **Lara Vento:** "We kept some things and shared others. Nobody got the whole of what they asked for, including me."
   ↳ > `[if: flag.record.economy_outcome == 'growth']` **Lara Vento:** "The country produces more than it did four years ago, and that can be checked."
   ↳ > `[if: flag.record.economy_outcome == 'stagnation']` **Lara Vento:** "The country produces about what it did four years ago. I will not call that a success."
   ↳ > `[if: flag.record.economy_outcome == 'contraction']` **Lara Vento:** "The country produces less than it did four years ago. That happened on my watch, and I will say why."
   ↳ > `[if: flag.record.debt == 'less']` **Lara Vento:** "We owe less than we found."
   ↳ > `[if: flag.record.debt == 'more']` **Lara Vento:** "We owe more than we found. I can tell you what it bought."
   ↳ > `[if: flag.record.debt_holder == 'savers']` **Lara Vento:** "And more of it is owed to Kunasaians than to anyone abroad."
   ↳ > `[if: flag.record.debt_holder == 'repudiated']` **Lara Vento:** "We refused to pay for a contract that was signed to rob us. I would refuse again."
   ↳ > `[if: flag.arrears > 0]` **Lara Vento:** "There are suppliers this government has not yet paid. They have a schedule and I have signed it."
   ↳ > `[if: flag.minimum_wage == 'raised' || flag.minimum_wage == 'indexed']` **Lara Vento:** "There is a wage in this country below which nobody may be paid."
4. **"Talk about the constitutional package."** `[show if: done.term-pec-vote]` `[once]` `[flag: address_constitution = true]` `[flag: address.institutions = true]` `[flag: address_programme = true]` `→ topics`
   ↳ > `[if: flag.pec_passed]` **Lara Vento:** "The Senate adopted a package. The published text is the one the offices must apply. I want every order issued under it to say which power it uses."
   ↳ > `[if: flag.pec_passed && flag.constitution.representation == 'output']` **Lara Vento:** "The Senate now sits by what each state produces. The states that lost seats have not lost their claim on this government."
   ↳ > `[if: flag.pec_passed && flag.constitution.representation == 'population']` **Lara Vento:** "The Senate now sits by how many people live in each state. A senator from Ibicuí and a senator from Ibira answer to the same number of citizens."
   ↳ > `[if: flag.pec_electoral_effective]` **Lara Vento:** "The next president is chosen by the states, one vote each. I asked the Senate for that rule, and I will be counted by it."
   ↳ > `[if: !flag.pec_passed && flag.constitution.representation == 'output' && (flag.vote.term_lessa == 'passed' || flag.vote.term_lessa_return == 'passed')]` **Lara Vento:** "Lessa's amendment changed how Senate seats are distributed. The government package did not take effect. The presidential count keeps its existing rule."
   ↳ > `[if: !flag.pec_passed && flag.vote.term_lessa != 'passed' && flag.vote.term_lessa_return != 'passed' && (flag.vote.term_pec == 'failed' || flag.vote.term_lessa == 'failed' || flag.vote.term_lessa_return == 'failed')]` **Lara Vento:** "The proposal that went to the Senate fell short. The current rules stay in force."
   ↳ > `[if: !flag.pec_passed && !flag.vote.term_pec && !flag.vote.term_lessa && !flag.vote.term_lessa_return]` **Lara Vento:** "We left the rules in force. The clerk can make the proposals available to anyone who wants to see what was considered."
   ↳ > `[if: flag.files_outcome == 'opened']` **Lara Vento:** "The registers of the old regime are open. Anyone may read them on a Thursday. Some of you already have."
   ↳ > `[if: flag.files_outcome == 'compact']` **Lara Vento:** "The families were told where. They were not told by whom. That was the agreement, and I signed it."
   ↳ > `[if: flag.files_next_term]` **Lara Vento:** "The files are still closed. I have promised in writing that the next term opens them."
   ↳ > `[if: flag.record.democracy == 'crisis_survived']` **Lara Vento:** "There was a week when this office might not have been mine to hand on. It is. I intend to hand it on."
5. **"Talk about accountability."** `[show if: flag.record.corruption != 'clean' || flag.anticorruption_formed]` `[once]` `[flag: address.accountability = true]` `→ accountability`
6. **"Review public services."** `[once]` `[flag: address_services = true]` `[flag: address.services = true]` `[flag: address_programme = true]` `→ topics`
   ↳ > `[if: flag.initiative.public_health]` **Lara Vento:** "Some clinics have been able to add hours. The district offices will publish those hours where patients can check them."
   ↳ > `[if: !flag.initiative.public_health]` **Lara Vento:** "The people who wrote about clinic hours have a right to a reply from the office that sets them. The district offices have those requests."
   ↳ > `[if: flag.initiative.basic_education]` **Lara Vento:** "There are teachers in classrooms that had none."
   ↳ > `[if: flag.record.social == 'broad']` **Lara Vento:** "In most of the country people live somewhat better than they did. Not everywhere, and I know where."
   ↳ > `[if: flag.record.social == 'deteriorated']` **Lara Vento:** "There are states where people live worse than they did. I will name them before my opponents do."
   ↳ > `[if: flag.strawberry_status == 'leaving' || flag.strawberry_status == 'relocated']` **Lara Vento:** "Strawberry is moving its engineers abroad. We did not keep them. The next government must give the next ones a reason to stay."
   ↳ > `[if: flag.strawberry_status == 'retained']` **Lara Vento:** "Strawberry stayed, and so did the people it trains."
   ↳ > `[if: flag.communion_service_operating]` **Lara Vento:** "In some towns the parish feeds people and the municipality pays for the meal. Anyone may eat there."
7. **"Talk about safety."** `[show if: flag.record.cartels != 'active' || flag.palace_attempts || flag.authority_survived]` `[once]` `[flag: address.safety = true]` `[flag: address_programme = true]` `→ topics`
   ↳ > `[if: flag.record.cartels == 'both']` **Lara Vento:** "Two organisations that ruled a river and a port four years ago no longer exist. Their leaders are in front of judges."
   ↳ > `[if: flag.record.cartels == 'one']` **Lara Vento:** "One of the organisations that ruled this country's edges is finished. The other is not, and I will not pretend it is."
   ↳ > `[if: flag.record.cartels == 'won']` **Lara Vento:** "There was a war on our river and it is over. The boats run again. It was won by people whose names I know, and some of them did not come home."
   ↳ > `[if: flag.record.cartels == 'war']` **Lara Vento:** "The river is not at peace. People have died there in the service of this Republic, and I know their names."
   ↳ > `[if: flag.record.cartels == 'dominance' || flag.record.cartels == 'accommodated']` **Lara Vento:** "The river is quiet tonight. I will say only that quiet is not the same as law, and that the next four years must make it law."
   ↳ > `[if: flag.palace_attempts]` **Lara Vento:** "Someone came to the palace to end this government by another means. He did not."
8. **"Talk about Kunasai abroad."** `[once]` `[flag: address.abroad = true]` `[flag: address_programme = true]` `→ topics`
   ↳ > `[if: flag.record.abroad == 'limited']` **Lara Vento:** "We signed little and owe little. Kunasai kept its own counsel."
   ↳ > `[if: flag.record.abroad == 'balanced']` **Lara Vento:** "We dealt with the Federation and with Zharan and belong to neither."
   ↳ > `[if: flag.record.abroad == 'federation']` **Lara Vento:** "Our closest partner is the Arennian Federation. I chose that, and I can show you what it brought."
   ↳ > `[if: flag.record.abroad == 'zharan']` **Lara Vento:** "Our closest partner is Zharan. I chose that, and I can show you what it built."
   ↳ > `[if: flag.record.abroad == 'dependent']` **Lara Vento:** "We took the terms we were offered because the alternative was worse."
   ↳ > `[if: flag.record.abroad == 'bloc' && flag.record.abroad.stage >= 3]` **Lara Vento:** "With Arenza and Vassel we sit at one table and speak with one voice at the others. Three small countries are harder to ignore than one."
   ↳ > `[if: flag.record.abroad == 'bloc' && flag.record.abroad.stage < 3]` **Lara Vento:** "With Arenza we have a charter, and a council that can decide only what both of us accept. It is a beginning."
   ↳ > `[if: flag.record.abroad.mondrath]` **Lara Vento:** "And in the Strait we have a neighbour who is not a friend. The next president should read that file first."

## accountability

⚙️ What she says about her own government's conduct, by `record.corruption` (clean / mixed / scandal / captured). A case still before an institution gets the one sentence a sitting president may say about it. On `captured` the player chooses between the published record and owning it; owning it is the personal course's last public act.

> `[if: flag.record.corruption == 'clean']` **Lara Vento:** "This government built an office to investigate governments, and let it work. It has found nothing against us, and it was free to."

> `[if: flag.record.corruption == 'mixed']` **Lara Vento:** "Arrangements were made to pass what needed passing. They are the ordinary business of a Senate, and they are on the record for anyone to weigh."

> `[if: flag.record.corruption == 'scandal']` **Lara Vento:** "You have read what the newspapers printed. Some of it is true. All of it is in front of the people whose job is to judge it."

> `[if: flag.hearing_requested && !flag.hearing_closed]` **Lara Vento:** "There are decisions still before the institutions. I will not comment on them tonight, except to say that I will accept what they find."

> `[if: flag.hearing_closed]` **Lara Vento:** "The Senate heard the case and declined to act. The report stays on file, where it belongs."

`[if: flag.record.corruption != 'captured']` `→ topics`

1. **"Keep my remarks to the published record."** `→ topics`
   ↳ > **Lara Vento:** "The record is public. I have nothing to add to it tonight."
2. **"I will answer for the decisions I authorized."** `[flag: address_owned = true]` `[flag: path_hold += 1]` `[flag: address_programme = true]` `→ topics`
   ↳ > **Lara Vento:** "Things were done in this government's name that I would not want done in yours. I authorized some of them. I will answer for those, here or wherever I am asked."

## close

⚙️ A candidate who stated a position may ask for the vote; anyone may simply thank the room. A president who is leaving has nothing to ask for.

⚙️ Two late faces (author, 2 December 2026): two very capable people Lara only meets here, after the deals are done and the list has gone out with the filing (8.1). Slots `late_face_1` (a candidate for Justice, Interior and Labour) and `late_face_2` (a candidate for Defense), both PLACEHOLDERS — identity to be written by the author and ChatGPT. Only for a president who is running. Each has one short moment (`met.late_face_1`, `met.late_face_2`), and each gives one hidden option to telephone the palace and change the list for that chair: `cabinet.<ministry> = independent`, `cabinet.<ministry>.name = late_face_N`.
⚙️ A president who promised that chair to nobody takes the person at no cost. Where the chair is on the Vanguard's page and still stands (`cv_terms` for Justice; `cv_terms == 'all'` or `cv_security == 'defense'` for Defense), the change after the announcement is a public betrayal, stronger than at the list: four points of the Vanguard's opinion (read by the election's coalition entry `cv_opinion` and by the chapter 8 rules that read that opinion), its campaign support withdrawn at once (`coalition_offer.cv = declined`: the election's `coalition_offer` entry and the shared platforms), `cabinet_betrayed.cv` and `cabinet_betrayed.<ministry>` for the lines that answer: Ziara Keln on election night (`term-election`) and one epilogue line. No new election term.
⚙️ IDEAS for `late_face_1` (suggestions for the author and ChatGPT, not decisions). (a) A constitutional jurist who explains the package to a hall without notes; she answers for the clauses Lara filed (`constitution.*`, `pec_passed`). (b) Senator Augusta Lessa (`lessa`), the reform's champion, if the author wants her to cross the aisle. (c) A judge who ruled against the government during the term (`term-hearing`). Hesitation: it is the Vanguard's chair on that ticket, and Renata Salgado's on every other.
⚙️ IDEAS for `late_face_2` (suggestions for the author and ChatGPT, not decisions). (a) A retired officer or defence scholar who corrects the hall's figures; she answers for the Guard and the files (`jaguars_defunded`, `files_petition`, `authority_survived`). (b) Rosa Delmar's lawyer from the Families (`delmar`), as a civilian for Defense. (c) General Cazal's former aide (`cazal`). Hesitation: on the Vanguard's ticket this is the security chair it wanted most; taking it back after the announcement tells the party what she thinks it wanted the chair for.

`[if: flag.candidate && !flag.withdrawn && !flag.retired]` `[flag: met.late_face_1 = true]` At the foot of the platform the organisers bring two people to be introduced. The first is a jurist who took the hall's questions on the constitutional text while you were still in the car, without notes.

> `[if: flag.candidate && !flag.withdrawn && !flag.retired]` **A jurist in the hall:** "They asked what the text changes for an ordinary case, Madam President. I told them which articles, and which it does not touch."

`[if: flag.candidate && !flag.withdrawn && !flag.retired]` `[flag: met.late_face_2 = true]` The second is a defence specialist who corrected a figure on the hall's briefing sheet before it was printed.

> `[if: flag.candidate && !flag.withdrawn && !flag.retired]` **A defence specialist in the hall:** "The sheet had the garrison strengths a year out of date, Madam President. I gave them the current ones, and where they are published."

`[if: flag.candidate && !flag.withdrawn && !flag.retired]` *The list went out with the filing. Neither of them is on it.*

1. **"Thank them for listening."**
2. **"Ask for their vote."** `[show if: flag.candidate && !flag.withdrawn && flag.address_programme]` `[flag: address_asked = true]`
   ↳ > **Lara Vento:** "You have heard what I did and what I did not. I am asking you for four more years to finish it."
3. **"Telephone the palace: the jurist for Justice, Interior and Labour."** `[show if: flag.met.late_face_1]` `[once]` `[flag: cabinet_listed = true]` `[if: flag.cv_terms && flag.cabinet.justice != 'independent' && flag.cabinet.justice != 'sitting']` `[cv opinion -4]` `[if: flag.cv_terms && flag.cabinet.justice != 'independent' && flag.cabinet.justice != 'sitting']` `[flag: coalition_offer.cv = declined]` `[if: flag.cv_terms && flag.cabinet.justice != 'independent' && flag.cabinet.justice != 'sitting']` `[flag: cabinet_betrayed.cv = true]` `[if: flag.cv_terms && flag.cabinet.justice != 'independent' && flag.cabinet.justice != 'sitting']` `[flag: cabinet_betrayed.justice = true]` `[if: true]` `[flag: cabinet.justice = independent]` `[flag: cabinet.justice.name = late_face_1]` `→ close`
   ↳ `[if: flag.cabinet_betrayed.justice]` The chief of staff's office takes the call and reads the line back twice. That chair was on the Vanguard's page, and the list was already public. Ziara Keln will hear it on the radio.
   ↳ `[if: !flag.cabinet_betrayed.justice]` The chief of staff's office takes the call and writes the name in. Nobody had been promised that chair.
4. **"Telephone the palace: the specialist for Defense."** `[show if: flag.met.late_face_2]` `[once]` `[flag: cabinet_listed = true]` `[if: (flag.cv_terms == 'all' || flag.cv_security == 'defense') && flag.cabinet.defense != 'independent' && flag.cabinet.defense != 'sitting']` `[cv opinion -4]` `[if: (flag.cv_terms == 'all' || flag.cv_security == 'defense') && flag.cabinet.defense != 'independent' && flag.cabinet.defense != 'sitting']` `[flag: coalition_offer.cv = declined]` `[if: (flag.cv_terms == 'all' || flag.cv_security == 'defense') && flag.cabinet.defense != 'independent' && flag.cabinet.defense != 'sitting']` `[flag: cabinet_betrayed.cv = true]` `[if: (flag.cv_terms == 'all' || flag.cv_security == 'defense') && flag.cabinet.defense != 'independent' && flag.cabinet.defense != 'sitting']` `[flag: cabinet_betrayed.defense = true]` `[if: true]` `[flag: cabinet.defense = independent]` `[flag: cabinet.defense.name = late_face_2]` `→ close`
   ↳ `[if: flag.cabinet_betrayed.defense]` The chief of staff's office takes the call and reads the line back twice. That chair was on the Vanguard's page, and the list was already public. Ziara Keln will hear it on the radio.
   ↳ `[if: !flag.cabinet_betrayed.defense]` The chief of staff's office takes the call and writes the name in. Nobody had been promised that chair.

The light by the microphone goes dark. The aide waits for you to step away before collecting the second copy.

→ END
