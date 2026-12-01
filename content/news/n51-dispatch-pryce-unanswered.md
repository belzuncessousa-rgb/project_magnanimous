---
id: n51-dispatch-pryce-unanswered
paper: dispatch
chapter: 5
turn: 1
when: "flag.pryce_position == 'unanswered' && !(flag.debt_second == 'zharan') && !(flag.debt_second == 'federation') && !(flag.debt_second == 'repudiate' || flag.debt_second == 'suspend') && flag.federation_preferences_cut_turn != turnIndex"
priority: 2
foreign: true
# ⚙️ Skip carrier for power-pryce-return (the engine writes pryce_position = unanswered at 5.1; the cut itself prints its own item when the tone was hostile).
---

# Ambassador Pryce Was Not Received

MOREYA — The Arennian Congress closed its yearly review without hearing from Kunasai. Ambassador Lionel Pryce asked twice for a meeting with President Vento last year and was given none. A committee member said the silence had been noted as an answer.
