---
id: party-veldra-envelopes
title: "The Name on the Envelopes"
kind: briefing
location: ibicui
required: false
when: "(flag.veldra_public_debate || flag.civic_pilot_operating || flag.civic_rules_published || flag.civic_right_in_force || flag.crisis_nf_mobilization || compass.IDEN <= -3) && !flag.veldra_council_result"
background: president-office
portraits: []
chapter: 4
turn: 3
---

## opening

`[flag: veldra_public_debate = true]`

The mayor has put two envelopes on the table. Both reached the municipal offices. One says St. Veldra. The other says Estuário above the same postal code.

> **Mayor:** "The second came from the petition committee. The registry still uses St. Veldra. They want the council to adopt Estuário, and they'd like to know whether you'd support that at the hearing."

A councillor who signed the petition has brought the committee's proposed wording. Across from her, a councillor who opposes the change has opened the minutes at the page giving the hearing date.

> **Petition councillor:** "The city's name honours the Veldran settlers. My neighbours come from all over the country. We chose Estuário because we wanted a name for the place we all live. I'd like that reason in the minutes before we vote."

> **Opposing councillor:** "My family came here from Mognagna. We call it St. Veldra because that's the city we've lived in for three generations. I don't want to change it. I also want an answer for people whose deeds and certificates already say St. Veldra."

The mayor puts the minutes between the envelopes.

> **Mayor:** "I'll ask the registry what their offices would accept if the motion carries. We can give residents that answer before we ask them to speak."

→ positions

## positions

1. **"Who has the authority to decide?"** `[once]` `-> authority`
2. **"What do you want people to hear before the vote?"** `[once]` `-> witnesses`
3. **"I support changing the name through the city's procedure."** `[flag: veldra_name_position = support]` `-> statement`
4. **"I will use St. Veldra. I oppose the change."** `[flag: veldra_name_position = oppose]` `[flag: veldra_statement_published = true]` `-> end`
   ↳ > **Mayor:** "I'll put your statement on the public list with the other submissions."
   ↳ > **Petition councillor:** "I'd like ours next to it. The council still has to hear the people who signed it."
5. **"The city can decide. I won't take a position."** `[flag: veldra_name_position = local]` `-> end`
   ↳ > **Mayor:** "Then I'll tell the clerk to send you the minutes after the hearing. The two submissions can go out with the agenda."

## authority

The mayor puts the hearing notice on top.

> **Mayor:** "The council hears submissions and votes. If the motion carries, the clerk files the decision with the state registry. We'd wait for the registry date before changing the name on municipal letters. You can give us your view today and the council still has to vote."

→ positions

## witnesses

The petition councillor turns over her list of speakers. Beside two names she has written what they are bringing.

> **Petition councillor:** "One of our witnesses found the minutes that record why the name was chosen. She'll bring a copy so we can hear what the original council said in its own words."

> **Opposing councillor:** "I asked the city archivist to bring an old property entry and show us how it's filed. If letters start saying Estuário, I'd like people to know where to look for a deed that says St. Veldra."

→ positions

## statement

> **Mayor:** "I'd record that you support adopting Estuário through the council's procedure. May I circulate your statement with the agenda?"

1. **"You may circulate it."** `[flag: veldra_statement_published = true]`
   ↳ The mayor asks the clerk to put your statement with the public submissions. The opposing councillor asks for a copy of the wording.
2. **"Keep this between us."**
   ↳ The mayor sets the note down on his side of the table. He asks the clerk to send out the agenda without a statement from your office.

## end

-> END
