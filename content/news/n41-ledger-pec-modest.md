---
id: n41-ledger-pec-modest
after_scene: term-pec-vote
paper: ledger
chapter: 4
turn: 1
when: "flag.vote.term_pec == 'passed' && !(flag.vote.term_lessa == 'passed' || (flag.vote.term_pec == 'passed' && (flag.pec_representation == 'population' || flag.pec_representation == 'output'))) && !(flag.vote.term_lessa == 'failed' || (flag.vote.term_pec == 'failed' && (flag.pec_representation == 'population' || flag.pec_representation == 'output'))) && !(flag.vote.term_pec == 'passed' && flag.pec_authority == 'state' && !flag.vote.term_lessa && flag.pec_representation != 'population' && flag.pec_representation != 'output') && !(flag.pec_deferred) && !(flag.pec_withdrawn)"
priority: 1
# ⚙️ 4.1: a package passed with the seat schedule untouched and without state authority. Mertens counted it; Lessa is not satisfied.
---

# Senate Approves a Package That Leaves the Seats Alone

The Senate approved the government's constitutional package. The distribution of seats is unchanged. Vice President Mertens thanked the benches one by one. Senator Lessa voted and left before the applause.
