---
id: institution-mertens-petition
title: "An Answer from the Senate"
kind: briefing
location: capital
required: false
scheduled: false
when: "done.p3-year-end && flag.mertens_petition_route"
background: president-office
portraits: [mertens]
chapter: 5
turn: 1
---

## opening

Mertens puts the district petition on your desk with the ministries' reply clipped behind it. The letter about the school repair is still with the original.

> `[if: flag.mertens_petition_route == 'hearing']` **Caio Mertens:** "The committee heard the districts and the ministries. Education told them which office can take the school repair request. The chair wants the ministries' reply in the public register so the other districts can look up their cases."

> `[if: flag.mertens_petition_route == 'working_meeting']` **Caio Mertens:** "The delegations sat down with the ministries. Education gave them a person to send the school repair request to. There are contacts for the other requests on the next page. The districts would like their copies before they pass those names on to residents."

Mertens points to the address beside the school’s name. Nobody has approved the estimate for the repairs yet.

1. **"Send the ministries' reply to the public register."** `[show if: flag.mertens_petition_route == 'hearing']` `[flag: mertens_petition_result = public_register]`
   ↳ The committee clerk publishes the reply with the petition's reference and sends the page to every district that signed.
2. **"Put the named contacts in a letter to each district."** `[show if: flag.mertens_petition_route == 'working_meeting']` `[flag: mertens_petition_result = district_contacts]`
   ↳ The district clerk reads the first number back over the phone. "Good. I've still got the people who brought this in sitting outside." The ministries send a signed copy of the list to each delegation.
3. **"Keep the reply on file with the petition."** `[flag: mertens_petition_result = filed]`
   ↳ Mertens puts the original and the reply in the same folder for the Senate clerk.
