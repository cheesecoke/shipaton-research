# One Rep — Research Notes (verified facts carried forward)

**Date:** 2026-08-06 · Distilled from the archived specs in [`../_archive-2026-08-06/one-rep/`](../_archive-2026-08-06/one-rep/) and [`../_archive-2026-08-06/GRILL-FINDINGS.md`](../_archive-2026-08-06/GRILL-FINDINGS.md). Facts only — framing decisions live in [`DESCRIPTION.md`](./DESCRIPTION.md).

## Competitor landscape (researched 2026-08-06)

Two adjacent categories, both dense, **both built on premises One Rep rejects** (escalation, punishment, performance):

**Commitment-contract / punishment apps:**
- **[Forfeit: Habit Contracts](https://apps.apple.com/us/app/forfeit-habit-contracts/id1633125787)** — stake $5–50, verify via photo/GPS/Apple Health/Strava/Whoop, forfeit on failure. Premium ~$7.99/mo, "Overlord" AI tier ~$12.99/mo. Claims 20k+ users, 75k+ forfeits, 94% success (self-reported marketing numbers)
- StickK (charity/anti-charity stakes, honor-system referee, web-based) · Beeminder (quantified goals, charges on derail) · FineStreak ($0.10–$50 auto-fine per miss) · Pledgd · TaskRatchet · Spar (pay for class, refund on attendance; pricing unverified)

**Bodyweight counters / challenges (iOS):**
- [Push Up Streak](https://apps.apple.com/gh/app/push-up-streak/id6747079876) (community, "100/month" goals) · [30 Day Push Up Challenge](https://apps.apple.com/us/app/30-day-push-up-challenge/id683984802) · [30 Day Squat Challenge](https://apps.apple.com/us/app/30-day-squat-challenge/id680296784) (escalating programs) · [Push-Up & Squat Counter](https://apps.apple.com/us/app/push-up-squat-counter/id6761103157) (daily goals, streaks, calendar) · [CounterUps](https://apps.apple.com/us/app/counterups-push-ups-tracker/id1488091840) · Foxyfitness · [Pushscroll](https://apps.apple.com/us/app/pushscroll-exercise-to-scroll/id6741765734) (exercise-to-scroll)

⚠️ Source-quality caveat: several comparison articles are SEO content by competing apps (finestreak.com, pledgd.com, accountablo.com) — rankings self-interested; App Store listings are the primary evidence.

**⚠️ Unchecked:** whether an app already exists positioned on *minimum effort / deferral-fighting* specifically. Searches covered escalation + commitment apps only. **First research task for the framework run.**

## History: why two prior specs died

1. **"Pay upfront commitment contract"** (2026-08-05) — invented (not Chase's idea) to manufacture a Grand Prize revenue story. Collided head-on with Forfeit. Rejected permanently.
2. **"Streak-purist / anti-escalation"** (2026-08-06 morning) — got closer, but built the value loop on streaks (Chase dislikes them: shame mechanic) and imposed "doing more doesn't count more" (backwards — the tally keeping everything **is** the product).

**Lesson recorded:** when research surfaces a fatal flaw, check whether it attacks the user's idea or a variant the analysis introduced.

## Shipaton positioning facts

- Target locked 2026-08-05: **Design Award + #BuildInPublic** — revenue not scored; one working RevenueCat IAP required for eligibility
- Precedent for radical simplicity placing: **Momental** (one-page, one-tap meditation) won KMP Reach at Shipaton 2025, 4,000+ sessions in month one
- Chase has existing One Rep content on Instagram (per `Retirement-plan/profile/us.md`); **follower/engagement count never written down** — capture before counting on it
- "Brand new app" rule vs. existing public content: never shipped, so likely fine — **confirm with shipaton@revenuecat.com**

## Technical facts (from archived buildability pass)

- Core app is ~1.5 weeks of build in either stack; no backend, no accounts needed for the tally itself
- **AlarmKit** (iOS 26, breaks through Do Not Disturb) is **Swift-only** — no Expo module. Relevant to the deferral-interceptor nudges
- Widgets / Live Activities: native-first; possible from Expo via config plugins, fiddly
- **On-device text generation via Apple Foundation Models is free/private/offline** — fits live persona messages. (Only *image* generation died with the `ImageCreator` deprecation, which breaks in iOS 27)
- Context triggers (feature #2) and the learned compliance windows are **new scope never costed** — the 1.5-week estimate predates them
- RevenueCat Paywalls V2 is no-code; the paywall must appear in the 2-min demo video (judges expect to see money flow)
- Open stack question, unanswered across 4 sessions: **does Tim write Swift confidently?** Decides AlarmKit availability
- Shipaton calendar: App Store submit by ~Sep 16, live by **Sep 23**

## Metrics thinking worth keeping (from archived loop doc)

- Measure **notification→action latency** and **% who lapse and return** rather than streak length
- Pre-registered kill-criterion idea: if D30 retention doesn't clearly beat fitness-category norms, the low-bar thesis itself is falsified
- The "does one rep even count?" legitimacy question is testable by asking ~10 people — cheap, never done
