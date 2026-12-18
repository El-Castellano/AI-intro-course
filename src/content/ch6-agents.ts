import type { Chapter } from '../data/types'

export const chAgents: Chapter = {
  meta: {
    id: 'agents',
    num: 5,
    minutes: 20,
    title: { en: 'Agents and agentic AI', fa: 'عامل‌ها و هوش مصنوعی عامل' },
    animations: ['D', 'G'],
  },
  objectives: {
    en: [
      'List the four parts of an agent: model, simulated thinking, environment, decisions/actions.',
      'Walk the agent loop: observe → think → act → observe.',
      'Explain how an agent with an environment produces something — not just answers.',
    ],
    fa: [
      'چهار بخش عامل را نام ببرید: مدل، تفکر شبیه‌سازی‌شده، محیط، تصمیم‌ها/اقدام‌ها.',
      'حلقه عامل را قدم‌به‌قدم مرور کنید: مشاهده ← تفکر ← اقدام ← مشاهده.',
      'توضیح دهید عاملِ دارای محیط چیزی تولید می‌کند — نه فقط پاسخ.',
    ],
  },
  blocks: [
    { t: 'p', text: {
      en: 'Everything so far was an ingredient list. Now we assemble them. An {{agent}} is a model plus simulated thinking, placed inside an {{environment}} where it makes decisions and takes actions — then sees what changed and goes around again.',
      fa: 'همه چیز تا اینجا فهرست مواد اولیه بود. حالا می‌چینیمشان. یک {{agent}} مدلی است به‌همراه تفکر شبیه‌سازی‌شده، که درون {{environment}} قرار گرفته و در آنجا تصمیم می‌گیرد و اقدام می‌کند — سپس می‌بیند چه چیزی عوض شده و دوباره از نو.',
    } },
    { t: 'h', text: { en: 'The four parts', fa: 'چهار بخش' } },
    { t: 'ul', items: {
      en: [
        'Model — the language engine that turns context into a plausible next step.',
        'Simulated thinking — chains of reasoning that plan before acting.',
        'Environment — the place the agent observes and where its actions have effects (files, sensors, a hangar, a web page).',
        'Decisions and actions — choices that change the environment, not just the conversation.',
      ],
      fa: [
        'مدل — موتور زبانی که بافت را به گام بعدی محتمل تبدیل می‌کند.',
        'تفکر شبیه‌سازی‌شده — زنجیره‌های استدلال که پیش از اقدام، برنامه می‌سازند.',
        'محیط — جایی که عامل مشاهده می‌کند و اقدام‌هایش در آنجا اثر می‌گذارد (پرونده‌ها، حسگرها، یک آشیانه، یک صفحه وب).',
        'تصمیم‌ها و اقدام‌ها — انتخاب‌هایی که خود محیط را عوض می‌کنند، نه فقط گفت‌وگو را.',
      ],
    } },
    { t: 'h', text: { en: 'The loop', fa: 'حلقه' } },
    { t: 'p', text: {
      en: 'Agents run a {{agent-loop}}: observe the environment, think about what to do next (simulated reasoning), act — then observe again, because every action changes what is there. With thinking switched off, the agent just reacts; with thinking on, it can plan a few steps ahead. The diagram below lets you run both.',
      fa: 'عامل‌ها {{agent-loop}} را اجرا می‌کنند: محیط را مشاهده می‌کنند، درباره اقدام بعدی فکر می‌کنند (استدلال شبیه‌سازی‌شده)، اقدام می‌کنند — و دوباره مشاهده، چون هر اقدام آنچه آنجاست را عوض می‌کند. با خاموش‌شدن تفکر، عامل فقط واکنش نشان می‌دهد؛ با روشن‌شدن تفکر، می‌تواند چند گام جلوتر برنامه‌ریزی کند. نمودار زیر هر دو حالت را اجرا می‌کند.',
    } },
    { t: 'h', text: { en: 'An environment means it produces something', fa: 'داشتن محیط یعنی چیزی تولید می‌کند' } },
    { t: 'p', text: {
      en: 'Our running example is an aerospace-flavoured one: a drone inspection agent in a hangar. It observes marked points on an aircraft, thinks about which point to check next, acts by moving its camera — and the environment answers back with what the camera sees. After a few loops, the deliverable is a completed inspection report. The agent did not just describe the work; it did the work.',
      fa: 'نمونه جاری ما رنگ و بویی هوافضایی دارد: عامل بازرسی پهپاد در یک آشیانه. نقاط علامت‌گذاری‌شده روی هواپیما را می‌بیند، درباره اینکه کدام نقطه را بعدی بررسی کند فکر می‌کند، با حرکت‌دادن دوربین اقدام می‌کند — و محیط با آنچه دوربین می‌بیند پاسخ می‌دهد. پس از چند حلقه، خروجی یک گزارش بازرسی کامل است. عامل فقط کار را توصیف نکرد؛ کار را انجام داد.',
    } },
    { t: 'note', text: {
      en: 'A chatbot is a model plus a conversation. An agent adds the loop and the environment — that is the whole difference, and it is a big one.',
      fa: 'یک چت‌بات مدل به‌علاوه گفت‌وگو است. عامل حلقه و محیط را اضافه می‌کند — همین تفاوت کل ماجراست، و تفاوت بزرگی است.',
    } },
    { t: 'key', text: {
      en: 'An agent = model + simulated thinking + environment + decisions/actions, repeated in a loop. It observes, thinks, acts — and the environment reports back so the next observation is different.',
      fa: 'عامل = مدل + تفکر شبیه‌سازی‌شده + محیط + تصمیم‌ها/اقدام‌ها، تکرارشونده در یک حلقه. مشاهده می‌کند، فکر می‌کند، اقدام می‌کند — و محیط گزارش می‌دهد تا مشاهده بعدی فرق کند.',
    } },
  ],
  check: {
    q: {
      en: 'A model only answers messages; it has no environment to act on and no loop. What is the best description?',
      fa: 'مدلی فقط به پیام‌ها پاسخ می‌دهد؛ نه محیطی برای اقدام دارد و نه حلقه‌ای. بهترین توصیف کدام است؟',
    },
    options: {
      en: [
        'A chatbot — not yet an agent.',
        'A fully autonomous agent.',
        'A deterministic system.',
        'A train of thought.',
      ],
      fa: [
        'یک چت‌بات — هنوز عامل نیست.',
        'یک عامل کاملاً خودمختار.',
        'یک سامانه قطعی.',
        'یک زنجیره تفکر.',
      ],
    },
    answer: 0,
    explain: {
      en: 'Without an environment to observe and act in, there is no loop and nothing is produced beyond the reply. Adding environment + loop is exactly what turns a chatbot into an agent.',
      fa: 'بدون محیطی برای مشاهده و اقدام در آن، نه حلقه‌ای هست و نه چیزی جز همان پاسخ تولید می‌شود. افزودن محیط + حلقه دقیقاً همان چیزی است که چت‌بات را به عامل تبدیل می‌کند.',
    },
  },
}
