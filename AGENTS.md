# AGENTS.md

## What this is

A bilingual (English + Farsi) interactive textbook for a 2-hour intro course on
**Agentic AI**, deployed as a static site to **GitHub Pages**. No backend, no API keys.

Stack: **Vite + React 19 + TypeScript + Three.js**, hash-based routing (`#/ch/<id>`),
state in `localStorage`. Deps are intentionally minimal — do not add UI/CSS/i18n
frameworks without asking.

## Commands

```bash
npm run typecheck   # tsc --noEmit — must pass before committing
npm run build       # typecheck + vite build → dist/ (must stay green)
npm run dev         # dev server
npm run preview     # serve dist/ locally (use to verify base path + hash routes)
```

`npm install-scripts approve esbuild` may be needed after a fresh install on this
machine (npm blocks esbuild's postinstall by default).

## Where content lives (edit here, not in components)

- `src/content/ch*-*.ts` — one file per chapter, all text as `{ en, fa }` pairs.
  **Array order in `src/content/index.ts` is navigation order.**
- `src/content/glossary.ts` — terms; link from text with `{{term-id}}` markup.
- `src/content/assessments.ts` — misconception cards + 8-question final quiz.
- `src/content/examples.ts` — classify strip on the “What is AI?” chapter.
- `src/content/exitTicket.ts` — three finish-the-sentence prompts on the recap chapter.
- `src/i18n/ui.ts` — every UI string and animation label (both languages).
- `src/animations/data.ts` — bilingual data inside animations (timeline eras, etc.).
- Guides: `docs/editing-content.md`, `docs/instructor-notes.md` (2-hour run sheet).

## Conventions that differ from defaults (easy to get wrong)

- **Every string must exist in both `en` and `fa`.** Option arrays must stay the
  same length/order in both languages (index = answer key) — for `check`,
  `scenario`, and the final quiz. Vary the correct answer index across questions.
- Block types: `p`, `h`, `ul`, `key`, `analogy`, `note`, `table` (cells as `Bi`,
  same rows/cells in both languages; first cell = row header).
- Farsi: formal-educational tone, **Persian numerals in prose** (۰۱۲۳); diagram
  internals keep Latin digits. **Specialized terms stay in English inside Farsi text**
  (Language Model, model, token, chunk, prompt, context, chatbot, agent, environment,
  loop, simulated thinking, Train of thought, Generative AI, attention, sandbox);
  `هوش مصنوعی` (AI) and everyday words stay Farsi. Attach suffixes with ZWNJ (`agent‌ها`).
- Diagram frames are forced `direction: ltr` (`.viz-frame`); Persian text inside
  uses `unicode-bidi: plaintext`. Do not "fix" this by flipping diagrams per locale.
- Chapter template is fixed: objectives → blocks → animation(s) → recap-only final
  quiz (before the check) → check question + applied `scenario` (both must be
  solved to mark the chapter) → recap-only exit ticket → prev/next nav; Ch. 2
  also renders the classify strip after its animations. Each chapter declares its
  explainers in `meta.animations`; registration happens in
  `src/animations/Renderer.tsx`.
- 3D components (Three.js) must check `useLowPower3D()` and ship a static 2D
  fallback; all animations must respect `useReducedMotion()`. New animations need
  both.
- Scope guard: **no** Logistics-of-AI content (person/company/nation, datacenter,
  power/compute), no LLM math/tokenization depth, no derivations — by design.

## Deploy

`.github/workflows/deploy.yml` builds and deploys on push to `main`/`master`
(Pages source must be set to "GitHub Actions"). It computes `VITE_BASE` from the
repo name automatically; hash routing means no server rewrites. Keep `base`
handling in `vite.config.ts` intact.

## Verify after changes

`npm run typecheck && npm run build`, then click through both languages in
`npm run preview` (RTL + 3D scenes are the usual breakage points).
