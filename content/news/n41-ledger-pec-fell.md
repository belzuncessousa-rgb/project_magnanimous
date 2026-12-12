---
id: n41-ledger-pec-fell
after_scene: term-pec-vote
paper: ledger
chapter: 4
turn: 1
when: "!(flag.vote.term_lessa == 'passed' || (flag.vote.term_pec == 'passed' && (flag.pec_representation == 'population' || flag.pec_representation == 'output'))) && !(flag.vote.term_lessa == 'failed' || (flag.vote.term_pec == 'failed' && (flag.pec_representation == 'population' || flag.pec_representation == 'output'))) && !(flag.vote.term_pec == 'passed' && flag.pec_authority == 'state' && !flag.vote.term_lessa && flag.pec_representation != 'population' && flag.pec_representation != 'output') && !(flag.pec_deferred) && !(flag.pec_withdrawn) && !(flag.vote.term_pec == 'passed')"
priority: 1
# ⚙️ 4.1: the package failed with the seats unchanged (the default route). Feeds the impasse meter; Lessa returns at 5.2.
---

# The Constitutional Package Falls

The government's constitutional package fell short in the Senate. Nothing changes: the seats, the powers and the money stay where they were. Vice President Mertens said the benches had each found one clause they could not sign. Senator Lessa will bring her motion back.
