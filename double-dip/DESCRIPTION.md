# Double Dip — Description

**Date:** 2026-08-09 · **Owner:** Tim · **Status:** framework input, not yet run through any gate

> Captured verbatim from Tim's Google Doc ([source](https://docs.google.com/document/d/1R_YR2OEMRGuCRI-di4FqwMLanuqai2xRTabjUr4sGhk/edit?pli=1&tab=t.0)), reformatted to markdown. Candidate alongside `../one-rep/` and `../orbit/` — joint pick with Tim still open.

**One-liner:** A points layer that sits above every credit card you own — get double points on every purchase, regardless of which card you used.

## Problem

- The average American juggles 4 credit cards for everyday use and has 7 open at any given time.
- Each card has its own siloed rewards program — impossible for a normal person to actually understand or optimize.
- Timing tailwind: jobless claims rising, recession anxiety building — people want both cash relief and a low-stakes dopamine hit.

## Solution

A rewards layer that connects to all of a user's cards (via Plaid) and issues its own points on top of whatever the card already earns — "double dipping." You keep your Chase points; you also earn platform points. Points are earned for:

- Spending (on any linked card)
- Saving money / hitting savings goals
- Making credit card payments on time
- Purchasing from sponsored/partner stores
- Non-financial gamified actions: daily login streaks, travel milestones, small charitable donations, etc.

Value promise is a single, universally-understood line: **double the points, double the value.** No card comparison, no rotating categories to memorize.

## Target customer

Cost-conscious, financially-stressed consumers who want more from spending they're already doing — not high-income optimizers chasing first-class upgrades. Explicitly NOT gated by annual fee tier — works the same whether the underlying card is no-fee or premium.

## Market & competition

Closest comps, and what we take from each:

