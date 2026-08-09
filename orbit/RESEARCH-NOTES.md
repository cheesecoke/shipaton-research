# Orbit — Research Notes (verified facts carried forward)

**Date:** 2026-08-06 · Distilled from [`../_archive-2026-08-06/orbit/`](../_archive-2026-08-06/orbit/). Facts only — framing lives in [`DESCRIPTION.md`](./DESCRIPTION.md).

## Competitors (researched 2026-08-05, real pricing)

| Product | Price | Gap Orbit exploits |
|---|---|---|
| Clay | $30+/mo | Professional; no memory technique |
| UpHabit | $19.99/mo · $119.99/yr | Reminders only |
| Dex | $12–20/mo | Networking framing |
| Covve | $9.99/mo | Contact-centric |
| Monica | $9/mo · $90/yr (free self-hosted) | Web-first, utilitarian |
| Mnemonic (Android) | — | Generic items, not people; no graph |
| NameMemory (Android) | — | Names + spaced repetition, no imagery |
| Friendy+ | — | **Placed 3rd, OneSignal Boost, Shipaton 2025** — category places, isn't unclaimed |

Category floor ~$90/yr, ceiling ~$360/yr — but that's networker willingness-to-pay, not Orbit's customer's.

## Mnemonic spike (Stage 1 run 2026-08-05 → [`spike-mnemonic/`](./spike-mnemonic/))

10 adversarial cases: **5 strong / 2 medium / 3 weak — failures systematic, not random.** Findings now baked into the generation rules:
- Chase's own Merida example had the classic flaw (encodes visible "redhead", never "Sarah" — Sahara fixes it): **decodability must be scored, not assumed**
- Near-duplicate names (Katie Morrison / Kaitlyn Morrisey → kite/cake) interfere *worse than the raw names* → collision detection required
- Long names are *easier* (more phonetic hooks); short common Anglo names are the hard case
- Phonetic decoding doubles as the stereotype-safety guardrail (Chen Wei → chain + weigh)
- Pronunciation ≠ spelling (Aoife); concrete-noun names need injected absurdity (Robin Fields)
- **Stage 2 (do they render legibly?) never run** — `generate.mjs` ready, needs `OPENAI_API_KEY`, ~$0.10, default model `gpt-image-1-mini` (verify current). Stage 3 = next-day recall test vs. control; pre-registered kill: mnemonic recall must ≥2× control

## Technical facts

- 🔴 **Apple `ImageCreator` deprecated, breaks in iOS 27** ([notice](https://developer.apple.com/news/?id=dz9wvq0r)) — no programmatic on-device image gen; replacement is a UI sheet. **Both stacks therefore need a server-side image proxy** → stack decision no longer hinges on it
- Image APIs ~$0.005–0.06/image (2026); ~1¢ → COGS 1–5% of a $39/yr sub even for heavy users
- Orbit view = concentric-ring trigonometry, **not** force-directed (days not weeks); cap visible planets ~40; `@shopify/react-native-skia` official Expo module, 60–120fps
- Voice capture: on-device `SFSpeechRecognizer` / `expo-speech-recognition`; text parsing free on-device via Foundation Models (Swift) or ~$0.001 cloud call (RN)
- Calendar briefing: `expo-calendar` attendee-matching, on-device
- Storage: local-first SQLite + stateless proxy (~1 day backend); E2E sync = fast-follow; full-backend (Supabase) rejected — undercuts privacy claim
- Build estimate ~3 weeks (voice moved to week 1 — hedged speech like "nurse or something" survives voice, dies in forms); cut order: connection lines → client-side motion; **never cut** orbit view, mnemonic, prompt rules
- Test-person session (Trung/Mike/Kate) findings: shared-theme patterns emerge at person #2 (lives have themes → cold-start better than assumed); real facts arrive hedged — store the uncertainty, it's the best check-in trigger ("ask her — was it nurse or something else?"); store used-name vs. real name separately (Kate/Kaitlin)

## Monetization facts

- RevenueCat SOAS 2026: pay-upfront 5× freemium (10.7% vs 2.1%); high-price 2× low-price; annual → reduced ~15% platform tier (unverified against current terms)
- $39/yr is a judgment call bracketing category floor and indie pricing — suggest A/B $29 vs $49; lifetime-purchase option unmodelled, may fit Shipaton window better
- Never meter the mnemonic — it's the only non-CRM differentiator

## Shipaton facts

- Target locked 2026-08-05: **Design + #BuildInPublic**; Grand Prize needs ~770 subs in ~3 collection weeks — ruled out
- Calendar: submit ~Sep 16, live by **Sep 23**; Duo Decide eligibility question (never store-released; open-source allowed) — **email shipaton@revenuecat.com, still unsent**
