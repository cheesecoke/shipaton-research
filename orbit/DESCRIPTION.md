# Orbit — Description

**Date:** 2026-08-06 · **Owner:** Chase · **Status:** framework input, not yet run through any gate

> Raw material for [`app-kickoff-framework`](https://github.com/j1mtones/app-kickoff-framework) Gate 1. Distilled from the four archived working docs in [`../_archive-2026-08-06/orbit/`](../_archive-2026-08-06/orbit/) — which remain the deep reference. Verified facts: [`RESEARCH-NOTES.md`](./RESEARCH-NOTES.md). ⚠️ Chase's original Orbit notes are lost; everything descends from his 2026-08-04 reconstruction.

## The idea

**A private memory aid for the people in your life.** You meet someone and add them to Orbit. If a friend introduced you, their **planet** connects to that friend's — building a private map of who orbits whom. Each planet *is* that person: their stories, facts, partner, dog, where they're from. Check-in timers show when you last actually reached out.

Chase's problem, verbatim: *"My mind doesn't mean to forget to check in but I get hyper fixated. I lose track of everyone's stories they told me."*

**Explicitly not social media.** No feed, no profiles, no discovery. Private and safe by construction.

## Core mechanics

1. **The orbit view is the UI.** People as planets around you; **orbit radius = check-in urgency** — recently-contacted sit close, drifting people drift visibly outward. Deterministic layout (radius from days-since-contact, angle from stable hash), *not* force-directed physics. Two node types: people and **contexts** (work, partner) as hub nodes, with filter-by-context making planets appear/disappear. Spheres and depth, artistic — not cards.
2. **The mnemonic engine (hero feature).** After an encounter — never during — Orbit asks what you remember and generates a **visual mnemonic** in the name-face tradition (Sarah Smith, redhead → nurse hammering an anvil in the *Sahara*). Static AI image + subtle client-side motion. Generation rules from the spike are non-negotiable: decode from sound never ethnicity, phonetic collision detection at add time, require a physical anchor, inject absurdity for concrete-noun names, ≤3 elements, capture pronunciation not spelling.
3. **Capture loop = "something you just learned,"** not "someone new" — Sarah's dog is sick, Dave's kid started school. Fires near-daily instead of monthly; voice-first (~30s, hedged memory like *"nurse or something"* preserved, not flattened).
4. **Briefing is the primary payoff.** Before seeing someone (calendar-matched or manual), a glance at their planet: where you left off, what they told you, what to ask about. Pull trigger, no guilt. Drift *observations* ("Sarah is drifting") are secondary — never accusations, **no streaks ever**.
5. **Local-first + thin stateless proxy.** Person data on-device; server only ever sees the visual description for image generation, never names. Privacy claim stays literally true.

## Who it's for

Not the networker (Dex's lane, $12–30/mo incumbents). **The person whose attention betrays friendships they care about** — hyper-fixates, loses the thread, feels bad about it. ADHD-adjacent, not marketed clinically. Chase is the customer.

## Position

The unoccupied position is **memory-technique-first**: personal CRMs (Dex, Clay, Monica, UpHabit, Covve) do scheduling with no memory technique; memory apps (Mnemonic, NameMemory — both Android-only) do technique with no relationship graph. "Anki for humans" without the flashcards — Chase explicitly rejected quizzing (*"that's too much"*); recall style is a user preference, default off.

## Revenue posture

Working recommendation from the archived monetization pass: **$39/yr annual, 7-day trial, no free tier** — undercuts every incumbent 3–10×. Mnemonic COGS ~1¢/image (~1–5% of revenue). Under the locked target (**Design Award + #BuildInPublic**) revenue isn't scored; the pricing experiment is #BuildInPublic content. Honest read on record: **Orbit is a Design Award app, not a Grand Prize app** (~770 subs needed to match 2025's winner; not happening with no audience).

## Known gates and holes (for the grills)

- 🔴 **Stage-2 mnemonic spike unrun** — do the images render legibly? ~$0.10, runnable script at [`spike-mnemonic/`](./spike-mnemonic/) (Stage 1 passed 5/2/3 with systematic-but-fixable failures). Nothing should build before this
- 🔴 **Stack undecided** — does Tim write Swift? (Both stacks need the image proxy; Expo is the proven path via Duo Decide)
- **Distribution is the weakest section** — "how do the first 10 users happen" has no answer; the one organic hook (sending someone *their own* mnemonic — "this is how I remember you") is untested
- Retention: personal CRMs are a graveyard; the two-loop design (capture pays immediately via mnemonic; briefing pays before every meeting) is reasoned, unproven
- Cold start: judge opens an empty universe → needs seeded demo mode
- Greenfield acquisition, not switching — nobody leaves Dex for this; the user never had a CRM
- Hyper-fixation failure mode: ignored during exactly the stretches it's needed; gentle re-entry design unresolved
