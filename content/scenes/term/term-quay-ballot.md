---
id: term-quay-ballot
title: "Saturday Rates"
kind: briefing
location: capital
required: true
chief_of_staff: true
chapter: 5
turn: 3
when: "(flag.political_service || flag.service_declined) && !flag.service_closed"
background: president-office
portraits: [kesht, salgado, keln]
---

## opening

The Saturday column on the Katanaí rota has been left blank. Salgado has written two rates in the margin.

> **Renata Salgado:** "An extra sailing every Saturday, six months guaranteed. The crews want the weekend rate on the left. The operators have offered the one on the right."

> `[if: flag.control.port_authority == 'private']` **Renata Salgado:** "The new owners say you sold them the authority with the old agreement attached. I've checked. You did."

> `[if: flag.control.port_authority != 'private']` **Renata Salgado:** "Our port authority wants to put the overtime on the Treasury account. Four hundred million a turn."

> `[if: flag.political_service == 'vanguard']` **Ziara Keln:** "The woman we put in the district office has a committee ready to accept the rota today. She's asked for the right to speak for all three gates."

> `[if: flag.political_service == 'presidency']` **Darian Kesht:** "The district office has an interim committee willing to sign today. The elected delegates have appealed to you. That's the top sheet."

> `[if: flag.service_declined]` **Renata Salgado:** "It's up to the elected delegates to put an offer to a vote. They can do it at shift change."

> `[if: flag.political_service]` **Renata Salgado:** "Look at the dates. Those delegates have eighteen months left."

→ terms

## terms

1. **"What happens if we put it to the crews?"** `→ count`
2. **"Guarantee the higher rate out of the Treasury. Let the crews vote."** `[flag: quay_voice = ballot]` `[flag: quay_rate = true]` `[+1 WELF]` `→ carried`
3. **"Put the operators' offer to a vote. We'll accept the result."** `[flag: quay_voice = ballot]` `→ ballot`
4. **"Can I accept the interim committee and still pay the higher rate?"** `[show if: flag.political_service]` `→ committee`
5. **"Keep the present timetable. The delegates finish their term."** `[flag: quay_voice = unchanged]` `→ END`
   ↳ > **Renata Salgado:** "I'll give the shipping line an answer before the other ports close."

## count

> `[if: flag.port_settlement == 'compact' || flag.port_settlement == 'indexed' || flag.port_settlement == 'strike_deal' || flag.port_settlement == 'sectoral' || flag.labor_compact]` **Renata Salgado:** "You've already got an agreement they trust. The operators could probably get a majority at their figure."

> `[if: !(flag.port_settlement == 'compact' || flag.port_settlement == 'indexed' || flag.port_settlement == 'strike_deal' || flag.port_settlement == 'sectoral' || flag.labor_compact)]` **Renata Salgado:** "Two gates voted against that figure last month. With the difference guaranteed, I think all three would agree."

→ terms

## ballot

`[if: flag.port_settlement == 'compact' || flag.port_settlement == 'indexed' || flag.port_settlement == 'strike_deal' || flag.port_settlement == 'sectoral' || flag.labor_compact]` `→ carried`

The Monday report gives the vote by gate. One for, two against. The operators have cancelled overtime while they reopen talks.

→ END

## carried

`[flag: quay_ratified = true]` The delegates bring back a signed agreement before lunch. The first extra sailing goes on the board for Saturday at six.

→ END

## committee

> **Renata Salgado:** "You can pay either rate. The people you send home will ask why they bothered electing representatives."

> **Darian Kesht:** "If you uphold the appointment, the committee signs for as long as your office recognises it. If the office closes, the old delegates come back."

1. **"I'll hear the other terms again."** `→ terms`
2. **"Bar the elected delegates. The committee signs at the operators' rate."** `[flag: quay_voice = commission]` `→ signed`
3. **"Bar the elected delegates. The Treasury will pay the difference."** `[flag: quay_voice = commission]` `[flag: quay_rate = true]` `[+1 WELF]` `→ signed`

## signed

`[flag: path_harden += 1]` `[+1 FORCE]` The port posts the new timetable. On the copy that comes back from gate four, somebody has circled the space for the delegates' signatures.

> `[if: flag.political_service == 'vanguard']` **Ziara Keln:** "The Saturday ship is booked out. Marco wants the address of our next conference."

> `[if: flag.political_service == 'presidency']` **Renata Salgado:** "Marco has asked for a copy of your ruling. I'll send it with the pay tables."

→ END
