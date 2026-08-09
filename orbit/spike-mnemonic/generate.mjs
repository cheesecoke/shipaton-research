#!/usr/bin/env node
// Stage-2 of the Orbit mnemonic spike: render the mnemonic concepts in cases.json.
//
//   OPENAI_API_KEY=sk-... node generate.mjs
//   OPENAI_API_KEY=sk-... IMAGE_MODEL=gpt-image-1-mini node generate.mjs
//
// Writes PNGs to ./out/ plus an index.html contact sheet for the recall test.
// No dependencies. Node 18+ (needs global fetch).

import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const OUT = join(HERE, 'out')

const API_KEY = process.env.OPENAI_API_KEY
const MODEL = process.env.IMAGE_MODEL ?? 'gpt-image-1-mini'
const SIZE = process.env.IMAGE_SIZE ?? '1024x1024'

if (!API_KEY) {
  console.error('Set OPENAI_API_KEY. Verify IMAGE_MODEL against current model names before trusting the cost estimate.')
  process.exit(1)
}

// Style is deliberately fixed. A consistent visual language is itself a memory
// aid — varying art direction per person adds noise to the encoding.
const STYLE =
  'Vivid storybook illustration, single clear subject, bold simple shapes, ' +
  'high contrast, plain uncluttered background, no text or lettering anywhere.'

async function generate({ id, person, generated }) {
  const res = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${API_KEY}` },
    body: JSON.stringify({ model: MODEL, prompt: `${generated} ${STYLE}`, size: SIZE, n: 1 }),
  })

  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`)

  const { data } = await res.json()
  const [img] = data

  // The API returns b64_json or a url depending on model and account settings.
  const bytes = img.b64_json
    ? Buffer.from(img.b64_json, 'base64')
    : Buffer.from(await (await fetch(img.url)).arrayBuffer())

  const file = `${String(id).padStart(2, '0')}.png`
  await writeFile(join(OUT, file), bytes)
  console.log(`  ${file}  ${person}`)
  return file
}

const { cases } = JSON.parse(await readFile(join(HERE, 'cases.json'), 'utf8'))
await mkdir(OUT, { recursive: true })

console.log(`Generating ${cases.length} images with ${MODEL}...`)
const results = []
for (const c of cases) {
  try {
    results.push({ ...c, file: await generate(c) })
  } catch (err) {
    console.error(`  FAILED id=${c.id}: ${err.message}`)
    results.push({ ...c, file: null, error: err.message })
  }
}

// Contact sheet with names hidden — this is the actual recall test surface.
// Click a card to reveal. Do not reveal while scoring.
const cards = results
  .map(
    (r) => `<figure>
  ${r.file ? `<img src="${r.file}" alt="">` : `<div class="err">${r.error ?? 'no image'}</div>`}
  <figcaption><button onclick="this.nextElementSibling.hidden=!this.nextElementSibling.hidden">reveal</button>
  <div hidden><b>${r.person}</b><br><small>${r.decode}</small></div></figcaption>
</figure>`,
  )
  .join('\n')

await writeFile(
  join(OUT, 'index.html'),
  `<!doctype html><meta charset=utf-8><title>Orbit mnemonic spike</title>
<style>
 body{font:16px/1.5 system-ui;margin:2rem;max-width:1100px}
 .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:1.5rem}
 figure{margin:0}img{width:100%;border-radius:12px;display:block}
 .err{padding:2rem;background:#fee;border-radius:12px;color:#900;font-size:.85rem}
 figcaption{margin-top:.5rem}button{font:inherit;font-size:.85rem}
</style>
<h1>Orbit mnemonic spike</h1>
<p>Look at these tomorrow, not today. For each: say the name out loud <em>before</em> revealing.
Score <b>hit</b> (full name), <b>partial</b> (one name), or <b>miss</b>.</p>
<div class=grid>${cards}</div>`,
)

const ok = results.filter((r) => r.file).length
console.log(`\n${ok}/${results.length} generated → ${join(OUT, 'index.html')}`)
console.log('Do not look at them today. Score tomorrow.')
