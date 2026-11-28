---
id: party-veldra-record
title: "The City's Decision"
kind: briefing
location: ibicui
required: false
when: "done.party-veldra-envelopes"
background: president-office
portraits: []
chapter: 5
turn: 1
---

## opening

`[if: flag.veldra_name_effective]` A clerk shows Lara the date from which the new name is used on municipal correspondence. The postal counter keeps a notice about the validity of existing addresses and documents.

`[if: !flag.veldra_name_effective && !flag.veldra_name_failed] [flag: veldra_name_held = true]` The clerk returns the proposed stationery to the office that ordered it. The hearing record remains public.

`[if: flag.veldra_name_failed]` The clerk returns the proposed stationery to the office that ordered it. The hearing record remains public.

> `[if: flag.veldra_name_held && !flag.veldra_name_failed && !flag.veldra_name_effective]` **Clerk:** "The council has asked the registry for guidance on existing documents. The name stays in use while they wait for an answer."

-> END
