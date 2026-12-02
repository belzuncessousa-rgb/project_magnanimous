---
id: party-veldra-record
title: "The City's Decision"
kind: briefing
location: ibicui
required: false
when: "(chapter > 5 || (chapter == 5 && turn >= 2)) && (flag.veldra_name_effective || flag.veldra_name_failed || flag.veldra_name_held)"
background: president-office
portraits: []
---

## opening

`[if: flag.veldra_name_effective]` The clerk shows you the state registry's entry for Estuário. The municipal letters use the new name. The postal notice confirms that old addresses and documents remain valid.

`[if: flag.veldra_name_failed]` The clerk opens the minutes at the rejected motion. She returns the proposed stationery to the office that ordered it.

> `[if: flag.veldra_name_held && !flag.veldra_name_failed && !flag.veldra_name_effective]` **Clerk:** "The council has asked the registry for guidance on existing documents. The name stays in use while they wait for an answer."

1. **"Send both valid address forms to the federal offices."** `[show if: flag.veldra_name_effective]` `[flag: veldra_address_notice = true]`
   ↳ The clerk sends the registry date and postal instructions. No one needs to replace a document to receive a reply.
2. **"Keep the council record with the standing address instructions."** `[show if: !flag.veldra_name_effective]` `[flag: veldra_address_notice = true]`
   ↳ The clerk files the result and sends a copy to the federal offices that asked when the address would change.
