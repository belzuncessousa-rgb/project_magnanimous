---
id: term-mandate-justice
title: "Renata Salgado — Instructions"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.first_budget_signed && (flag.mandate_open.justice || (flag.avros_envelope == 2 && !flag.envelope_asked) || (flag.avros_envelope == 3 && !flag.envelope_asked))"
background: president-office
portraits: [salgado]
chapter: 2
turn: 3
follows: term-first-allocation   # merged by meeting (revision, December 2026): the ministers whose totals were signed come in after the green case, one after another
---

⚙️ Salgado after the first signature. Two things in one sitting: the envelope of 1.2, then her instructions. Salgado has a conscience and a department; she does what she was asked and writes down the date. Earlier decision answered for: the custody of the envelope (`avros_envelope`). "Until the budget has passed" comes due now: the budget has passed and she has brought it. An envelope the President took is entered in her register, and she says so. The scene therefore plays for a government with no new room at Justice too, when an envelope is owed an answer (`when`). Who answers for the envelope here: Avros in the crisis (`p3-crisis-avros`), Salgado herself if her department reaches her own minister (`institution-salgado-own-file`, planned, 6.1), the committee at 7.3 (`term-case`: a sealed or taken envelope is an exhibit). Course: opening it now is a line held; keeping it sealed again is a rule bent, and the voice follows it.

## opening

`[if: flag.avros_envelope == 2 && !flag.envelope_asked && flag.budget_deferred && !flag.budget_vote_returned]` `→ pending-vote`

`[if: flag.avros_envelope == 2 && !flag.envelope_asked]` `→ envelope`

`[if: flag.avros_envelope == 3 && !flag.envelope_asked]` `→ taken`

`[if: !flag.mandate_open.justice]` `→ no-room`

> **Renata Salgado:** "You can tell me where you’d like the new staff to work. If we find grounds to bring a case, I’ll need to be free to pursue it."

⚙️ Start cost (Claude, skeleton; budget dossier R4). Must convey: each programme started costs a one-time 5.0 from the Treasury now (the engine adds it to every programme option, from TUNING.budget.programmeStartCost; keep this figure equal to it), and its running cost is already inside the department total. Tone: the minister stating the price before the choice.

> **Renata Salgado:** "Treasury puts the cost of opening each office at 5.0 billion. I can cover the salaries."

→ instructions

## pending-vote

Salgado has the Justice register under her arm. The envelope is still at her ministry.

> **Renata Salgado:** "You gave me a date for opening it. After the Senate vote. The clerk has just told me you left the existing authority in place, so I've kept your instruction on file. I'll bring it when they vote."

→ END

## envelope | The Envelope, Again

⚙️ Only when Lara said "keep it closed until the budget has passed" at 1.2. Must convey: the condition she set herself has been met, and the envelope is on the table. Salgado does not argue; she states the date. Opening it has the effect it would have had in January (the same flag value, the same weight in the Avros meter). Keeping it sealed writes `envelope_sealed_after_budget` and costs her trust.

Salgado puts the envelope on your desk before she sits down. It is still sealed. A date is written across the flap in her handwriting.

> **Renata Salgado:** "Do you remember what you asked me in January? I was to keep this sealed until the budget passed. That was the vote I was waiting for."

1. **"Keep it sealed for now."** `[flag: envelope_sealed_after_budget = true]` `[flag: envelope_asked = true]` `[salgado loyalty -1]` `[flag: voice += 1]` `[flag: path_corrupt += 1]` `→ opening`
   ↳ > **Renata Salgado:** "Then I will write today's date under the first one."
   ↳ `[if: flag.voice_tone == 'tentative']` *The ministers do not have their instructions yet. One more month changes nothing inside the envelope.*
   ↳ `[if: flag.voice_tone == 'fluent']` *I still need those votes. I can give her a date later.*
   ↳ `[if: flag.voice_tone == 'bored']` *Not yet.*
   ↳ `[if: flag.voice_tone == 'hold']` *You said after the budget. The budget has passed.*
   ↳ `[if: flag.voice_tone == 'harden']` *It opens when you say it opens.*
2. **"Open it now."** `[flag: avros_envelope = 1]` `[flag: envelope_asked = true]` `[salgado loyalty +1]` `[avros suspicion +10]` `[flag: path_hold += 1]` `→ opening`
   ↳ She opens it and reads the two pages inside, then turns them face down.
   ↳ > **Renata Salgado:** "There are three contracts here, all in Mognagna. I recognise two of the names. One’s in the OPP. The other is Pelan Avros. I’ll have to investigate both."

