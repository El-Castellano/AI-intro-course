# How to edit content

All learner-facing text lives in **`src/content/`** (chapters, glossary, quiz) and
**`src/i18n/ui.ts`** (interface strings). You should not need to touch components
to change words.

## Editing an existing chapter

1. Open the chapter file, e.g. `src/content/ch3-language.ts`.
2. Every piece of text is a `Bi` object: `{ en: '...', fa: '...' }`.
   Change **both** languages in the same object.
3. Blocks are typed: `p` (paragraph), `h` (subheading), `ul` (list), `key`
   (Key idea callout), `analogy` (must stay clearly marked as an analogy),
   `note` (caution/note), `table` (first cell of each row is the row header).

```ts
{ t: 'p', text: { en: 'English sentence.', fa: 'جمله فارسی.' } },
{ t: 'key', text: { en: '...', fa: '...' } },
{ t: 'table',
  head: [{ en: 'Mode', fa: 'حالت' }, { en: 'What is added', fa: 'چه چیزی اضافه می‌شود' }],
  rows: [[{ en: 'Reactive agent', fa: 'agent واکنشی' }, { en: '...', fa: '...' }]],
},
```

Tables keep the same number of rows and cells (and the same order) in both
languages; cells may contain `{{glossary-id}}` links.

## Farsi conventions (course standard)

- Formal-educational tone, addressed to the learner.
- **Specialized terms stay in English** inside Farsi text: `Language Model`, `model`,
  `token`, `chunk`, `prompt`, `context`, `chatbot`, `agent`, `environment`, `loop`,
  `simulated thinking`, `Train of thought`, `Generative AI`, `attention`,
  `hallucination`, `Training`, `inference`, `Large language model (LLM)`. Keep `هوش مصنوعی` (AI) and everyday
  vocabulary in Farsi.
- Persian numerals in prose (۰۱۲۳۴۵۶۷۸۹): «۲ ساعته», «۴۱ درصد».
- Diagram/animation internals keep Latin digits and `direction: ltr`.
- Do not translate technical anchors (LLM, MCP, Python, C++) — keep them in Latin.
- Attach Persian suffixes to Latin words with a ZWNJ (U+200C): `agent‌ها`, `model‌ای`.

## Glossary links in text

Wrap a glossary id in double braces; it becomes an inline tooltip:

```ts
text: 'An {{agent}} observes its {{environment}}.'
```

Ids must exist in `src/content/glossary.ts`. To add a term, append an entry there
(`term` + `def`, both languages).

## Quiz / misconceptions / scenario

- Each chapter's `check` is one question: `q`, `options` (4, same order in both
  languages!), `answer` (index), `explain`. **Vary `answer` across questions** —
  do not keep the correct option at the same index.
- Each chapter also has an optional `scenario`: an applied question with the
  same shape. The chapter check is marked complete when both the `check` and the
  `scenario` are solved. It renders under “Apply it — scenario”.
- Final quiz: `src/content/assessments.ts` → `finalQuiz` (8 questions, `id` for
  retry bookkeeping). Misconception flip cards live in the same file →
  `misconceptions` (currently 6 cards).
- Quick-classify strip: `src/content/examples.ts` (items + category + why).
- Exit ticket: `src/content/exitTicket.ts` (three prompts + model answers).
- Interface labels for all of the above live in `src/i18n/ui.ts`
  (`scenarioTitle`, `examples.*`, `exitReveal`, `exitHide`).
- **Persistence:** only chapter completion (check + scenario solved), first-try
  quiz best score, flipped misconceptions, and visited chapters are stored in
  `localStorage` (`ai-course-progress`). In-progress check/quiz answers and
  exit-ticket reveals reset on reload by design.

## Instructor-facing material

`docs/instructor-notes.md` holds the 2-hour classroom run sheet (timings, live
demos, discussion prompts). Update it when chapter minutes change.

## Adding or reordering chapters

1. Create `src/content/chN-<slug>.ts` exporting a `Chapter`
   (see `src/data/types.ts` for the shape).
2. Register it in `src/content/index.ts` — array order **is** the navigation
   order and the prev/next order. Set `meta.num` (1..7; `0` = welcome).
3. Pick its explainers from `meta.animations` (`'A'`…'I'`, `'roadmap'`,
   `'misconceptions'`). New animation components are registered in
   `src/animations/Renderer.tsx`.

## Editing animation data

Shared bilingual animation content (timeline eras, sentences, districts,
inspection points, training scatter dots and the inference path) is in
`src/animations/data.ts`. Button labels and captions
are in `src/i18n/ui.ts` under `anim.*`.

## Verification before you push

```bash
npm run typecheck   # must pass
npm run build       # must produce dist/
npm run smoke       # bilingual parity, answer keys, glossary coverage
npm run preview     # click through both languages
```
