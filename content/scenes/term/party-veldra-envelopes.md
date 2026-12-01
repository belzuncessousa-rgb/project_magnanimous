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

The mayor has put two pieces of correspondence on the table. Both are addressed to the municipal offices. One says St. Veldra. The petitioners have typed Estuário above the same postal code on the other.

> **Mayor:** "The second one came from the petition committee. They know we accept it. They'd like to know what you'll call the city if you come to speak here next month."

A councillor who signed the petition has brought the committee's proposed wording. Across from her, a councillor who opposes the change has opened the minutes at the page giving the hearing date.

> **Petition councillor:** "We'd like the city's name to better reflect the people who live here. We can put the history in the public record before the vote."

> **Opposing councillor:** "People have asked whether their documents will still be accepted. I'd like that answered at the same hearing."

The mayor takes the minutes from him. "We can answer that before the hearing. The question on the agenda is the name."

→ positions

## positions

1. **"Who has the authority to decide?"** `[once]` `-> authority`
2. **"What do you want people to hear before the vote?"** `[once]` `-> witnesses`
3. **"I support changing the name through the city's procedure."** `[flag: veldra_name_position = support]` `-> statement`
4. **"I will use St. Veldra. I oppose the change."** `[flag: veldra_name_position = oppose]` `[flag: veldra_statement_published = true]` `-> end`
   ↳ > **Petition councillor:** "I'll ask for your statement to be entered with the submissions. We still intend to bring the question to the hearing."
5. **"The city can decide. I won't take a position."** `[flag: veldra_name_position = local]` `-> end`
   ↳ The mayor asks the clerk to send Lara the hearing notice anyway. Both groups continue their campaign.

## authority

The mayor puts the hearing notice on top.

> **Mayor:** "The council hears submissions and takes a vote. If the motion carries, the clerk files the decision with the state registry. We'd like your position. It won't replace that procedure."

→ positions

## witnesses

The petition councillor shows you the witnesses her group has invited.

> **Petition councillor:** "One of them has offered to bring the records about how the name was chosen."

> **Opposing councillor:** "If they're bringing those, I'd also like to hear from the people who maintain the city archives."

→ positions

## statement

> **Mayor:** "May I circulate your statement with the agenda?"

1. **"You may circulate it."** `[flag: veldra_statement_published = true]`
2. **"Keep this between us."**

## end

-> END