## taken | The Register

⚙️ Only when Lara took the envelope herself at 1.2 (`avros_envelope == 3`). No choice: Salgado tells her what the ministry's register says. Must convey that the envelope is now Lara's liability, in one exchange. Reader: `term-case` (7.3), which asks for "the envelope the President took".

> **Renata Salgado:** "One matter of record before the instructions. My register says that an unopened envelope left this ministry in the President's hands in January. If a committee asks me, that is what I will read out."

> "Understood, Renata."

`[flag: envelope_asked = true]`

→ opening

## no-room

⚙️ A government that signed no new room at Justice: the sitting ends after the envelope.

> `[if: flag.budget.justice != 'cut']` **Renata Salgado:** "The total you signed leaves my ministry where it was. The registry will take new referrals in the usual order."

> `[if: flag.budget.justice == 'cut']` **Renata Salgado:** "I've given the registry the reduced figure. People can still bring us complaints. They'll wait longer for somebody to read them."

→ END

## instructions

⚙️ One sitting with the minister. Each programme chosen uses one place the signed department total pays for (`mandate_left.justice`, set by the engine: a reduced or inherited total pays for none, except one at Intelligence; an increased total for one; an expanded total for all). The scene comes back here while a place is left. Tone: a minister taking instructions, practical. Who answers for these: for the courts, Salgado at the river map (`term-cartel-truce`, 3.3) or Governor Porper in the dry towns (`p2-dry-season`, 3.2), by target; for the department, Avros (`p3-crisis-avros`); for the compact, Dorival Sena at the kitchen (`p3-marco`, 3.1) and the port table of chapter 4.

1. **"Strengthen judicial capacity"** `[show if: !flag.initiative.judicial && !flag.mandate.judicial]` `[flag: mandate.judicial = true]` `[flag: mandate_left.justice -= 1]` `→ target`
   ↳ > **Renata Salgado:** "I’ll give the regional offices people who can examine the referrals."
2. **"Staff the anti-corruption department"** `[show if: !flag.initiative.anticorruption && !flag.mandate.anticorruption]` `[flag: mandate.anticorruption = true]` `[flag: mandate_left.justice -= 1]` `→ more`
   ↳ > **Renata Salgado:** "I’ll set out the department’s reporting terms."
3. **"Open compact negotiations"** `[show if: !flag.initiative.labor_compact && !flag.mandate.labor_compact]` `[flag: mandate.labor_compact = true]` `[flag: mandate_left.justice -= 1]` `→ more`
   ↳ > **Renata Salgado:** "I’ll ask the workers and employers whether they will come."
4. **"Keep the current instructions."** `[show if: !(flag.mandate.judicial || flag.mandate.anticorruption || flag.mandate.labor_compact)]` `→ END`
   ↳ > **Renata Salgado:** "I’ll leave the existing work on its schedule."
5. **"Leave the other instructions as they are."** `[show if: flag.mandate.judicial || flag.mandate.anticorruption || flag.mandate.labor_compact]` `→ END`
   ↳ > **Renata Salgado:** "I’ll begin with the instruction I have."

## target | One Front

⚙️ The courts can open one front, not two (said at 1.2: "we can't afford both"). Writes `judicial_target` = 1 the cartels / 2 the landowners; the programme's effects follow it (content/ministries.json: lasting capacity taken from the cartels, or living conditions in Mognagna and the landless movement's opinion). Compass: the cartels +1 FORCE, the landowners +1 WELF. Tone: she asks which, and names what the other front will go on doing.

> **Renata Salgado:** "Which front? I can put the prosecutors and police on the cartels, in Ibira and the city peripheries. Or on land fraud by the big estates in Tapira and Mognagna. Whichever I leave will go on as it is."

1. **"The cartels."** `[flag: judicial_target = 1]` `[+1 FORCE]` `→ more`
   ↳ > **Renata Salgado:** "Then the first cases open on the river. The estates will be glad to hear it."
2. **"The estates and their titles."** `[flag: judicial_target = 2]` `[+1 WELF]` `→ more`
   ↳ > **Renata Salgado:** "Then the first cases open in the registries of Mognagna. The river will go on as it is."

## more

`[if: flag.mandate_left.justice > 0]` `→ again`

→ END

## again

⚙️ Shown only when the signed total pays for another programme in the same sitting. Must convey: there is room for one more instruction now, no need to come back. Tone: brief, matter-of-fact.

> **Renata Salgado:** "The total you signed leaves room for another instruction."

→ instructions
