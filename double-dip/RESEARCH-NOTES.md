# Double Dip — Research Notes

Verified facts feeding the Gate 1 grill. Date: 2026-08-09.

## Drop (the doc's own comp — confirmed dead, cause identified)

- Class action Sept 2024: promised easy gift-card redemption; cards perpetually "sold out," then a weekly lottery for a handful of cards ([Bloomberg Law](https://news.bloomberglaw.com/litigation/shopping-rewards-app-drop-sued-over-difficult-to-redeem-points), [Miles to Memories](https://milestomemories.com/drop-manufactured-spending-shutdown/)).
- Off the Play Store by Dec 2025 ([Trustpilot reviews](https://www.trustpilot.com/review/joindrop.com)).
- **Cause: funding failure, not execution.** Issued points on all linked-card spend; only partner commissions generated revenue; unfunded IOU pile → throttled redemption → lawsuit → dead.

## Yotta (Tim's "special bank account lottery" reference)

- Prize-linked savings: every $25 saved = one weekly lottery ticket, top prize $10M. Prizes funded from interest float on deposits — the lottery economics themselves were bounded and fine.
- **What killed it: custody.** Deposits sat with BaaS middleman Synapse; Synapse collapsed May 2024 → 85,000 users locked out of $112M; some got $0.75 back from $15,000 ([Moneywise](https://moneywise.com/banking/savings-accounts/yotta-savings-app-synapse-collapse-fdic)).
- Aftermath: CFPB allocated $46.2M relief Nov 2025; California fined Yotta $1M May 2026 for deceiving customers about account risk ([PYMNTS](https://www.pymnts.com/news/regulation/2026/california-says-yotta-misled-customers-before-synapse-collapse/)); Yotta's Evolve fraud suit provisionally dismissed Feb 2026 ([Crowdfund Insider](https://www.crowdfundinsider.com/2026/02/263156-yottas-fraud-suit-against-evolve-bank-dismissed-by-san-francisco-judge-provisionally/)).
- Today Yotta is literally a casino app (blackjack/roulette) ([Casino Reports](https://www.casinoreports.com/news/yotta-middleman-dispute/), [Wikipedia](https://en.wikipedia.org/wiki/Yotta_Technologies)).

## Kudos (the comp that's alive)

- AI smart wallet: recommends which of your cards to use at checkout; "Kudos Boost" extra cashback at 15,000+ merchants, funded by merchant commissions; core free + $72/yr premium ([StackEasy review](https://www.stackeasy.ai/blog/kudos-review), [TechCrunch](https://techcrunch.com/2024/05/17/kudos-ai-smart-wallet-10m-credit-card)).
- $17.2M raised (QED-led Series A), ~$45M valuation, 200k users, $200M+ annualized checkout GMV ([Crunchbase](https://www.crunchbase.com/organization/kudos-bc53), [Global Fintech Series](https://globalfintechseries.com/artificial-intelligence/ai-powered-kudos-wallet-raises-oversubscribed-10-2-million-series-a/)).
- **Why it survives: no custody, no self-issued currency liability.** Rewards = pass-through of funded commissions; revenue = commission share + subscription.

## The map

| | Holds your money? | Issues own unfunded currency? | Status |
|---|---|---|---|
| Drop | No | **Yes — killed it** | Dead (lawsuit, delisted) |
| Yotta | **Yes — killed it** | No (prizes from interest float) | Dead → pivoted to casino |
| Kudos | No | No (funded pass-through only) | Alive, growing, funded |
| Double Dip (as written) | No | **Yes** (points on ALL spend) | — sits in Drop's square |

## The interesting middle path (surfaced by Tim's Yotta reference)

Yotta's *mechanic* without Yotta's *custody*: *points redeem as sweepstakes entries into a fixed weekly prize pool* instead of guaranteed gift-card value. This **bounds the liability** (prize pool is a fixed, pre-funded marketing cost regardless of points issued) and keeps the dopamine thesis. No bank account, no BaaS, no deposit custody.

- Precedent: McDonald's Monopoly, Yotta's own draw mechanics, sweepstakes casinos.
- Caveat: US sweepstakes law — needs free alternative entry (AMOE), state rules, "no purchase necessary." Legal review required, but a known, well-worn path — radically lighter than BaaS/custody.
- Trust caveat: Drop *degraded into* a lottery as a hiding mechanism and got sued. Difference must be explicit from day 1: lottery is the honest, advertised redemption model, not a fallback; any guaranteed-value tier stays fully funded.

## Open (for Tim / joint pick)

- Which lane: Kudos-clone-with-gamification, sweepstakes-redemption points, or two-tier funded points (Q1 fix)?
- Shipaton: RevenueCat SDK required → needs a premium tier regardless of lane (sell features, not currency).
- HYSA-referral stream in the doc = partner-bank referral (user's account at the bank, not held by us) — distinct from Yotta custody; keep, but post-Synapse diligence on any BaaS partner is non-negotiable.
