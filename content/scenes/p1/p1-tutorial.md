---
id: p1-tutorial
title: Before the Address
kind: fixed
location: capital
token: personal
order: 0
portraits: [amanda]
background: palace-doors
chapter: 1
turn: 1
scheduled: true
---

## opening

> **Amanda Troes:** "Listen, Lara. They're chanting your name. When we shared that flat at law school, who'd have thought I'd get to write ‘Lara Vento, President of Kunasai’ on your letters?"

Amanda slips your speech into your hand. Your oldest friend agreed to be your secretary the morning after you won the election. This is the first time today she's had you to herself.

> **Amanda Troes:** "We've got a minute before they open those doors. Want to see how I've laid out your day?"

1. **"Show me, Amanda."** `→ guide`
2. **"I think I'm ready."** `→ ready`

## guide

> **Amanda Troes:** "I put a marker on the map wherever you're expected. Select one to see what's waiting there. You can read the invitation before you agree to go." `[highlight: markers]`

> **Amanda Troes:** "Your ledger shows how much time, money and political influence you have. Some decisions draw on those. I'll flag the cost when you have a choice to make." `[highlight: hud]`

→ ready

## ready

> **Amanda Troes:** "That's your cue. When you're ready, select Inauguration Address on the map. I'll keep your place here."

1. **Put the speech in your pocket.** `[flag: tutorial_done = true]` `[flag: seen_tutorial = true]`

→ END
