#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

// 1. Hero & visual genre card assets check
const heroPath = path.join(root, 'assets', 'readme-hero.webp');
assert.ok(fs.existsSync(heroPath) && fs.statSync(heroPath).size > 1000, 'Missing or empty assets/readme-hero.webp');

const genreAssets = ['pop', 'citypop', 'indie', 'lofi', 'electronic', 'ost'];
for (const slug of genreAssets) {
  const gp = path.join(root, 'assets', 'genres', `${slug}.webp`);
  assert.ok(fs.existsSync(gp) && fs.statSync(gp).size > 1000, `Missing or empty assets/genres/${slug}.webp`);
}
const readmeText = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
for (const slug of genreAssets) {
  assert.ok(readmeText.includes(`./assets/genres/${slug}.webp`), `README.md missing visual genre card ./assets/genres/${slug}.webp`);
}
assert.ok(readmeText.includes('<table>') && (readmeText.match(/<td width="33\.3%"/g) || []).length === 6, 'README.md must render 6 3-column genre cards');

// 2. Load datasets
const prompts = JSON.parse(fs.readFileSync(path.join(root, 'data', 'prompts.json'), 'utf8'));
assert.ok(Array.isArray(prompts) && prompts.length >= 24 && prompts.length <= 40, `Expected 24-40 prompts, got ${prompts.length}`);

const jsonlLines = fs
  .readFileSync(path.join(root, 'data', 'prompts.jsonl'), 'utf8')
  .trim()
  .split('\n');
assert.equal(jsonlLines.length, prompts.length, 'prompts.jsonl line count must match prompts.json');

const csvText = fs.readFileSync(path.join(root, 'data', 'prompts.csv'), 'utf8');
assert.ok(csvText.startsWith('id,slug,title,category,'), 'prompts.csv header mismatch');

// 3. Validate each prompt schema & Lyria 4 contract rules
const seenIds = new Set();
const seenSlugs = new Set();
const allowedActions = new Set(['generate', 'extend', 'replace_section', 'cover', 'upload', 'lyrics', 'upload+extend']);

for (const p of prompts) {
  assert.ok(p.id && !seenIds.has(p.id), `Duplicate or missing id: ${p.id}`);
  assert.ok(p.slug && !seenSlugs.has(p.slug), `Duplicate or missing slug: ${p.slug}`);
  seenIds.add(p.id);
  seenSlugs.add(p.slug);

  assert.ok(allowedActions.has(p.action), `Invalid action "${p.action}" in ${p.slug}`);
  assert.ok(typeof p.prompt === 'string' && p.prompt.length >= 10 && p.prompt.length <= 5000, `Invalid prompt in ${p.slug}`);

  if (p.bpm !== null && p.bpm !== undefined) {
    assert.ok(Number.isInteger(p.bpm) && p.bpm >= 1 && p.bpm <= 300, `Invalid bpm in ${p.slug}`);
  }

  const individualFile = path.join(root, 'prompts', `${p.slug}.json`);
  assert.ok(fs.existsSync(individualFile), `Missing prompts/${p.slug}.json`);

  const payload = p.api_payload;
  if (p.action === 'generate') {
    assert.equal(payload.model, 'lyria-4');
    assert.equal(payload.action, 'generate');
    assert.equal(payload.duration, undefined, `FORBIDDEN duration on lyria-4 generate in ${p.slug}`);
  } else if (p.action === 'extend') {
    assert.equal(payload.action, 'extend');
    assert.ok(typeof payload.continue_at === 'number' && payload.continue_at >= 0);
    if (payload.duration !== undefined) assert.ok(payload.duration <= 164, `extend duration > 164 in ${p.slug}`);
  } else if (p.action === 'replace_section') {
    assert.equal(payload.action, 'replace_section');
    assert.ok(payload.section_end > payload.section_start, `section_end <= section_start in ${p.slug}`);
  } else if (p.action === 'cover') {
    assert.equal(payload.model, 'lyria-4');
    assert.equal(payload.action, 'cover');
    if (payload.strength !== undefined) assert.ok(payload.strength >= 0 && payload.strength <= 1);
  } else if (p.action === 'upload+extend') {
    assert.equal(payload.step_1_upload.action, 'upload');
    assert.ok(
      payload.step_1_upload.audio_url.startsWith('https://') ||
        payload.step_1_upload.audio_url === '<YOUR_PUBLIC_INSTRUMENTAL_HTTPS_URL>',
    );
    assert.equal(payload.step_2_extend.action, 'extend');
  }
}

// 4. URL whitelist check across repo files
const allowedBeatapiUrls = new Set([
  'https://beatapi.io/lyria-api',
  'https://docs.beatapi.io/audio-api/lyria',
  'https://docs.beatapi.io/audio-api',
  'https://docs.beatapi.io/quick-guide',
  'https://beatapi.io/pricing',
  'https://beatapi.io/dashboard/apikeys',
  'https://api.beatapi.io/v1/audios/tasks',
  'https://api.beatapi.io/v1/tasks/{task_id}',
]);

const textFiles = [
  path.join(root, 'README.md'),
  path.join(root, 'data', 'prompts.json'),
  path.join(root, 'data', 'prompts.jsonl'),
  path.join(root, 'data', 'prompts.csv'),
];

for (const file of textFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const urls = content.match(/https:\/\/[a-z0-9.-]*beatapi\.io[^\s)"'`<>]*/g) || [];
  for (const rawUrl of urls) {
    const clean = rawUrl.replace(/[.,;]+$/, '');
    const base = clean.split('?')[0];
    assert.ok(allowedBeatapiUrls.has(base), `Unapproved BeatAPI URL "${clean}" in ${file}`);
  }
}

console.log(`Validated ${prompts.length} Lyria 4 prompts, JSON/CSV/JSONL datasets, hero asset, contract rules, and links.`);
