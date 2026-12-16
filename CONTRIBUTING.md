# Contributing

1. Add new Lyria 4 music prompt entries to `data/prompts.json`.
2. Never include `duration` in a `lyria-4` `generate` payload.
3. Rebuild derived datasets and README, then run validation:
   ```bash
   node scripts/build-and-export.mjs
   node scripts/validate.mjs
   ```
