import type { GlossaryEntry } from '../data/types'

/**
 * Bilingual glossary. IDs are referenced from content with {{id}} markup.
 * Farsi convention: specialized nouns (model, agent, token, context, loop, …)
 * stay in English; هوش مصنوعی (AI) and everyday vocabulary stay in Farsi.
 */
export const glossary: GlossaryEntry[] = [
  {
    id: 'ai',
    term: { en: 'Artificial intelligence (AI)', fa: 'هوش مصنوعی (AI)' },
    def: {
      en: 'The scientific and engineering field of making machines perform tasks that traditionally required intelligence: searching, planning, recognizing patterns, learning from data, and deciding.',
      fa: 'حوزه علمی و مهندسی ساخت ماشینی برای انجام وظایفی که سنتاً به هوش نیاز داشتند: جست‌وجو، برنامه‌ریزی، الگوشناسی، تصمیم‌گیری.',
    },
  },
  {
    id: 'deterministic',
    term: { en: 'Deterministic system', fa: 'سامانه قطعی' },
    def: {
      en: 'A system with fixed rules: the same input always produces the same output. Accurate and repeatable, but it does not learn.',
      fa: 'سامانه‌ای با قواعد ثابت: همان ورودی همیشه همان خروجی را می‌دهد. دقیق و تکرارپذیر است، اما چیزی نمی‌آموزد.',
    },
  },
  {
    id: 'scientific-ai',
    term: { en: 'Scientific / computational AI', fa: 'هوش مصنوعی علمی / محاسباتی' },
    def: {
      en: 'The classical AI field: search, optimization, planning, and pattern recognition — including systems that never generate text.',
      fa: 'حوزه کلاسیک هوش مصنوعی: جست‌وجو، بهینه‌سازی، برنامه‌ریزی و الگوشناسی — از جمله سامانه‌هایی که هرگز متن تولید نمی‌کنند.',
    },
  },
  {
    id: 'generative-ai',
    term: { en: 'Generative AI', fa: 'Generative AI' },
    def: {
      en: 'Systems that create new outputs — text, images, code — from patterns learned during training. What most people mean by “AI”.',
      fa: 'سامانه‌هایی که خروجی‌های نو — متن، تصویر، کد — از الگوهای آموخته‌شده در دوره آموزش می‌سازند. همان چیزی که بیشتر مردم با «هوش مصنوعی» منظور می‌کنند.',
    },
  },
  {
    id: 'llm',
    term: { en: 'Large language model (LLM)', fa: 'Large language model (LLM)' },
    def: {
      en: 'A model trained on huge amounts of text that predicts a likely next chunk of text given a context. The engine inside chatbots and agents.',
      fa: 'یک Language Model که روی حجم عظیمی از متن آموزش دیده و با دادن یک context، chunk بعدی محتمل را پیش‌بینی می‌کند — موتور درون chatbot‌ها و agent‌ها.',
    },
  },
  {
    id: 'token',
    term: { en: 'Token (chunk)', fa: 'Token (chunk)' },
    def: {
      en: 'A piece of text the model works with — roughly a word or a word-part. This course treats tokens simply as “chunks”.',
      fa: 'تکه‌ای از متن که model با آن کار می‌کند — تقریباً یک واژه یا بخشی از واژه. در این دوره token‌ها همان «chunk» تلقی می‌شوند.',
    },
  },
  {
    id: 'context',
    term: { en: 'Context', fa: 'Context' },
    def: {
      en: 'Everything the model sees so far when making its next prediction — the text you sent, plus anything already generated.',
      fa: 'هر آنچه model هنگام پیش‌بینی بعدی می‌بیند — متنی که فرستاده‌اید به‌علاوه هر آنچه تاکنون تولید شده.',
    },
  },
  {
    id: 'next-token',
    term: { en: 'Next-token prediction', fa: 'Next-token prediction' },
    def: {
      en: 'The core loop of a language model: score likely next chunks from the context, pick one, append it, repeat.',
      fa: 'یک Language Model این‌گونه کار می‌کند: امتیازدهی به chunk‌های بعدی محتمل از context، انتخاب یکی، افزودن آن، و تکرار.',
    },
  },
  {
    id: 'attention',
    term: { en: 'Attention (conceptual)', fa: 'Attention (مفهومی)' },
    def: {
      en: 'The model weighing which earlier parts of the context matter most right now. We show it as a spotlight — an analogy, not the math.',
      fa: 'اینکه model می‌سنجد کدام بخش‌های پیشین context اکنون بیشتر اهمیت دارند. ما آن را به‌صورت spotlight نشان می‌دهیم — یک تشبیه، نه ریاضی.',
    },
  },
  {
    id: 'meaning-space',
    term: { en: 'Meaning space (conceptual)', fa: 'Meaning space (مفهومی)' },
    def: {
      en: 'A conceptual picture: things used in similar contexts end up near each other, like neighbouring buildings in a city. Analogy only.',
      fa: 'تصویری مفهومی: چیزهایی که در context‌های مشابه به کار رفته‌اند در کنار هم می‌نشینند، مثل ساختمان‌های همسایه در یک شهر. فقط تشبیه.',
    },
  },
  {
    id: 'chain-of-thought',
    term: { en: 'Train of thought (simulated thinking)', fa: 'Train of thought (simulated thinking)' },
    def: {
      en: 'Feeding the model’s own output back as input, step by step, so each answer builds on the last. Text used as reasoning — not a human mind.',
      fa: 'بازخورد دادن خروجیِ خودِ model به‌صورت گام‌به‌گام به ورودی، تا هر پاسخ بر پایه پیشین ساخته شود. متنی که به‌مثابه استدلال به کار می‌رود — نه ذهن انسانی.',
    },
  },
  {
    id: 'agent',
    term: { en: 'Agent', fa: 'Agent' },
    def: {
      en: 'A model plus simulated thinking, acting in an environment through a loop of observe → think → act, making decisions that change things.',
      fa: 'یک model به‌همراه simulated thinking که در environment‌ای از طریق loopِ مشاهده ← تفکر ← اقدام عمل می‌کند و تصمیم‌هایی می‌گیرد که چیزها را تغییر می‌دهند.',
    },
  },
  {
    id: 'environment',
    term: { en: 'Environment', fa: 'Environment' },
    def: {
      en: 'Where an agent observes and where its actions have effects: files, sensors, a hangar, a web page — whatever it can see and touch.',
      fa: 'جایی که agent مشاهده می‌کند و اقدام‌هایش در آنجا اثر می‌گذارد: پرونده‌ها، حسگرها، آشیانه، صفحه وب — هر چیزی که بتواند ببیند و به آن دست بزند.',
    },
  },
  {
    id: 'agent-loop',
    term: { en: 'Agent loop', fa: 'Agent loop' },
    def: {
      en: 'The repeating cycle observe → think → act → observe. Each action changes the environment, so the next observation differs.',
      fa: 'چرخهٔ تکرارشوندهٔ مشاهده ← تفکر ← اقدام ← مشاهده. هر اقدام environment را عوض می‌کند، پس مشاهدهٔ بعدی فرق می‌کند.',
    },
  },
  {
    id: 'agency',
    term: { en: 'Agency', fa: 'Agency (اختیار)' },
    def: {
      en: 'How much a machine does on its own once instructed. Programming history is a story of rising agency.',
      fa: 'میزان کاری که ماشین پس از دریافت دستور خودش انجام می‌دهد. تاریخ برنامه‌نویسی داستانی است از افزایش اختیار.',
    },
  },
  {
    id: 'chatbot',
    term: { en: 'Chatbot', fa: 'Chatbot' },
    def: {
      en: 'A model plus a conversation. It answers; it does not act in an environment — which is why it is not yet an agent.',
      fa: 'model به‌علاوهٔ گفت‌وگو. پاسخ می‌دهد؛ در environment اقدام نمی‌کند — به همین دلیل هنوز agent نیست.',
    },
  },
  {
    id: 'hallucination',
    term: { en: 'Hallucination', fa: 'توهم (Hallucination)' },
    def: {
      en: 'When a model produces fluent but false content, because it predicts plausible text rather than checking facts.',
      fa: 'وقتی model متنی روان اما نادرست می‌سازد، چون متن محتمل را پیش‌بینی می‌کند نه اینکه واقعیت‌ها را بررسی کند.',
    },
  },
  {
    id: 'mcp',
    term: { en: 'MCP (tools)', fa: 'MCP (tools)' },
    def: {
      en: 'A standard way for AI systems to connect to external tools. Covered in a follow-on course, not here.',
      fa: 'روشی استاندارد برای اتصال سامانه‌های هوش مصنوعی به ابزارهای خارجی. در یک دوره بعدی پوشش داده می‌شود، نه اینجا.',
    },
  },
  {
    id: 'sandbox',
    term: { en: 'Sandbox', fa: 'Sandbox' },
    def: {
      en: 'A confined, safe place where an agent can act without risking the real system. Also a follow-on course topic.',
      fa: 'محدوده‌ای امن که agent می‌تواند در آن اقدام کند بدون آنکه سامانه واقعی به خطر بیفتد. موضوع دوره بعدی نیز هست.',
    },
  },
]

const byId = new Map(glossary.map((g) => [g.id, g]))

export function glossaryById(id: string): GlossaryEntry | undefined {
  return byId.get(id)
}
