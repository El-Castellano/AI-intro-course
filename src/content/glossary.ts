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
      fa: 'حوزه علمی و مهندسی ساخت ماشینی برای انجام وظایفی که سنتاً به هوش نیاز داشتند: جست‌وجو، برنامه‌ریزی، الگوشناسی، یادگیری از داده و تصمیم‌گیری.',
    },
  },
  {
    id: 'deterministic',
    term: { en: 'Deterministic system', fa: 'سامانه قطعی' },
    def: {
      en: 'A system whose behaviour is hand-written as fixed rules: the same input always produces the same output, and it does not learn from examples.',
      fa: 'سامانه‌ای که رفتارش به‌صورت قواعد ثابت دست‌نویس شده است: همان ورودی همیشه همان خروجی را می‌دهد و از نمونه‌ها یاد نمی‌گیرد.',
    },
  },
  {
    id: 'scientific-ai',
    term: { en: 'Scientific / computational AI', fa: 'هوش مصنوعی علمی / محاسباتی' },
    def: {
      en: 'This course’s name for the non-generative part of the AI field: classical search, optimization, planning, pattern recognition, and predictive machine learning (spam filters, recommenders). Generative AI is the newer, generative branch of the same field.',
      fa: 'نامی که این دوره برای بخش غیرتولیدی حوزه هوش مصنوعی به کار می‌برد: جست‌وجو، بهینه‌سازی، برنامه‌ریزی و الگوشناسی کلاسیک، به‌همراه machine learning پیش‌بینانه (فیلتر هرزنامه، سامانه‌های توصیه‌گر). Generative AI شاخهٔ تازه‌تر و تولیدی همان حوزه است.',
    },
  },
  {
    id: 'predictive-ai',
    term: { en: 'Predictive AI (machine learning)', fa: 'هوش مصنوعی پیش‌بینانه (machine learning)' },
    def: {
      en: 'Systems that learn from examples to output a label, a score, or a ranking — a spam filter, a recommender, a fraud detector. Part of scientific/computational AI, not generative AI.',
      fa: 'سامانه‌هایی که از نمونه‌ها می‌آموزند تا برچسب، امتیاز یا رتبه‌بندی تولید کنند — فیلتر هرزنامه، سامانه توصیه‌گر، کشف تقلب. بخشی از هوش مصنوعی علمی/محاسباتی، نه Generative AI.',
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
    term: { en: 'Attention', fa: 'Attention' },
    def: {
      en: 'The model weighing which earlier parts of the context matter most right now. We show it as a spotlight — an analogy, not the math.',
      fa: 'اینکه model می‌سنجد کدام بخش‌های پیشین context اکنون بیشتر اهمیت دارند. ما آن را به‌صورت spotlight نشان می‌دهیم — یک تشبیه، نه ریاضی.',
    },
  },
  {
    id: 'meaning-space',
    term: { en: 'Meaning space', fa: 'Meaning space' },
    def: {
      en: 'A conceptual picture: things used in similar contexts end up near each other, like neighbouring buildings in a city. Analogy only.',
      fa: 'تصویری مفهومی: چیزهایی که در context‌های مشابه به کار رفته‌اند در کنار هم می‌نشینند، مثل ساختمان‌های همسایه در یک شهر. فقط تشبیه.',
    },
  },
  {
    id: 'training',
    term: { en: 'Training', fa: 'Training' },
    def: {
      en: 'The phase where a model adjusts its internal layout by seeing lots of examples. Shown here only as an analogy: dots settling into clusters, not the math.',
      fa: 'مرحله‌ای که model چیدمان درونی خود را با دیدن نمونه‌های فراوان تنظیم می‌کند. اینجا فقط به‌صورت تشبیه نشان داده می‌شود: نقطه‌هایی که در خوشه‌ها جا می‌گیرند، نه ریاضی.',
    },
  },
  {
    id: 'inference',
    term: { en: 'Inference', fa: 'Inference' },
    def: {
      en: 'Using a trained model: giving it a context and letting it choose likely next chunks, one step at a time. Analogy here: choosing a path between settled dots.',
      fa: 'به‌کارگیری model آموزش‌دیده: دادن context و انتخاب chunk‌های بعدی محتمل، گام‌به‌گام. تشبیه اینجا: انتخاب مسیری میان نقطه‌های جا گرفته.',
    },
  },
  {
    id: 'chain-of-thought',
    term: { en: 'Train of thought', fa: 'Train of thought' },
    def: {
      en: 'A form of simulated thinking: feeding the model’s own output back as input, step by step, so each answer builds on the last. Text used as reasoning — not a human mind.',
      fa: 'شکلی از simulated thinking: بازخورد دادن خروجیِ خودِ model به‌صورت گام‌به‌گام به ورودی، تا هر پاسخ بر پایه پیشین ساخته شود. متنی که به‌مثابه استدلال به کار می‌رود — نه ذهن انسانی.',
    },
  },
  {
    id: 'agent',
    term: { en: 'Agent', fa: 'Agent' },
    def: {
      en: 'A model placed in an environment where it makes decisions and takes actions in a loop — with simulated thinking as the optional planning layer.',
      fa: 'model‌ی که در یک environment قرار گرفته و در یک loop تصمیم می‌گیرد و اقدام می‌کند — و simulated thinking لایهٔ برنامه‌ریزی اختیاری آن است.',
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
    term: { en: 'Agency', fa: 'Agency' },
    def: {
      en: 'How much a machine does on its own once instructed. Programming history is a story of rising agency.',
      fa: 'میزان کاری که ماشین پس از دریافت دستور خودش انجام می‌دهد. تاریخ برنامه‌نویسی داستانی است از افزایش agency.',
    },
  },
  {
    id: 'chatbot',
    term: { en: 'Chatbot', fa: 'Chatbot' },
    def: {
      en: 'A model plus a conversation: it answers. An agent adds a loop and an environment, so its actions produce changes beyond the reply.',
      fa: 'model به‌علاوهٔ گفت‌وگو: پاسخ می‌دهد. agent یک loop و یک environment اضافه می‌کند، پس اقدام‌هایش تغییراتی فراتر از پاسخ تولید می‌کنند.',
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
    id: 'tool',
    term: { en: 'Tool (tool call)', fa: 'Tool (tool call)' },
    def: {
      en: 'A named action an agent can invoke — move a camera, run a test, search a file. Its structured result comes back as the next observation. Covered deeper in AI Interfacing with Things.',
      fa: 'اقدامی نام‌دار که agent می‌تواند صدا بزند — جابه‌جایی دوربین، اجرای آزمون، جست‌وجو در پرونده‌ای. نتیجهٔ ساخت‌یافته‌اش به‌عنوان مشاهدهٔ بعدی بازمی‌گردد. در دوره AI Interfacing with Things عمیق‌تر بررسی می‌شود.',
    },
  },
  {
    id: 'mcp',
    term: { en: 'MCP', fa: 'MCP' },
    def: {
      en: 'A standard way for AI systems to connect to external tools. Covered in a follow-on course, not here.',
      fa: 'روشی استاندارد برای اتصال سامانه‌های هوش مصنوعی به ابزارهای خارجی. در یک دوره بعدی پوشش داده می‌شود، نه اینجا.',
    },
  },
]

const byId = new Map(glossary.map((g) => [g.id, g]))

export function glossaryById(id: string): GlossaryEntry | undefined {
  return byId.get(id)
}
