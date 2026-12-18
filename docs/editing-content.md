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
   `note` (caution/note).

```ts
{ t: 'p', text: { en: 'English sentence.', fa: 'جمله فارسی.' } },
{ t: 'key', text: { en: '...', fa: '...' } },
```

## Farsi conventions (course standard)

- Formal-educational tone, addressed to the learner.
- **Specialized terms stay in English** inside Farsi text: `Language Model`, `model`,
  `token`, `chunk`, `prompt`, `context`, `chatbot`, `agent`, `environment`, `loop`,
  `simulated thinking`, `Train of thought`, `Generative AI`, `attention`, `sandbox`,
  `hallucination`, `Large language model (LLM)`. Keep `هوش مصنوعی` (AI) and everyday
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

## Quiz / misconceptions

- Each chapter's `check` is one question: `q`, `options` (4, same order in both
  languages!), `answer` (index), `explain`.
- Final quiz: `src/content/assessments.ts` → `finalQuiz` (8 questions, `id` for
  retry bookkeeping). Misconception flip cards live in the same file →
  `misconceptions`.

## Adding or reordering chapters

1. Create `src/content/chN-<slug>.ts` exporting a `Chapter`
   (see `src/data/types.ts` for the shape).
2. Register it in `src/content/index.ts` — array order **is** the navigation
   order and the prev/next order. Set `meta.num` (1..7; `0` = welcome).
3. Pick its explainers from `meta.animations` (`'A'`…'H'`, `'roadmap'`,
   `'misconceptions'`). New animation components are registered in
   `src/animations/Renderer.tsx`.

## Editing animation data

Shared bilingual animation content (timeline eras, sentences, districts,
inspection points) is in `src/animations/data.ts`. Button labels and captions
are in `src/i18n/ui.ts` under `anim.*`.

## Verification before you push

```bash
npm run typecheck   # must pass
npm run build       # must produce dist/
npm run preview     # click through both languages
```
