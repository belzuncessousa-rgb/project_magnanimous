---
id: term-district-appeal
title: "The Right of Appeal"
kind: briefing
location: capital
required: true
chief_of_staff: true
chapter: 6
turn: 3
when: "flag.service_renewal == 'appeals' && !flag.service_closed"
background: president-office
portraits: [kesht, salgado, keln, mertens]
---

## opening

The Justice Ministry has sent its first ruling. There are two copies on the desk. One bears the stamp of the district office, the other the signature of Senator Irene Valadares.

> **Renata Salgado:** "We promised the applicants a hearing. They had it on Tuesday."

> **Lara Vento:** "What's the senator's name doing there?"

> **Renata Salgado:** "Representing the applicants. She was rather good."

`[if: flag.quay_voice == 'commission']` `→ crews`

> **Renata Salgado:** "Three association secretaries asked for the right to see the reports the political office keeps on them. The panel ruled in their favour. That applies to every association in the country."

> **Darian Kesht:** "They'll see the names of the district officers who wrote the reports. One of those men is standing for secretary of the very same association."

1. **"Give them their files. The office closes at the end of the week."** `[flag: appeal_result = files]` `[flag: service_closed = true]` `[flag: path_hold += 1]` `→ release`
2. **"Withhold the files. I'll defend that decision in the Senate."** `→ overrule`

## crews

> **Renata Salgado:** "The three elected delegates get their seats back. The interim committee had no authority to sign the Saturday contract."

> `[if: flag.quay_rate]` **Lara Vento:** "What about the money we've paid them?"

> `[if: flag.quay_rate]` **Renata Salgado:** "They earned it. They've offered to keep the Saturday shift at the same rate. They want their signatures on the agreement."

> `[if: !flag.quay_rate]` **Renata Salgado:** "We can ask them to take the existing offer to the crews. Or we can guarantee the supplement. Four hundred million a turn."

> `[if: flag.political_service == 'vanguard']` **Ziara Keln:** "The district office is telling me they won't give up the chairs. I told them they could try winning one at the next election."

1. **"Restore the delegates. Honour the guarantee and hold a ballot."** `[show if: flag.quay_rate]` `→ restored`
2. **"Restore the delegates. Pay the weekend supplement and hold a ballot."** `[show if: !flag.quay_rate]` `[flag: quay_rate = true]` `→ restored`
3. **"Give them their seats back. They can vote on the present offer."** `[show if: !flag.quay_rate]` `→ vote`
4. **"Keep the interim committee. I overrule the panel."** `→ overrule`

## vote

`[if: flag.labor_compact || flag.port_settlement == 'compact' || flag.port_settlement == 'indexed' || flag.port_settlement == 'strike_deal' || flag.port_settlement == 'sectoral']` `→ restored`

`[flag: quay_voice = ballot]` `[flag: appeal_result = lost]` The crews vote to end Saturday working. The line withdraws its sailing. The delegates ask to come back on Monday with a different rate.

→ END

## restored

`[flag: quay_voice = ballot]` `[flag: quay_ratified = true]` `[flag: appeal_result = carried]` The delegates win the vote. The shipping line keeps the sailing. A copy of the signed agreement goes to each gate.

> **Renata Salgado:** "Marco wants to know whether the next time we could do this part first."

→ END

## release

> **Darian Kesht:** "I'll ask the ministry to give them a room and a copy of the ruling. They'll have questions."

→ END

## overrule

`[flag: appeal_result = defied]` `[flag: path_harden += 1]` Valadares tables your refusal in the Senate, together with the paragraph in which you gave Justice the last word.

> **Caio Mertens:** "The budget committee wants to see the whole account now. The senator has enough signatures to get it."

→ END
