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

> `[if: flag.mertens_petition_route == 'hearing']` **Caio Mertens:** "The committee chair heard the districts and the ministries. The minutes list which office takes each kind of request. The chair asked whether you'd send the ministries' reply to the public register."

> `[if: flag.mertens_petition_route == 'working_meeting']` **Caio Mertens:** "The delegations and the ministries agreed who answers each kind of request. The districts want that list before they call the people they're still sending from office to office."

1. **"Send the ministries' reply to the public register."** `[show if: flag.mertens_petition_route == 'hearing']` `[flag: mertens_petition_result = public_register]`
   ↳ The committee clerk publishes the responsible offices and sends the page to every district that signed.
2. **"Put the named contacts in the districts' hands."** `[show if: flag.mertens_petition_route == 'working_meeting']` `[flag: mertens_petition_result = district_contacts]`
   ↳ The ministries send each delegation the agreed contacts. The clerks can refer current requests straight to those offices.
3. **"Keep the reply on file with the petition."** `[flag: mertens_petition_result = filed]`
   ↳ Mertens puts the original and the reply in the same folder for the Senate clerk.
