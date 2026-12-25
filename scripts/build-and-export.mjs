#!/usr/bin/env node
/**
 * Builds derived dataset artifacts (data/prompts.jsonl, data/prompts.csv, prompts/<slug>.json)
 * and renders the minimalist README.md from the single source of truth data/prompts.json.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const promptsPath = path.join(root, 'data', 'prompts.json');
const prompts = JSON.parse(fs.readFileSync(promptsPath, 'utf8'));

// 1. Export data/prompts.jsonl (Hugging Face Dataset ready)
const jsonl = prompts.map((p) => JSON.stringify(p)).join('\n') + '\n';
fs.writeFileSync(path.join(root, 'data', 'prompts.jsonl'), jsonl, 'utf8');

// 2. Export data/prompts.csv (RFC4180)
const csvEscape = (val) => {
  const s = val === null || val === undefined ? '' : String(val);
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
};
const csvHeaders = [
  'id',
  'slug',
  'title',
  'category',
  'category_label',
  'language',
  'genre',
  'bpm',
  'action',
  'section_tags',
  'prompt',
  'lyrics',
  'api_payload_json',
  'notes',
];
const csvRows = [
  csvHeaders.join(','),
  ...prompts.map((p) =>
    [
      p.id,
      p.slug,
      p.title,
      p.category,
      p.category_label,
      p.language,
      p.genre,
      p.bpm ?? '',
      p.action,
      (p.section_tags || []).join(' '),
      p.prompt,
      p.lyrics || '',
      JSON.stringify(p.api_payload),
      p.notes || '',
    ]
      .map(csvEscape)
      .join(','),
  ),
];
fs.writeFileSync(path.join(root, 'data', 'prompts.csv'), csvRows.join('\n') + '\n', 'utf8');

// 3. Export per-prompt JSON files in prompts/<slug>.json
const promptsDir = path.join(root, 'prompts');
fs.mkdirSync(promptsDir, { recursive: true });
for (const file of fs.readdirSync(promptsDir)) {
  if (file.endsWith('.json')) fs.unlinkSync(path.join(promptsDir, file));
}
for (const p of prompts) {
  fs.writeFileSync(path.join(promptsDir, `${p.slug}.json`), JSON.stringify(p, null, 2) + '\n', 'utf8');
}

// 4. Render minimalist README.md (Hero + Title + 2-sentence intro + 1-line nav + category anchors -> straight into prompt cards; API/pricing reference collapsed in <details> at bottom)
const categories = [];
const byCategory = new Map();
for (const p of prompts) {
  if (!byCategory.has(p.category)) {
    byCategory.set(p.category, { slug: p.category, label: p.category_label, items: [] });
    categories.push(byCategory.get(p.category));
  }
  byCategory.get(p.category).items.push(p);
}

const anchorId = (label) =>
  label
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/ /g, '-');

const categoryAnchors = categories.map((c) => `[${c.label}](#${anchorId(c.label)})`).join(' · ');

const utm = 'utm_source=github&utm_medium=referral&utm_campaign=awesome-lyria-4-prompts';
const lyriaApiUtm = `https://beatapi.io/lyria-api?${utm}`;

const genreCards = [
  { slug: 'pop-mandopop', img: './assets/genres/pop.webp', alt: 'Pop & Mandopop' },
  { slug: 'jpop-kpop-citypop', img: './assets/genres/citypop.webp', alt: 'J-Pop, K-Pop & City Pop' },
  { slug: 'indie-folk-acoustic', img: './assets/genres/indie.webp', alt: 'Indie, Folk & Acoustic' },
  { slug: 'rnb-soul-lofi', img: './assets/genres/lofi.webp', alt: 'R&B, Soul & Lo-Fi' },
  { slug: 'electronic-synthwave-club', img: './assets/genres/electronic.webp', alt: 'Electronic, Synthwave & Club' },
  { slug: 'rock-cinematic-ost', img: './assets/genres/ost.webp', alt: 'Rock, Cinematic & Game OST' },
];

const lines = [];
lines.push('<p align="center">');
lines.push(`  <a href="${lyriaApiUtm}">`);
lines.push('    <img src="./assets/readme-hero.webp" alt="Lyria 4 Prompts Gallery by BeatAPI" width="100%" />');
lines.push('  </a>');
lines.push('</p>');
lines.push('');
lines.push('# Awesome Lyria 4 Prompts');
lines.push('');
lines.push(
  `Curated **Lyria 4 API** song prompts, multilingual lyric blueprints, genre-switching covers, and studio workflows ready to run on [BeatAPI Audio API](${lyriaApiUtm}). Every recipe includes genre, BPM, section tags, copy-ready \`prompt\` + \`lyrics\`, and a contract-validated JSON payload (\`data/prompts.json\`, \`data/prompts.csv\`, \`data/prompts.jsonl\`).`,
);
lines.push('');
lines.push(
  `**[Lyria 4 API](${lyriaApiUtm})** · **[API Docs](https://beatapi.io/docs/audio-api/lyria)** · **[Pricing](https://beatapi.io/pricing?${utm})** · **[API Client](https://github.com/BeatAPI/lyria-4-api)** · **[MCP Server](https://github.com/BeatAPI/lyria-4-mcp)** · **[n8n Node](https://github.com/BeatAPI/n8n-nodes-lyria-4)**`,
);
lines.push('');
lines.push(`**Categories:** ${categoryAnchors}`);
lines.push('');
lines.push('## Visual Genre Showcase');
lines.push('');
lines.push('<table>');
for (let r = 0; r < genreCards.length; r += 3) {
  lines.push('  <tr>');
  for (const card of genreCards.slice(r, r + 3)) {
    const cat = byCategory.get(card.slug);
    const anchor = anchorId(cat.label);
    const bpms = cat.items.map((x) => x.bpm).filter((x) => typeof x === 'number');
    const bpmText = bpms.length ? `${Math.min(...bpms)}–${Math.max(...bpms)} BPM` : 'Multi-tempo';
    lines.push('    <td width="33.3%" valign="top">');
    lines.push(`      <a href="#${anchor}"><img src="${card.img}" alt="${card.alt}" width="100%" /></a><br />`);
    lines.push(`      <strong><a href="#${anchor}">${cat.label}</a></strong><br />`);
    lines.push(`      <sub>${cat.items.length} recipes · ${bpmText}</sub><br />`);
    lines.push(`      <sub><a href="#${anchor}">Jump to prompts</a> · <a href="${lyriaApiUtm}">Run on API</a></sub>`);
    lines.push('    </td>');
  }
  lines.push('  </tr>');
}
lines.push('</table>');
lines.push('');

let index = 1;
for (const cat of categories) {
  lines.push(`## ${cat.label}`);
  lines.push('');
  for (const p of cat.items) {
    const meta = [
      `**Action:** \`${p.action}\``,
      `**Genre:** ${p.genre}`,
      `**Language:** ${p.language}`,
      p.bpm ? `**BPM:** ${p.bpm}` : null,
      `**Tags:** \`${(p.section_tags || []).join(' ')}\``,
    ]
      .filter(Boolean)
      .join(' · ');

    lines.push(`### ${index}. ${p.title}`);
    lines.push('');
    lines.push(meta);
    lines.push('');
    lines.push('```text');
    lines.push(p.prompt);
    lines.push('```');
    lines.push('');
    if (p.lyrics) {
      lines.push('<details>');
      lines.push('<summary><strong>Lyrics &amp; BeatAPI JSON Payload</strong></summary>');
      lines.push('');
      lines.push('```text');
      lines.push(p.lyrics);
      lines.push('```');
      lines.push('');
      lines.push('```json');
      lines.push(JSON.stringify(p.api_payload, null, 2));
      lines.push('```');
      lines.push('');
      lines.push('</details>');
    } else {
      lines.push('<details>');
      lines.push('<summary><strong>BeatAPI JSON Payload</strong></summary>');
      lines.push('');
      lines.push('```json');
      lines.push(JSON.stringify(p.api_payload, null, 2));
      lines.push('```');
      lines.push('');
      lines.push('</details>');
    }
    if (p.notes) {
      lines.push('');
      lines.push(`> ${p.notes}`);
    }
    lines.push('');
    lines.push('---');
    lines.push('');
    index += 1;
  }
}

lines.push('<details>');
lines.push('<summary><strong>Lyria 4 API Quick Reference, Pricing, CLI &amp; MCP Setup</strong></summary>');
lines.push('');
lines.push('### Endpoint & Route');
lines.push('');
lines.push('- **Create Task:** `POST https://api.beatapi.io/v1/audios/tasks` (alias `/v1/audios/generations`)');
lines.push('- **Poll Result:** `GET https://api.beatapi.io/v1/tasks/{task_id}`');
lines.push('- **Models:** `lyria-4` (default), `lyria-3.5`, `lyria-3-pro` (Beta / third-party route on BeatAPI Audio API; failed tasks are not billed)');
lines.push('- **Output:** 48 kHz stereo M4A (`output.url` / `tracks[0].audio_url`) + WAV + cover art (`tracks[0].image_url`) + sung lyrics (`tracks[0].lyrics`) + `tracks[0].duration`');
lines.push('- **Important Rule:** Do **not** pass `duration` on `lyria-4` `generate` (Lyria 4 plans sections and 1–3 min song length itself and returns HTTP 400 if `duration` is sent).');
lines.push('');
lines.push('### Flat Per-Call Pricing (USD)');
lines.push('');
lines.push('| Action | `lyria-4` | `lyria-3.5` / `lyria-3-pro` | Notes |');
lines.push('| --- | --- | --- | --- |');
lines.push('| `generate` | $0.08 | $0.07 | `prompt` and/or `lyrics`, optional `title`, `bpm` (1–300), `seed` |');
lines.push('| `extend` | $0.08 | $0.07 | `source_task_id`, `prompt`, `continue_at`, optional `duration` (max 164s) |');
lines.push('| `replace_section` | $0.08 | $0.07 | `source_task_id`, `section_start`, `section_end`, `prompt` |');
lines.push('| `cover` | $0.08 | — | Lyria 4 exclusive: switch genre or translate lyrics on the same melody (`strength` 0–1) |');
lines.push('| `upload` | $0.01 | — | Lyria 4 exclusive: public HTTPS instrumental only (no vocals yet) |');
lines.push('| `lyrics` | $0.02 | $0.02 | Returns `{lyrics, style}` with no audio |');
lines.push('');
lines.push('### Run Any Prompt via cURL');
lines.push('');
lines.push('```bash');
lines.push('jq .api_payload prompts/mandopop-orange-coast-summer.json | curl https://api.beatapi.io/v1/audios/tasks \\');
lines.push('  -H "Authorization: Bearer $BEATAPI_API_KEY" \\');
lines.push('  -H "Content-Type: application/json" \\');
lines.push('  -H "Idempotency-Key: lyria-prompt-001" \\');
lines.push('  -d @-');
lines.push('```');
lines.push('');
lines.push('### Lyrics-First Two-Step Example (`$0.02` + `$0.08`)');
lines.push('');
lines.push('```json');
lines.push(
  JSON.stringify(
    {
      model: 'lyria-4',
      action: 'lyrics',
      prompt: 'A Mandarin pop song about a summer day by the sea',
    },
    null,
    2,
  ),
);
lines.push('```');
lines.push('');
lines.push('### Official Ecosystem & Links');
lines.push('');
lines.push('- **Lyria 4 API:** https://beatapi.io/lyria-api');
lines.push('- **Audio API Docs:** https://beatapi.io/docs/audio-api/lyria · https://beatapi.io/docs/audio-api');
lines.push('- **Pricing & API Keys:** https://beatapi.io/pricing · https://beatapi.io/dashboard/apikeys');
lines.push('- **Quickstart Guide:** https://beatapi.io/docs/quick-guide');
lines.push('- **Local MCP Server (`@beatapi/lyria-4-mcp`):** https://github.com/BeatAPI/lyria-4-mcp');
lines.push('- **Python / Node / TypeScript / cURL Starter Kit:** https://github.com/BeatAPI/lyria-4-api');
lines.push('- **n8n Node + Native HTTP Workflow:** https://github.com/BeatAPI/n8n-nodes-lyria-4');
lines.push('- **Dataset Files:** [`data/prompts.json`](data/prompts.json) · [`data/prompts.csv`](data/prompts.csv) · [`data/prompts.jsonl`](data/prompts.jsonl)');
lines.push('');
lines.push('</details>');
lines.push('');
lines.push('## License');
lines.push('');
lines.push('MIT — see [LICENSE](LICENSE).');
lines.push('');

fs.writeFileSync(path.join(root, 'README.md'), lines.join('\n'), 'utf8');
console.log(`Generated ${prompts.length} prompt files, JSONL, CSV, and minimalist README.md.`);
