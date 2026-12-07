---
id: n72-canopy-boat-year
paper: canopy
chapter: 7
turn: 2
when: "flag.ibira_river_service == 'funded' && !(crisis.faith_unrest.meter >= 4.5 && !flag.crisis_faith_unrest) && flag.crisis.last_ordinary_turn != turnIndex - 1"
priority: 3
# ⚙️ ibira_river_service = funded, a year on.
---

# Clinic Boat Adds Trips on the Upper Ibira

Porto Jari's clinic register now shows appointments on weeks when the boat used to stay tied up. The health agent keeps a second list for low water. Those patients get the first places on the next trip.
