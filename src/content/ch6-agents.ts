import type { Chapter } from '../data/types'

export const chAgents: Chapter = {
  meta: {
    id: 'agents',
    num: 5,
    minutes: 20,
    title: { en: 'Agents and agentic AI', fa: 'Agent‌ها و Agentic AI' },
    animations: ['D', 'G'],
  },
  objectives: {
    en: [
      'Name the parts of an agent: model, environment, decisions/actions, and a loop — plus simulated thinking when it plans.',
      'Walk the agent loop: observe → think → act → observe.',
      'Explain how an agent with an environment produces something — not just answers.',
    ],
    fa: [
      'بخش‌های agent را نام ببرید: model، environment، تصمیم‌ها/اقدام‌ها و یک loop — به‌علاوه simulated thinking وقتی برنامه‌ریزی می‌کند.',
      'Agent loop را گام‌به‌گام مرور کنید: مشاهده ← تفکر ← اقدام ← مشاهده.',
      'توضیح دهید agent‌ای که environment دارد چیزی تولید می‌کند — نه فقط پاسخ.',
    ],
  },
  blocks: [
    { t: 'p', text: {
      en: 'Everything so far was an ingredient list. Now we assemble them. An {{agent}} is a model placed inside an {{environment}} where it makes decisions and takes actions in a loop — then sees what changed and goes around again. Simulated thinking is the planning layer that can be switched on top.',
      fa: 'همه چیز تا اینجا فهرست مواد اولیه بود. حالا آن‌ها را کنار هم می‌چینیم. یک {{agent}} یعنی یک model که درون یک {{environment}} قرار گرفته و در یک loop تصمیم می‌گیرد و اقدام می‌کند — سپس می‌بیند چه چیزی عوض شده و چرخه از نو آغاز می‌شود. Simulated thinking لایهٔ برنامه‌ریزی است که می‌توان روی آن روشنش کرد.',
    } },
    { t: 'h', text: { en: 'The parts of an agent', fa: 'بخش‌های agent' } },
    { t: 'ul', items: {
      en: [
        'Model — the language engine that turns context into a plausible next step.',
        'Environment — the place the agent observes and where its actions have effects (files, sensors, a hangar, a web page).',
        'Decisions and actions — choices that change the environment, not just the conversation.',
        'Simulated thinking (optional planning layer) — chains of reasoning that plan ahead; switch it off and the agent only reacts.',
      ],
      fa: [
        'Model — موتور زبانی که context را به گام بعدی محتمل تبدیل می‌کند.',
        'Environment — جایی که agent مشاهده می‌کند و اقدام‌هایش در آنجا اثر می‌گذارد (پرونده‌ها، حسگرها، یک آشیانه، یک صفحه وب).',
        'تصمیم‌ها و اقدام‌ها — انتخاب‌هایی که خود environment را عوض می‌کنند، نه فقط گفت‌وگو را.',
        'Simulated thinking (لایهٔ برنامه‌ریزی اختیاری) — زنجیره‌های استدلال برای برنامه‌ریزی جلوتر؛ خاموشش کنید و agent فقط واکنش نشان می‌دهد.',
      ],
    } },
    { t: 'h', text: { en: 'The loop', fa: 'Agent loop' } },
    { t: 'p', text: {
      en: 'Agents run a {{agent-loop}}: observe the environment, think about what to do next (simulated reasoning), act — then observe again, because every action changes what is there. With thinking switched off, the agent just reacts; with thinking on, it can plan a few steps ahead. The diagram below lets you run both.',
      fa: 'Agent‌ها {{agent-loop}} را اجرا می‌کنند: environment را مشاهده می‌کنند، درباره اقدام بعدی فکر می‌کنند (simulated reasoning)، اقدام می‌کنند — و دوباره مشاهده، چون هر اقدام آنچه آنجاست را عوض می‌کند. با خاموش بودن simulated thinking، agent فقط واکنش نشان می‌دهد؛ با روشن بودن آن، می‌تواند چند گام جلوتر برنامه‌ریزی کند. نمودار زیر هر دو حالت را اجرا می‌کند.',
    } },
    { t: 'h', text: { en: 'An environment means it produces something', fa: 'داشتن environment یعنی چیزی فراتر از پاسخ تولید می‌شود' } },
    { t: 'p', text: {
      en: 'Our running example is an aerospace-flavoured one: a drone inspection agent in a hangar. It observes marked points on an aircraft, thinks about which point to check next, acts by moving its camera — and the environment answers back with what the camera sees. After a few loops, the deliverable is a completed inspection report. The agent did not just describe the work; it did the work.',
      fa: 'نمونه جاری ما رنگ و بویی هوافضایی دارد: یک agent بازرسی پهپاد در یک آشیانه. نقاط علامت‌گذاری‌شده روی هواپیما را می‌بیند، درباره اینکه کدام نقطه را بعدی بررسی کند فکر می‌کند، با حرکت دادن دوربین اقدام می‌کند — و environment با آنچه دوربین می‌بیند پاسخ می‌دهد. پس از چند loop، خروجی یک گزارش بازرسی کامل است. agent فقط کار را توصیف نکرد؛ کار را انجام داد.',
    } },
    { t: 'note', text: {
      en: 'A plain chatbot is a model plus a conversation: it answers. Modern assistants blur the line by calling tools — but the clean difference is that an agent runs a loop in an environment and produces changes beyond the reply.',
      fa: 'یک chatbot ساده یعنی یک model به‌علاوهٔ یک گفت‌وگو: پاسخ می‌دهد. دستیارهای امروزی با صدا زدن tools این مرز را محو می‌کنند — اما تفاوت روشن این است که agent یک loop را در یک environment اجرا می‌کند و تغییراتی فراتر از پاسخ تولید می‌کند.',
    } },
    { t: 'key', text: {
      en: 'An agent = model + environment + decisions/actions, repeated in a loop. It observes, thinks, acts — and the environment reports back so the next observation is different. Simulated thinking is what lets it plan ahead rather than only react.',
      fa: 'agent = model + environment + تصمیم‌ها/اقدام‌ها، تکرارشونده در یک loop. مشاهده می‌کند، فکر می‌کند، اقدام می‌کند — و environment گزارش می‌دهد تا مشاهدهٔ بعدی فرق کند. Simulated thinking همان چیزی است که به آن اجازه می‌دهد به‌جای واکنش صرف، جلوتر را برنامه‌ریزی کند.',
    } },
  ],
  check: {
    q: {
      en: 'A model only answers messages; it has no environment to act on and no loop. What is the best description?',
      fa: 'model‌ای فقط به پیام‌ها پاسخ می‌دهد؛ نه environment‌ای برای اقدام دارد و نه loop‌ای. بهترین توصیف کدام است؟',
    },
    options: {
      en: [
        'A fully autonomous agent.',
        'A deterministic system.',
        'A train of thought.',
        'A chatbot — not yet an agent.',
      ],
      fa: [
        'یک agent کاملاً خودمختار.',
        'یک سامانه قطعی.',
        'یک Train of thought.',
        'یک chatbot — هنوز agent نیست.',
      ],
    },
    answer: 3,
    explain: {
      en: 'Without an environment to observe and act in, there is no loop and nothing is produced beyond the reply. Adding environment + loop is exactly what turns a chatbot into an agent.',
      fa: 'بدون environment‌ای برای مشاهده و اقدام در آن، نه loop‌ای هست و نه چیزی جز همان پاسخ تولید می‌شود. افزودن environment + loop دقیقاً همان چیزی است که یک chatbot را به agent تبدیل می‌کند.',
    },
  },
}
