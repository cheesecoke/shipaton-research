# Monetization

**Date:** 2026-08-06

## Format

| Format | Description | Why This Fits |
| --- | --- | --- |
| Freemium hybrid — free core + supporter subscription, split on the **cost line** (revised 2026-08-06, Chase's challenges ×2) | Free forever = **everything that costs us ~$0**: on-device tally/nudges/dashboard, both trainers (live generation on Apple Intelligence hardware; authored in-character message pool on older iPhones), **and backup/sync via CloudKit private database** — user's own iCloud, their quota (~1MB), zero developer bill, no accounts, survives app deletion and lost phones. Supporter $9.99/yr = **everything that costs us real money**: live cloud voice on older devices, community-board access — plus milestone app icons and future trainer voices | Principle: free users cost ~$0 *by architecture* (storage is a red herring — 10 yrs ≈ 1MB; real costs were cloud LLM fallback ~$0.75–1.50/yr and any owned servers). Backup is free on principle AND on promise: "the number can never go down" cannot sit behind a paywall. Supporter pitch = "you pay for exactly what costs us money." RevenueCat eligibility satisfied |
| Ads | Excluded | Destroys a ten-second interaction; incompatible with trainer-relationship tone |
| Commitment/stake mechanics | Excluded permanently | The Forfeit-collision framing; punishment premise rejected |

## Frequency / Consumable Cadence

Annual sub, no consumables. Product cadence is daily (2–4 nudges, 1–2 rep-moments per [`core-value-loop.md`](./core-value-loop.md)); payment cadence is yearly — one honest ask of someone the app has already served daily for free.

## Dependencies

None at launch: RevenueCat SDK + App Store payments, no sales team, no ad network. Community-board prize sponsorships (later) = the one partnership-dependent stream, deferred with the feature.

## Pricing as a Product

$9.99/yr. Reads as a tip, not a purchase — coherent with a product whose thesis is *the bar is deliberately low*; a high price would argue against the app's own premise. Cheap is on-brand, not a concession. ⚠️ Anchored to no One Rep willingness-to-pay data (none exists); category anchor: Forfeit ~$96/yr, counters mostly free.

## Platform Economics

Annual sub under $1M → Apple small-business ~15% tier → ~$8.49 net/supporter/yr. Factored in: economics are irrelevant at this scale by design. ⚠️ Tier terms unverified against current Apple program.

## Subscription Deep Dive

### Value Creation

| The Four Rs | How the Product Satisfies It |
| --- | --- |
| Robust | Deferral pain is real and daily (founder-stated). ⚠️ 40% test unrun — would free users be *very disappointed* without it? Honest answer unknown until legitimacy test happens |
| Rapid | First nudge → first rep → trainer reacts: aha moment inside minute one, no setup, no program to configure |
| Repeatable | Messages generated fresh in character; nudges get better-aimed as compliance windows are learned (trigger *improves* with use); tally accumulates |
| Revenue Generating | Weak by design — supporter tier is an honest ask, not a value gate. Accepted: revenue not scored; risk logged below |

### Value Delivery

- Primary organic channel: #BuildInPublic content (reps on camera daily) + the tally share card in trainer's voice
- LTV/CAC: deliberately open — no paid acquisition planned; CAC ~0 while channels stay organic
- Payback period: moot at $9.99/yr with zero CAC

### Value Capture

| The Five Ps | Notes |
| --- | --- |
| Pricing & Packaging | Single supporter tier, $9.99/yr. No monthly option — annual only, cheaper mental math, better platform tier |
| Paywall | Soft. Never gates tally, nudges, or trainers; never interrupts a nudge→rep flow. **Placement (settled in grill): milestone moments + settings** — trainer commemorates a milestone and mentions the supporter tier once, in character, at peak goodwill; quiet permanent entry in settings. Demo shows the milestone moment: paywall on screen, in voice, non-blocking |
| Payments | *(blank — not yet decided)* |
| Promotions | *(blank — not yet decided)* |
| Products | Supporter bundle (cost-line principle): live cloud voice on pre-Apple-Intelligence devices, community-board access, milestone app icons, future trainer voices — **each future persona now ships with its own full theme** (Taste gate, 2026-08-07), making "new voices" a substantially richer supporter product. Moved to free: dashboard history/heatmap (on-device, costs nothing) and backup/sync (CloudKit private DB, costs nothing, keeps the product's promise) |

## Risks & Open Questions

- Will anyone pay anything for a ten-second-a-day app? Untested; decides post-Shipaton viability, not the competition
- Supporter bundle is nice-to-haves — conversion will be weak; accepted, but if it's ~0% the "honest ask" framing needs revisiting
- 40% test unrun; platform-tier terms unverified
- Payments & Promotions rows left blank — pick up in a later monetization pass
- Two-class trainer experience (live voice on new hardware, message pool on old) may feel unfair to exactly the day-to-day people we target — design problem flagged for Taste/Product gates
- Apple Intelligence device-share assumption unchecked: how much of the target audience is actually on pre-15-Pro hardware?
- Persistence (settled 2026-08-06, Chase's challenge): on-device SQLite survives close/reboot (disk, not memory; ~1MB/decade) — real risks were app deletion and lost phones, answered by CloudKit private DB in the free tier. Edge: user with iCloud off/full falls back to local-only + device backup; handle in onboarding copy
- 🔴 CloudKit+SwiftData is near-free in Swift, awkward from React Native/Expo — third native-pushing feature after AlarmKit and Foundation Models. **The stack question is no longer optional**

## Next Steps

- [ ] Fill Payments (methods, cancellation transparency) + Promotions rows
- [ ] Verify Apple small-business tier terms
- [ ] Design the milestone-commemoration paywall screen early — it's also the demo-video money shot

## Definitions

- **Format** — the mechanism by which the app charges users: subscription, in-app purchase, ads, one-time purchase, or a mix.
- **Consumable** — an in-app purchase that gets used up and repurchased (e.g. credits), vs. non-consumable (permanent unlock).
- **Value Creation** — building a product that resonates deeply enough that people subscribe, measured by the Four Rs.
- **The Four Rs** — Robust (solves a real pain point — the "40% test": would 40% of users be very disappointed without it), Rapid (fast time to the "aha moment"), Repeatable (keeps delivering value over time, doesn't go stale), Revenue Generating (creates enough value that users willingly pay).
- **Value Delivery** — efficiently connecting users to that value, mostly through organic channels (word-of-mouth, content/SEO) given rising paid acquisition costs.
- **LTV/CAC** — lifetime value of a customer divided by cost to acquire them; the core sustainability ratio for a subscription business.
- **Payback Period** — how long it takes to recoup acquisition cost from a customer's subscription revenue; ideally under a month.
- **Value Capture** — optimizing subscription revenue via the Five Ps, to reinvest in growth.
- **The Five Ps** — Pricing & Packaging (price points, tiers), Paywall (when/how it appears in the user journey), Payments (methods, transparency on trial/cancellation), Promotions (targeted discounts), Products (premium vs. free differentiation).
- **Paywall** — the point in the user journey where free access ends and payment is required; hard paywalls (subscription required for any access) convert substantially better than freemium but raise the bar for perceived value at that moment.
