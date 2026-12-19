# Agentic AI — Interactive Intro (AGENTS/اینترو تعاملی)

A bilingual (English + فارسی) interactive textbook for a 2-hour introductory course on Agentic AI.
Static site, deployable to **GitHub Pages**, with 2D (SVG/CSS/React) and 3D (Three.js) animations.

## Requirements

- Node.js 20+ (developed on Node 26 / npm 12)
- No backend, no paid services, no API keys

## Commands

```bash
npm install          # install dependencies
npm run dev          # local dev server with hot reload
npm run typecheck    # TypeScript check (no emit) — run before committing
npm run build        # typecheck + production build into dist/
npm run smoke        # bilingual content/glossary/answer-key checks
npm run preview      # serve the built dist/ locally (verify base path + hash routes)
```

## Deploying (GitHub Pages)

1. Push this repo to GitHub (default branch `main` or `master`).
2. Repo → **Settings → Pages → Source: GitHub Actions**.
3. The workflow `.github/workflows/deploy.yml` builds and deploys on every push.
   It computes the Vite `base` path automatically (`/<repo>/` for project pages,
   `/` for `*.github.io` repos), so asset URLs work regardless of repo name.
4. Routing is **hash-based** (`#/ch/language`) — no server rewrites needed.

## Project layout

```
src/
  content/         ← ALL course text lives here (bilingual, one file per chapter)
    index.ts         chapter order + exports (navigation order = source of truth)
    glossary.ts      glossary terms (referenced from text via {{term-id}})
    assessments.ts   6 misconception cards + 8-question final quiz
    examples.ts      6-item classify strip on the "What is AI?" chapter
    exitTicket.ts    three finish-the-sentence prompts on the recap chapter
  animations/      ← the 10 interactive explainers (2D + 3D) and their shared data.ts
  components/      chapter template, quizzes (+ scenario), classify strip, exit ticket, glossary tooltips
  pages/           glossary + progress pages
  i18n/            language + theme context, UI string dictionary (ui.ts)
  state/           localStorage progress store
docs/
  editing-content.md   ← how to edit/add/translate content
  instructor-notes.md  ← 2-hour classroom run sheet, live demos, discussion prompts
```

Every chapter follows one template: objectives → content blocks (including the
Key idea callout) → interactive explainer(s) → check-your-understanding question
+ applied scenario. The recap chapter adds misconception cards and the final
quiz before the check, plus an exit ticket after it; the “What is AI?” chapter
adds the quick-classify strip after its explainers.

The **2-hour** figure is classroom teaching time (instructor-led); see
[docs/instructor-notes.md](docs/instructor-notes.md) for the run sheet.

## Editing content

See [docs/editing-content.md](docs/editing-content.md).

## Accessibility & motion

- Semantic HTML, skip link, keyboard-reachable controls, `aria-live` quiz feedback.
- `prefers-reduced-motion` is honored: animations become step-by-step, and both
  3D scenes fall back to static 2D views (also used on low-memory/no-WebGL devices).
- Diagram frames stay `direction: ltr`; Persian prose renders RTL via `html[dir=rtl]`.
