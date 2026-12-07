---
id: n51-dispatch-creditors
paper: dispatch
chapter: 5
turn: 1
when: "!(flag.debt_second == 'zharan') && !(flag.debt_second == 'federation') && !(flag.debt_second == 'repudiate' || flag.debt_second == 'suspend') && !(flag.pryce_position == 'unanswered') && flag.federation_preferences_cut_turn != turnIndex"
priority: 2
foreign: true
# ⚙️ Default foreign item of 5.1: the three lenders and the Treasury sitting.
---

# Creditors Watch Kunasai's Treasury Sitting

The Fund's loan to Kunasai came up for renewal this month. Foreign lenders are watching how much of the next budget goes to debt service. Diplomats say the choice tells more about Kunasai's direction than any speech of the last two years.