- **Drop** — linked-card points earned at partner brands, redeemable for gift cards. As of 2026, the app has effectively stopped functioning (won't open, previously-linked cards fail to connect, redemption complaints on Trustpilot). This is a live cautionary data point on the sustainability of a self-funded points liability, not a hypothetical risk.
- **MaxRewards** — optimizer that tells you which existing card to use, monetized via subscription (~$60/yr, or pay-what-you-want down to $3/mo). Proves people will pay for card optimization, but subscription-first likely caps growth.
- **Kudos** — freemium product, monetized through card-signup affiliate fees and a merchant shopping portal (5–7% commission, 100% passed back to users as cashback). No data sales.

None of these combine: (a) a second, platform-native points currency stacked on top of existing card rewards, (b) full gamification (streaks, donations, travel, non-spend actions), and (c) card-agnostic design that doesn't favor premium-fee cards. That combination is the actual differentiation — not any single mechanic in isolation.

## Business model

Core principle: self-serve, no-sales-team revenue streams should fund and prove the product first. Partnership-dependent streams layer on once there's an audience to sell against.

| Stream | When | Pros | Cons |
|---|---|---|---|
| Affiliate marketplace (via aggregator networks — Rakuten Advertising, CJ, Impact, Awin) | Launch | Self-serve, one integration covers thousands of merchants, no sales team needed. Same transaction that earns a 5–7% commission can fund the user-facing points on that purchase — directly answers "what funds the double points." | Commission rates vary a lot by merchant category; not every category is well covered by aggregators. |
| Card sign-up affiliates | Launch | Proven model. Self-serve via existing affiliate networks. $50–100+ per approval. | One-time payout per user, not recurring. Doesn't fund the ongoing points liability on that card. |
| Rewarded ads | Launch | Zero sales team — programmatic SDK integration (Tapjoy-style networks). | Risk of undermining the "not sterile/corporate" positioning if implemented poorly. Poor UX. |
| Points breakage | Launch (as a modeling input, not a feature) | Industry-standard 10–30% of issued loyalty points go unredeemed — should be built into unit economics from day one. | Relying on breakage as a revenue assumption before real redemption data exists is speculative — validate early. |
| High-yield savings account referrals | Early (needs one bank/BaaS partner) | Fits the "broke, recession-anxious" thesis directly. Real referral fees exist ($10–50+ per funded account, sometimes trailing AUM fees). | Requires a bank or BaaS partner (Sutton Bank, Cross River, etc.) and real compliance diligence — lighter than issuing a card, but not zero-lift. |
| Seasonal vertical marketplace discount partnerships ("quarterly takeover") | Year 2+ (needs an audience to sell) | Strong sales narrative — "own this vertical for a quarter" is a much easier pitch than a single ad slot. Doubles as a content/gamification hook (a themed season ties directly into the points-and-streaks mechanic). | Requires a real partnerships/sales team and enough DAU to be worth a brand's exclusivity budget. Not viable pre-launch. |
| Tiered sponsored perks for reward level (Disney, DoorDash, etc.) | Year 2+ | Same lead-gen logic as Amex/Chase Offers, which consumers already respond to. | Same sales-team dependency as vertical partnerships — likely the same underlying deals, sliced differently. Worth treating as one partnerships motion, not two. |
| B2B / white-label licensing | Later stage | Higher-margin, reuses the same core engine — sell to employers/credit unions as a branded perk. | Requires the core product to already be proven; a distraction pre-product-market-fit. |

Explicitly dropped: selling raw transaction data to brokers — not available under Plaid's terms, and a trust/regulatory liability not worth the upside. Starting a proprietary credit card is a separate, heavily-regulated, capital-intensive business (bank/BaaS partner, Reg Z compliance, credit underwriting) — worth keeping as a long-term option, not a launch assumption.

## Distribution

Thesis: because the entire product is a points economy, the referral loop should itself be gamified and be the primary growth channel — not a bolt-on "invite a friend" footer.

- Base referral bonus: both sides get points when an invitee joins.
- Stacking bonus: the inviter earns additional points for each financial institution/card the invitee links — since more linked cards means more transaction volume flowing through the affiliate/marketplace engine, this ties the referral incentive directly to what actually drives revenue.
- Ceiling: stacked bonuses cap per invitee to control cost and reduce fraud incentive (fake accounts linking dummy/low-value cards to farm points).
- Comparable precedent: gamified fintech referral loops (Robinhood's free-stock referral, Chime/Dave cash referrals) have driven outsized organic growth — the mechanic is proven, the open question is tuning point values so they feel real and generous without breaking unit economics.
- Open risk to track: referral fraud/farming needs guardrails from day one (e.g., requiring real spend activity before a referral bonus fully vests), not bolted on after abuse shows up.

## Why us

- Not beholden to any single card or bank — sit above them, so the incentive structure doesn't favor premium-fee cards.
- No fraud, chargeback, or lending risk — that overhead sits with the card issuers, who already price it into APRs and fees. We ride on top of it.
- Gamification-first design in a category that is uniformly "sterile, corporate, highbrow" (per Drop/MaxRewards/Kudos, none of which are meaningfully gamified beyond basic streaks).

## Risks & open questions

- **Points liability funding:** "double dipping" describes the mechanism, not the funding source. Need a real model of cost-per-point-issued vs. revenue-per-active-user (affiliate + marketplace commission) before committing to the "double points, always" promise.
- **Drop precedent:** a structurally similar product went effectively defunct in 2026. Worth digging into why — funding model, retention, or execution — before assuming the concept alone is sufficient.
- **Partnership dependency:** a meaningful share of the roadmap (vertical takeovers, tiered perks, HYSA referrals) depends on a sales/partnerships function that doesn't exist yet and can't be self-serve.
- **Breakage assumptions:** the 10–30% industry breakage range is an input, not a guarantee — needs validation against actual redemption behavior once live.
- **Referral fraud:** a stacking, points-for-linking-cards referral mechanic is an obvious farming target — needs vesting/verification logic from day one.

## Next steps

- [ ] Build a real unit-economics model: cost per point issued vs. revenue per active user across the launch-stage streams (affiliate marketplace, card sign-ups, ads, breakage).
- [ ] Research why Drop specifically failed — funding, retention, or execution — to pressure-test our own funding model.
- [ ] Scope Plaid integration and confirm current data-use terms (to keep the "no data brokering" line intact).
- [ ] Identify 2–3 affiliate aggregator networks to evaluate for the launch-stage marketplace.
- [ ] Design referral point-stacking mechanic and ceiling, including anti-fraud vesting rules.
