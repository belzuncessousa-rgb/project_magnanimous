---
id: term-final-address
title: "The Last Address"
kind: briefing
location: capital
required: false
scheduled: true
order: 8
when: "flag.retired || flag.withdrawn || (done.term-campaign && !flag.campaign_stopped)"
background: president-office
portraits: []
chapter: 8
turn: 2
---

## opening

`[if: flag.candidate && !flag.withdrawn]` The hall staff leave one glass of water on the lectern. A campaign volunteer comes back for a copy of the schedule she left there. Through the curtain you can hear her asking whether the doors at the back are open.

`[if: flag.retired || flag.withdrawn]` An aide sets a second copy of the remarks by the microphone and tells you when the broadcast will begin.

1. **"I'll speak about the government's record."** `[flag: final_address = full]` `→ topics`
   ↳ > **Lara Vento:** "Thank you for joining me. Before this term ends, I want to tell you where the work stands and which decisions are still ahead of us."
2. **"Keep it brief."** `[flag: final_address = brief]` `→ close`
   ↳ > **Lara Vento:** "Thank you for listening. There are still decisions due before the end of this term. I want to leave time for the people responsible for those decisions to do their work."

## topics

1. **"Tell them what has opened."** `[show if: flag.project1_operating || flag.project2_operating]` `[once]` `[flag: address_projects = true]` `→ topics`
   ↳ > **Lara Vento:** "The local offices will publish the areas the works reach today. The remaining work needs its own dates and its own funding."
2. **"Talk about the constitutional package."** `[show if: done.term-pec-vote]` `[once]` `[flag: address_constitution = true]` `→ topics`
   ↳ > `[if: flag.pec_passed]` **Lara Vento:** "The Senate adopted a package. The published text is the one the offices must apply. I want every order issued under it to say which power it uses."
   ↳ > `[if: flag.pec_passed && flag.constitution.representation == 'output']` **Lara Vento:** "The Senate now sits by what each state produces. The states that lost seats have not lost their claim on this government."
   ↳ > `[if: flag.pec_electoral_effective]` **Lara Vento:** "The next president is chosen by the states, one vote each. I asked the Senate for that rule, and I will be counted by it."
   ↳ > `[if: !flag.pec_passed && flag.constitution.representation == 'output' && (flag.vote.term_lessa == 'passed' || flag.vote.term_lessa_return == 'passed')]` **Lara Vento:** "Lessa's amendment changed how Senate seats are distributed. The government package did not take effect. The presidential count keeps its existing rule."
   ↳ > `[if: !flag.pec_passed && flag.constitution.representation != 'output' && (flag.vote.term_lessa == 'passed' || flag.vote.term_lessa_return == 'passed')]` **Lara Vento:** "Lessa's amendment carried. The clerk still has to register the new Senate seat schedule."
   ↳ > `[if: !flag.pec_passed && flag.vote.term_lessa != 'passed' && flag.vote.term_lessa_return != 'passed' && (flag.vote.term_pec == 'failed' || flag.vote.term_lessa == 'failed' || flag.vote.term_lessa_return == 'failed')]` **Lara Vento:** "The proposal that went to the Senate fell short. The current rules stay in force."
   ↳ > `[if: !flag.pec_passed && !flag.vote.term_pec && !flag.vote.term_lessa && !flag.vote.term_lessa_return]` **Lara Vento:** "We left the rules in force. The clerk can make the proposals available to anyone who wants to see what was considered."
3. **"Review public services."** `[once]` `[flag: address_services = true]` `→ topics`
   ↳ > `[if: flag.initiative.public_health]` **Lara Vento:** "Some clinics have been able to add hours. The district offices will publish those hours where patients can check them."
   ↳ > `[if: !flag.initiative.public_health]` **Lara Vento:** "The people who wrote about clinic hours have a right to a reply from the office that sets them. The district offices have those requests."
4. **"Close the address."** `→ close`

## close

The light by the microphone goes dark. The aide waits for you to step away before collecting the second copy.

→ END
