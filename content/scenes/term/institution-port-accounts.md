---
id: institution-port-accounts
title: Two Boats on Standby
kind: briefing
location: capital
background: president-office
portraits: [fontes, mertens]
required: false
scheduled: true
chapter: 4
turn: 1
when: "flag.port_service_terms"
---

## opening

Fontes spreads two bills side by side. Both crews billed the port for standby on the east quay on the same six nights. Only one was needed. Both skippers had valid orders.

`[if: flag.nominee.opp_port == 'accepted' && !flag.port_director_moved]` Álvaro Neri signed the covering letter himself. In the margin he has written, "I worked for Odel. If you need my evidence, call me in the morning. I'm on the tide after lunch."

`[if: flag.nominee.opp_port == 'other_name' && !flag.port_director_moved]` The covering letter came through the board secretary. The second candidate Odel put forward had asked the secretary to minute any complaint touching a party member.

`[if: flag.port_director_moved]` The acting director has initialled both bills. The director you moved left the dispatch books in the board's custody when he handed over the office.

`[if: flag.port_appointed == 'opp' && !flag.nominee.opp_port && !flag.port_director_moved]` The board has enclosed the two dispatch orders with the director's request for a ruling.

`[if: flag.port_appointed == 'merit']` The director you appointed from the shortlist has enclosed the original complaint. A pilot asked why two boats acknowledged the same call.

`[if: flag.port_appointed == 'acting']` The acting director has sent both orders, each bearing the same port stamp. Neither desk had to check the other desk's book.

`[if: !flag.port_appointed]` The harbourmaster sent the bills to Treasury with the page from the duty roster. No one on the quay had authority to change an order from the board.

> `[if: flag.port_service_terms == 'preference']` **Alexander Fontes:** "East Quay had first call under your instruction. Dispatch kept the other boat on standby in case East Quay declined. That's how we paid twice."

> `[if: flag.port_service_terms == 'open']` **Alexander Fontes:** "We have the watch books you ordered. Both crews turned up, both billed the agreed rate. The spare boat spent six nights tied to the quay. We can settle this at the board today."

> `[if: flag.port_service_terms == 'rota']` **Alexander Fontes:** "Dispatch booked one tug on the rota. The pilots booked the other on the same nights. Treasury has the two bills. Somebody will have to go down there and match the books."

> `[if: flag.port_service_terms == 'preference']` **Alexander Fontes:** "To replace those instructions we'll need the dispatch books from both desks. Give me a sitting with the board or leave the money on the next warrant."

> **Caio Mertens:** "One firm is Odel's brother's. The other lent our party a hall in the election. If you send only East Quay up to committee, our people will happily give you the afternoon. Sooner or later one of the pilots will ask what happened to his own order."

1. **"Pay both crews. Leave dispatch to the board."** `[flag: port_accounts = paid]` `→ END`
   ↳ Fontes releases the two bills. The clerks still have separate books for the next tide.
2. **"Put both orders on the public docket. Use the watch books."** `[show if: flag.port_service_terms == 'open']` `[flag: port_accounts = joint]` `→ report`
3. **"Give the board a sitting. Bring in both desks and publish both orders."** `[show if: flag.port_service_terms != 'open']` `[cost: 1 PT]` `[flag: port_accounts = joint]` `→ report`
4. **"Send East Quay to committee. Leave our supplier off the return."** `[flag: port_accounts = selective]` `[flag: corruption += 1]` `[pm opinion +1]` `[opp opinion -1]` `→ END`
   ↳ Mertens takes one bill to the committee clerk. Fontes puts the number of the missing attachment on the Treasury copy.
5. **"Let Odel settle the rota. Ask him to bring his bench to our next vote."** `[flag: port_accounts = bargain]` `[flag: corruption += 1]` `[opp opinion +2]` `→ END`
   ↳ Mertens dials Odel from his own desk. The board receives authority to pay both claims and a new rota drawn up in the party office.

## report

The pilots bring one dispatch book to the quay and put both desk numbers on its cover. The board posts the orders and pays the crews for the nights already worked. Next month's warrant has one standby fee per night. With the money left in its towage account, the board books a relief tug for the Sunday tide. Until now the first pilot out on Sundays had to call around for one.

1. **Sign the warrant** `→ END`
