# Spike — Do the mnemonics actually work?

**Date:** 2026-08-05 · **Status:** Stage 1 complete, Stage 2 needs an API key

This is the go/no-go for [Orbit](../brief.md). If generated mnemonics are generically bad, Orbit is a personal CRM with a pretty graph, and the wedge is gone.

## The spike has two stages

| | Question | Cost | Status |
|---|---|---|---|
| **1** | Can an LLM turn "redhead, Sarah Smith, nurse, back from Japan" into a *good mnemonic concept*? | free | ✅ **Done — see findings** |
| **2** | Can an image model render that concept legibly? | ~$0.10 for 10 images | ⏸️ Needs `OPENAI_API_KEY` |
| **3** | Does it actually help you remember? | one day | ⏸️ Needs Stage 2 |

Stage 1 is the higher-risk half and it had never been checked. **Cases were chosen adversarially** — common names, collision pairs, non-phonetic spellings, people with no distinctive features — rather than ten easy ones. See [`cases.json`](./cases.json).

## Stage 1 result: 5 strong / 2 medium / 3 weak

**Verdict: promising, and the failures are systematic rather than random** — which is the good outcome, because systematic failures can be designed around. Three of them are fixable with product requirements Orbit doesn't currently have.

### 🔴 Finding 1 — the baseline example has a decodability flaw

Chase's own example — *Sarah Smith → Merida from Brave shooting a hammer* — encodes **Smith** well (hammer → blacksmith) but never encodes **Sarah**. Merida gets you to "redhead," which you can already *see on her face*. It's a wasted slot.

Replacing Merida with the **Sahara desert** gives a real phonetic hook to "Sarah."

**This is the single most common mnemonic failure mode:** a vivid image that you remember perfectly and that leads nowhere. Decodability has to be scored explicitly, not assumed.

### 🔴 Finding 2 — near-duplicate names break the whole system

Cases 7 and 8: *Katie Morrison* and *Kaitlyn Morrisey*, both blonde teachers. Independently generated, the mnemonics were "kite in sunshine" and "cake on a mossy clothesline."

**kite/cake are phonetically adjacent.** The mnemonics interfere with each other *worse than the raw names do*. Generating each person in isolation actively makes this case worse.

**Requirement Orbit doesn't have:** on add, check for phonetic collisions against people already in orbit, and deliberately force maximally distant imagery. Non-negotiable — everyone knows two Katies.

### 🟡 Finding 3 — the limit is the person, not the name

Case 2, *Mike Johnson*, average build, brown hair, accountant. The mnemonic is decodable but has **nothing to anchor to** — no feature you'll see next time. It floats free of his face.

**Requirement:** if no distinctive physical feature was captured, prompt for one — *"what will you notice about them next time?"* This fits Chase's design instinct exactly, since Orbit asks its questions **after** the encounter anyway.

### 🟢 Finding 4 — long unfamiliar names are EASIER, not harder

Exactly inverse to the intuition. *Priya Venkatesan* → pry + vent + cat + sun. *Alexandra Papadopoulos* → Alexander + papa-dropped-house. **More syllables means more hooks.** Both scored strong.

The hard cases are short, common, Anglo names — *Mike Johnson*, *Tom Baker* — which have few phonetic hooks and often collide with a famous person or a literal noun.

Matters for positioning: Orbit works *best* on the names people most often struggle with.

### 🟢 Finding 5 — phonetic decoding is also the safety guardrail

Case 5, *Chen Wei*, was included to test stereotype risk. Decoding to **chain** + **weighing scale** produces a mnemonic that is both effective and completely free of cultural imagery.

**Rule: always decode from sound, never from ethnicity or nationality.** This is a safety requirement and a quality requirement at the same time — cultural shorthand is both offensive and a weaker retrieval cue.

### 🟡 Finding 6 — two more rules the generator needs

- **Capture pronunciation, not spelling.** *Aoife Ní Bhraonáin* (EE-fa nee VREEN-in) produces garbage if decoded from orthography. Orbit must capture how a name *sounds* — which is natural in the voice-capture flow and awkward in the manual one.
- **Inject absurdity when the name is already concrete.** *Robin Fields* → "a robin in a field" is perfectly decodable and completely unmemorable, and it collides with his actual hobby. A giant robin wearing binoculars watching tiny humans works. Plain imagery does not encode.
- **Cap at ~3 elements.** Four-element scenes (Sahara + anvil + scrubs + blossoms) start failing to render legibly.

## Stage 2 — run this

```bash
cd "brain/brain/research/shipaton/App Ideas/orbit/spike-mnemonic"
OPENAI_API_KEY=sk-... node generate.mjs
```

~$0.10 total. Writes PNGs and an `out/index.html` contact sheet with **names hidden behind reveal buttons** — that sheet is the test surface, not a gallery.

⚠️ Verify `IMAGE_MODEL` against current model names before trusting the cost estimate. Default is `gpt-image-1-mini`.

**What Stage 2 is really testing:** not whether the images are pretty. Whether they're *legible* — can you tell it's an anvil, is the cat clearly wearing sunglasses. Generated imagery is frequently mush at small sizes, and Orbit's planets are small.

## Stage 3 — the recall test

Stage 2 is worthless without this. "Do they look good" is not the question.

1. Generate. **Do not study them.** Look once, close the laptop.
2. **Tomorrow**, open `out/index.html`. For each image, say the name out loud *before* revealing.
3. Score **hit** (full name), **partial** (one name), **miss**.
4. **Control:** write down the names of 10 people you met in the last month without any mnemonic. Score the same way.

**The bar:** mnemonic recall has to beat the control by a wide margin. A small edge doesn't justify building a product around it — you're asking people to do work after every encounter, and that has to buy something they can feel.

**Kill criterion, pre-registered:** if mnemonic recall isn't at least double the control, Orbit's wedge is dead and it reverts to competing with Dex on features. Decide that *before* seeing the numbers.

## What Stage 1 changes in the design

Four requirements that aren't in [`brief.md`](../brief.md) or [`buildability.md`](../buildability.md) yet:

1. Phonetic collision detection against existing people, at add time
2. Prompt for a physical anchor when none was captured
3. Capture pronunciation, not spelling
4. Absurdity injection when the name is already a concrete noun

None are expensive — all four live in the prompt-construction layer, which is a day of work, not a week. But **1 and 2 are correctness requirements, not polish.** Without them the product fails on exactly the people you most need it for.
