# One Rep Simplicity — Description

**Date:** 2026-08-06 · **Owner:** Chase · **Status:** framework input, not yet run through any gate

> This is the raw material for [`app-kickoff-framework`](https://github.com/j1mtones/app-kickoff-framework) Gate 1 (`business-spec` in [`dogshit-business-review`](https://github.com/j1mtones/dogshit-business-review)). It supersedes two earlier specs that got the idea wrong — first as a paid commitment contract (collided with Forfeit), then as a streak-purist app (Chase doesn't like streaks). **This version is Chase's actual concept, in his own framing.** Prior research worth keeping: [`RESEARCH-NOTES.md`](./RESEARCH-NOTES.md).

## The idea

**A pocket tally that fights deferral.** You don't have to go to the gym to work out. When you think about it, do a push-up — just one. Naturally you'll end up doing more than one, and **the tally counts everything and keeps it.** That's the simplicity of it.

The enemy is the deferral moment, in Chase's words: *"I need to do a push-up" → "okay, I'll do it in five minutes" → and then I don't → "I'll just do it when I get to the gym."* Every other fitness app targets people who've already decided to work out. This targets the ten seconds where you decide *not to, yet*.

## The core mechanics

1. **One rep starts it, the tally keeps it.** Log fast — pocket-tally fast. Doing 20 counts as 20. A dashboard shows your real accumulated numbers over time, and that accumulation is the encouragement to keep going.
2. **The number only goes up.** Lifetime totals, not streaks. Chase on streaks: *"when you look at them, there is something in your mind that goes, 'well, I didn't make it.'"* A streak can be broken and makes you a failure; a lifetime tally can't and doesn't. Streaks at most a buried perk, never the spine.
3. **Two trainers, chosen in settings.** How the app talks to you is a setting:
   - the **kind, encouraging trainer** a lot of people love
   - the **drill sergeant** — sarcastic, gets on you, tells it how it is
   Persona drives notifications, messages, and training tone throughout.
4. **On-the-spot exercises.** Easy bodyweight movements you can do wherever you are — desk, car, kitchen. Removes "I can't right now" as an excuse.

## MVP features (agreed 2026-08-06)

| # | Feature | What it does |
|---|---|---|
| 1 | **Deferral interceptor** ⭐ | No snooze. "Not now" asks *why* in one thumb press — **busy · wrong place · don't feel like it**. No penalty, nothing breaks; it quietly doesn't count. The taps are training data: the app learns the windows where you actually say yes |
| 2 | **Context triggers, not clock triggers** | Nudge on situation, not schedule — long desk stretch, just got home, finished a call. This is the AI-pattern angle: the pattern worth learning is *when does this person comply*, not anything about fitness |
| 3 | **Live trainer voice** | Personas generate each day's message fresh, in character — never repeated wallpaper copy. On-device via Apple Foundation Models: free, private, offline (text generation is still free on-device; only *image* generation was killed by the `ImageCreator` deprecation) |
| 4 | **Anti-excuse picker** | Knows roughly where you are / what you're doing and offers a movement that works there — wall push-up, calf raise, chair squat |

**Deferred, not rejected — community board.** Not a competitive leaderboard (not sold on that). An **anonymous board** of people doing push-ups and squats — what they did today, monthly totals. Partnership potential: prizes for milestones. Post-MVP.

## Who it's for

**Day-to-day people, not fitness people.** Not another Peloton ad, no fitness influencers. People just living their lives who need permission to hear: *"it's okay to just do a couple — once you start and you start feeling it, you want to keep doing it."* A reminder to stay active in an age where it's genuinely hard to be.

**Chase is the customer.** He goes to the gym, has his notebooks, doesn't need workout tracking anymore — this is a different thing from gym logging. *"I've used all the other apps, and I don't like them."* And: *"I know logically the fitness app market is nothing... I think at the end of the day, it's because I want it."*

## Revenue posture

*"It'd be cool if people paid for it. Honestly, I'd want to share it somehow."* Revenue is a hope, not the point — and under the locked Shipaton target (**Design Award + #BuildInPublic**, decided 2026-08-05) it isn't scored. Needs one working RevenueCat IAP for eligibility. **Do not** re-invent a money-pressure mechanic to manufacture a revenue story; that's the mistake that produced the Forfeit collision (see RESEARCH-NOTES).

## Open threads, in Chase's words

- *"There's something more to one-rep simplicity that I just haven't uncovered yet, and I think it's in there."* The five-direction exploration that produced MVP features 1–4 is the first pass at this; the grill gates should keep digging
- How the persona messages and notification system evolve — what the trainers actually say, and when
- How sharing works without becoming social media or a leaderboard
