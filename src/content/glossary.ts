import type { GlossaryEntry } from '../data/types'

/** Bilingual glossary. IDs are referenced from content with {{id}} markup. */
export const glossary: GlossaryEntry[] = [
  {
    id: 'ai',
    term: { en: 'Artificial intelligence (AI)', fa: 'هوش مصنوعی (AI)' },
    def: {
      en: 'The scientific and engineering field of making machines perform tasks that traditionally required intelligence: searching, planning, recognizing patterns, deciding.',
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
    term: { en: 'Generative AI', fa: 'هوش مصنوعی تولیدی' },
    def: {
      en: 'Systems that create new outputs — text, images, code — from patterns learned during training. What most people mean by “AI”.',
      fa: 'سامانه‌هایی که خروجی‌های نو — متن، تصویر، کد — از الگوهای آموخته‌شده در دوره آموزش می‌سازند. همان چیزی که بیشتر مردم با «هوش مصنوعی» منظور می‌کنند.',
    },
  },
  {
    id: 'llm',
    term: { en: 'Large language model (LLM)', fa: 'مدل زبانی بزرگ (LLM)' },
    def: {
      en: 'A model trained on huge amounts of text that predicts a likely next chunk of text given a context. The engine inside chatbots and agents.',
      fa: 'مدلی آموزش‌دیده روی حجم عظیمی از متن که با دادن بافت، تکه بعدی محتمل متن را پیش‌بینی می‌کند. موتور درون چت‌بات‌ها و عامل‌ها.',
    },
  },
  {
    id: 'token',
    term: { en: 'Token (chunk)', fa: 'توکن (تکه)' },
    def: {
      en: 'A piece of text the model works with — roughly a word or a word-part. This course treats tokens simply as “chunks”.',
      fa: 'تکه‌ای از متن که مدل با آن کار می‌کند — تقریباً یک واژه یا بخشی از واژه. این دوره توکن‌ها را صرفاً «تکه» در نظر می‌گیرد.',
    },
  },
  {
    id: 'context',
    term: { en: 'Context', fa: 'بافت (زمینه)' },
    def: {
      en: 'Everything the model sees so far when making its next prediction — the text you sent, plus anything already generated.',
      fa: 'هر آنچه مدل هنگام پیش‌بینی بعدی می‌بیند — متنی که فرستاده‌اید به‌علاوه هر آنچه تاکنون تولید شده.',
    },
  },
  {
    id: 'next-token',
    term: { en: 'Next-token prediction', fa: 'پیش‌بینی توکن بعدی' },
    def: {
      en: 'The core loop of a language model: score likely next chunks from the context, pick one, append it, repeat.',
      fa: 'حلقه اصلی مدل زبانی: امتیازدهی به تکه‌های بعدی محتمل از بافت، انتخاب یکی، افزودن آن، و تکرار.',
    },
  },
  {
    id: 'attention',
    term: { en: 'Attention (conceptual)', fa: 'توجّه (مفهومی)' },
    def: {
      en: 'The model weighing which earlier parts of the context matter most right now. We show it as a spotlight — an analogy, not the math.',
      fa: 'سنگین‌کردن اینکه کدام بخش‌های پیشین بافت اکنون بیشتر اهمیت دارند. ما آن را نورافکن نشان می‌دهیم — یک تشبیه، نه ریاضی.',
    },
  },
  {
    id: 'meaning-space',
    term: { en: 'Meaning space (conceptual)', fa: 'فضای معنا (مفهومی)' },
    def: {
      en: 'A conceptual picture: things used in similar contexts end up near each other, like neighbouring buildings in a city. Analogy only.',
      fa: 'تصویری مفهومی: چیزهایی که در بافت‌های مشابه به کار رفته‌اند در کنار هم می‌نشینند، مثل ساختمان‌های همسایه در یک شهر. فقط تشبیه.',
    },
  },
  {
    id: 'chain-of-thought',
    term: { en: 'Train of thought (simulated thinking)', fa: 'زنجیره تفکر (تفکر شبیه‌سازی‌شده)' },
    def: {
      en: 'Feeding the model’s own output back as input, step by step, so each answer builds on the last. Text used as reasoning — not a human mind.',
      fa: 'بازخورد دادن خروجی خودِ مدل به‌صورت گام‌به‌گام به ورودی، تا هر پاسخ بر پایه پیشین ساخته شود. متنی که به‌مثابه استدلال به کار می‌رود — نه ذهن انسانی.',
    },
  },
  {
    id: 'agent',
    term: { en: 'Agent', fa: 'عامل' },
    def: {
      en: 'A model plus simulated thinking, acting in an environment through a loop of observe → think → act, making decisions that change things.',
      fa: 'مدلی به‌همراه تفکر شبیه‌سازی‌شده که در محیطی از طریق حلقه مشاهده ← تفکر ← اقدام عمل می‌کند و تصمیم‌هایی می‌گیرد که چیزها را تغییر می‌دهند.',
    },
  },
  {
    id: 'environment',
    term: { en: 'Environment', fa: 'محیط' },
    def: {
      en: 'Where an agent observes and where its actions have effects: files, sensors, a hangar, a web page — whatever it can see and touch.',
      fa: 'جایی که عامل مشاهده می‌کند و اقدام‌هایش در آنجا اثر می‌گذارد: پرونده‌ها، حسگرها، آشیانه، صفحه وب — هر چیزی که بتواند ببیند و به آن دست بزند.',
    },
  },
  {
    id: 'agent-loop',
    term: { en: 'Agent loop', fa: 'حلقه عامل' },
    def: {
      en: 'The repeating cycle observe → think → act → observe. Each action changes the environment, so the next observation differs.',
      fa: 'چرخه تکرارشونده مشاهده ← تفکر ← اقدام ← مشاهده. هر اقدام محیط را عوض می‌کند، پس مشاهده بعدی فرق می‌کند.',
    },
  },
  {
    id: 'agency',
    term: { en: 'Agency', fa: 'اختیار (عاملیت)' },
    def: {
      en: 'How much a machine does on its own once instructed. Programming history is a story of rising agency.',
      fa: 'میزان کاری که ماشین پس از دریافت دستور خودش انجام می‌دهد. تاریخ برنامه‌نویسی داستانی است از افزایش اختیار.',
    },
  },
  {
    id: 'chatbot',
    term: { en: 'Chatbot', fa: 'چت‌بات' },
    def: {
      en: 'A model plus a conversation. It answers; it does not act in an environment — which is why it is not yet an agent.',
      fa: 'مدل به‌علاوه گفت‌وگو. پاسخ می‌دهد؛ در محیط اقدام نمی‌کند — به همین دلیل هنوز عامل نیست.',
    },
  },
  {
    id: 'hallucination',
    term: { en: 'Hallucination', fa: 'توهم (هالوسینیشن)' },
    def: {
      en: 'When a model produces fluent but false content, because it predicts plausible text rather than checking facts.',
      fa: 'وقتی مدل متنی روان اما نادرست می‌سازد، چون متن محتمل را پیش‌بینی می‌کند نه اینکه واقعیت‌ها را بررسی کند.',
    },
  },
  {
    id: 'mcp',
    term: { en: 'MCP (tools)', fa: 'MCP (ابزارها)' },
    def: {
      en: 'A standard way for AI systems to connect to external tools. Covered in a follow-on course, not here.',
      fa: 'روشی استاندارد برای اتصال سامانه‌های هوش مصنوعی به ابزارهای خارجی. در یک دوره بعدی پوشش داده می‌شود، نه اینجا.',
    },
  },
  {
    id: 'sandbox',
    term: { en: 'Sandbox', fa: 'جعبه شنی (سندباکس)' },
    def: {
      en: 'A confined, safe place where an agent can act without risking the real system. Also a follow-on course topic.',
      fa: 'محدوده‌ای امن که عامل می‌تواند در آن اقدام کند بدون آنکه سامانه واقعی به خطر بیفتد. موضوع دوره بعدی نیز هست.',
    },
  },
]

const byId = new Map(glossary.map((g) => [g.id, g]))

export function glossaryById(id: string): GlossaryEntry | undefined {
  return byId.get(id)
}
