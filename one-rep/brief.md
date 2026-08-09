# One Rep Simplicity — Idea Brief

One-liner: A trainer in your pocket who knows when you'll actually move — one rep starts it, the tally keeps everything, the number only goes up.

Wedge (settled in grill, 2026-08-06): **personality + knows you.** The exercise-snacks field is utilitarian reminder tools; One Rep is a relationship — a trainer with a live voice who learns when you comply. Emotional layer, not utility layer. Craft vs. utilitarian indies = the Design Award play.

Status: Exploring | Owner: Chase | Date: 2026-08-06

---

## Problem

The deferral moment: *"I need to do a push-up" → "I'll do it in five minutes" → don't → "I'll just do it at the gym."* Every fitness app targets people who already decided to work out; nobody targets the ten seconds where you decide *not to, yet*. Staying active day-to-day is genuinely hard; existing apps punish (stakes, fines) or escalate (30-day ramps, goals) — both can be failed, both produce shame.

## Solution

Pocket tally, fast as paper. One rep starts it — you'll naturally do more — and the tally counts and keeps everything. Dashboard shows lifetime numbers that only go up. No streak spine: a streak can be broken and makes you a failure; a tally can't and doesn't.

MVP:
- **Deferral interceptor** — no snooze. "Not now" asks why in one tap (busy · wrong place · don't feel like it). No penalty; taps become training data on when you actually say yes
- **Context triggers, not clock triggers** — nudge on situation (long desk stretch, got home, call ended), learned from compliance patterns
- **Two trainers, live voice** — kind encourager or sarcastic drill sergeant, chosen in settings; each day's messages generated fresh in character, on-device (Apple Foundation Models — free, private, offline)
- **Anti-excuse picker** — easy bodyweight movements doable wherever you are (wall push-up, calf raise, chair squat)

Deferred, not rejected: anonymous community board — daily/monthly totals, not a competitive leaderboard. Prize/partnership potential.

## Target Customer

Day-to-day people, not fitness people. No influencers, not another Peloton ad. People living their lives who need permission to hear "it's okay to just do a couple — once you start, you want to keep going." Chase is the customer: goes to the gym, doesn't need workout tracking, has used the other apps and doesn't like them.

## Market & Competition

Two adjacent dense categories; both built on premises One Rep rejects:

| Category | Products | Their premise |
|---|---|---|
| Commitment/punishment | [Forfeit](https://apps.apple.com/us/app/forfeit-habit-contracts/id1633125787) (~$7.99/mo, 20k+ users, stakes $5–50 vs. photo/GPS/Apple Health proof) · StickK · Beeminder · FineStreak · Pledgd · Spar | Problem = insufficient consequence. Can be failed |
| Counters/challenges | Push Up Streak · 30 Day Push Up/Squat Challenge · Push-Up & Squat Counter · CounterUps · Foxyfitness · Pushscroll | Escalation and volume goals. Can be failed |

**Grill correction (2026-08-06): the "minimum effort" gap is occupied.** The category exists and has a name — **"exercise snacks"** — with ~10 iOS apps: [Daily Movement Snacks](https://apps.apple.com/us/app/daily-movement-snacks/id1569970575) · [MicroFit](https://apps.apple.com/us/app/microfit-a-micro-workout-app/id6755637811) · [MoveDose](https://apps.apple.com/us/app/movedose-1-min-workouts/id6753122543) · [Exercise Snacks: Desk Breaks](https://apps.apple.com/us/app/exercise-snacks-desk-breaks/id6759562504) · [ShortReps](https://apps.apple.com/us/app/shortreps-exercise-snacks/id6746220793) · [Snack Workouts: Pyup](https://apps.apple.com/ua/app/snack-workouts-pyup/id6477382038) (interval reminders, 1–10 reps) · [Snapfit](https://apps.apple.com/us/app/snapfit-daily-micro-exercises/id6743078752) (log quick exercises anytime — closest to the pocket-tally concept) · Snackments (Android).

Read: fragmented small-indie field, no evident dominant player, mostly utilitarian reminder tools with generic exercise libraries. What none of them appear to have: a trainer personality, deferral intelligence (learning *when you comply*), or the tally-that-only-goes-up framing. ⚠️ Surface read from listings — nobody has installed and used them.

Precedent that radical simplicity places at Shipaton: Momental (one-page, one-tap meditation), KMP Reach winner 2025, 4,000+ sessions month one.

## Business Model

| Stream | When | Pros | Cons |
|---|---|---|---|
| Self-serve: **free core + $9.99/yr supporter sub, split on the cost line** (settled in grill; revised on Chase's challenges ×2, 2026-08-06). Free forever = everything that costs us ~$0: on-device tally/nudges/dashboard, trainers (message pool on pre-Apple-Intelligence hardware), **backup/sync via CloudKit private DB** (user's iCloud, no accounts, survives deletion/lost phone). Supporter = everything that costs us real money: live cloud voice on older devices, board access + milestone icons, future voices | Launch | Free users cost ~$0 by architecture — scales without a bill (10 yrs ≈ 1MB; real costs were cloud LLM fallback + servers, both paid-tier or $0). Backup free on promise: "the number can never go down" can't sit behind a paywall. Annual hits reduced ~15% Apple tier; satisfies RevenueCat eligibility | Low ceiling; conversion will be weak (accepted — revenue not scored). Two-class trainer experience flagged as design problem. CloudKit pushes stack toward Swift (with AlarmKit, Foundation Models) |
| Community-board prize partnerships | Later | Two-sided potential (sponsors fund prizes) | Depends on deferred feature + real user base |

Free core funds nothing and doesn't need to — revenue not scored under the locked Shipaton target (Design Award + #BuildInPublic). Supporter sub exists for eligibility and as an honest ask.

## Distribution

- #BuildInPublic loop is unusually tight: the content is the product — do the reps on camera daily while building the app that nudges you to
- Chase has already started making One Rep content on Instagram. ⚠️ Follower/engagement count never written down
- Sharing = **tally card in the trainer's voice** (settled in grill, 2026-08-06): a share-image of your number — "4,312 push-ups since March" — captioned in character by your chosen trainer. Shares accumulation, not competition; shows the app's personality; doubles as the #BuildInPublic artifact

## Why Us

- Chase is the customer, problem stated in his own words, content already in motion
- Design background suits a product whose entire craft budget lands on one surface
- No domain edge in fitness or behavior change — the bet is taste + authenticity, not expertise

## Risks & Open Questions

Ranked in grill (2026-08-06). **Blocking:**
1. Distribution has no real answer — first-10-users question answered "no real answer yet." The brief's open wound
2. "Does one rep even count?" — legitimacy of the low bar, central untested assumption. Testable by asking ~10 people; never done
3. Context triggers + learned compliance windows are new scope, never costed; prior ~1.5-week estimate predates them

**Cosmetic (real, not urgent):**
- Wedge copyable by any incumbent (accepted: craft + personality is the defense)
- Fitness saturation in general; answer on record is "because I want it" — strongest Shipaton pattern, real business risk
- Existing public content vs. "brand new app" rule — likely fine (never shipped); one email to shipaton@revenuecat.com confirms
- AlarmKit is Swift-only; stack undecided — does Tim write Swift?
- "There's something more to one-rep simplicity that I just haven't uncovered yet" — Chase. Later gates keep digging

## Next Steps

- [ ] Ask ~10 people: does a lifetime tally from one-rep moments sound legitimate or silly? (blocking #2, one day)
- [ ] Cost the context-trigger/compliance-window scope before any build commitment (blocking #3)
- [ ] Write down the real One Rep Instagram follower count; draft a first-10-users plan (blocking #1)
- [ ] Email shipaton@revenuecat.com re: pre-existing content
- [ ] Answer the Swift question with Tim

## Gate Log

| Gate | Status | Doc |
|---|---|---|
| 1 · Business Brief | ✅ Complete — grilled 2026-08-06 | this file |
| 2 · Core Value Loop | ✅ Complete — grilled 2026-08-06 | [`core-value-loop.md`](./core-value-loop.md) |
| 3 · Monetization | ✅ Complete (quick pass) — Payments/Promotions blank | [`monetization.md`](./monetization.md) |
| 4 · Taste | 🟢 Converged — *looks like Andy (number-as-hero, tactile relief, theming), flows like Gentler (Go-Gentler counter-offers, data as friendly pills), sounds like a character, feels like a clicker. Persona picks the world: one bones, two skins (Encourager = Andy's warm/light side, Sergeant = Andy's dark/carved side + clicker).* Screenshots: Andy ×5, Gentler ×2; clicker + Duolingo pending | [`mood-board.html`](./mood-board.html) |
| 5 · Product Requirements | Not started | — |
| 6 · Wireframing | Not started | — |
| 7 · Technical Architecture | Not started | — |
