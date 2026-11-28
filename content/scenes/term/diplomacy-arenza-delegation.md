---
id: diplomacy-arenza-delegation
title: "A Different Delegation"
kind: briefing
location: capital
required: false
background: president-office
portraits: [aroun]
chapter: 7
turn: 2
when: "flag.arenza_government && (flag.arenza_terms == 'signed' || (done.p2-arguedas && flag.np_seed >= 1))"
---

## opening

Aroun brings the certified return and the embassy's notice of who can speak for the new government.

> `[if: flag.arenza_government == 'arguedas']` **Celeste Aroun:** "Arguedas was returned to office. His delegation can discuss a separate pilot for publishing customs waiting times."

> `[if: flag.arenza_government == 'leiva']` **Celeste Aroun:** "Inés Leiva has taken office. Her instructions cover existing obligations. She has left the waiting-time pilot off the agenda."

> `[if: flag.arenza_terms == 'signed']` **Celeste Aroun:** "The embassy confirmed the signed commission dates under either brief."

> `[if: flag.arenza_terms != 'signed']` **Celeste Aroun:** "The previous commission draft stayed unsigned. We can ask the embassy who should receive any papers we send."

1. **"Send official greetings and keep the commission papers separate."** `[flag: arenza_delegation_reply = greet]`
   ? Aroun sends the greeting through the embassy. She puts the papers in a separate envelope.
2. **"Ask for a proposal on customs waiting times."** `[show if: flag.arenza_government == 'arguedas' && flag.arenza_terms == 'signed']` `[flag: arenza_delegation_reply = customs_request]`
   ? Aroun sends the request for terms to the authorized delegation.
3. **"Keep the current instructions and wait for their next invitation."** `[flag: arenza_delegation_reply = current]`
   ? Aroun files the result and routes any obligations already due to the commission's offices.
