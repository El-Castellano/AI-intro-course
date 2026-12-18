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
    { t: 'h', text: { en: 'Three modes of the same machinery', fa: 'سه حالت از یک ماشین' } },
    { t: 'table',
      head: [
        { en: 'Mode', fa: 'حالت' },
        { en: 'What is added', fa: 'چه چیزی اضافه می‌شود' },
        { en: 'In the hangar', fa: 'در آشیانه' },
      ],
      rows: [
        [
          { en: 'Reactive agent', fa: 'agent واکنشی' },
          { en: 'Model + environment + actions in a loop; simulated thinking switched off', fa: 'model + environment + اقدام‌ها در یک loop؛ simulated thinking خاموش' },
          { en: 'Checks the next marked point as soon as it sees it', fa: 'به‌محض دیدن، نقطهٔ علامت‌گذاری‌شدهٔ بعدی را بررسی می‌کند' },
        ],
        [
          { en: 'Planning agent', fa: 'agent برنامه‌ریز' },
          { en: 'Adds simulated thinking: a chain of reasoning before acting', fa: 'simulated thinking را اضافه می‌کند: زنجیره‌ای از استدلال پیش از اقدام' },
          { en: 'Plans the order of points so no time is wasted', fa: 'ترتیب نقاط را برنامه‌ریزی می‌کند تا وقتی هدر نرود' },
        ],
        [
          { en: 'Tool-using agent', fa: 'agent دارای tools' },
          { en: 'Adds tools: named actions whose results come back as observations', fa: 'tools را اضافه می‌کند: اقدام‌های نام‌دار که نتیجه‌شان به‌صورت مشاهده بازمی‌گردد' },
          { en: 'Calls the camera tool, reads the image result, and writes a defect line into the report', fa: 'camera tool را صدا می‌زند، نتیجهٔ تصویر را می‌خواند و سطری از نقص را در گزارش می‌نویسد' },
        ],
      ],
    },
    { t: 'note', text: {
      en: 'These are not three separate species — they are settings of the same machinery. The Agentic AI follow-on course explores modes like these in depth.',
      fa: 'این‌ها سه گونهٔ جدا نیستند — حالت‌های مختلف یک ماشین‌اند. دورهٔ بعدی Agentic AI همین حالت‌ها را عمیق‌تر بررسی می‌کند.',
    } },
    { t: 'h', text: { en: 'An environment means it produces something', fa: 'داشتن environment یعنی چیزی فراتر از پاسخ تولید می‌شود' } },
    { t: 'p', text: {
      en: 'Our running example is an aerospace-flavoured one: a drone inspection agent in a hangar. It observes marked points on an aircraft, thinks about which point to check next, acts by moving its camera — and the environment answers back with what the camera sees. After a few loops, the deliverable is a completed inspection report. The agent did not just describe the work; it did the work.',
      fa: 'نمونه جاری ما رنگ و بویی هوافضایی دارد: یک agent بازرسی پهپاد در یک آشیانه. نقاط علامت‌گذاری‌شده روی هواپیما را می‌بیند، درباره اینکه کدام نقطه را بعدی بررسی کند فکر می‌کند، با حرکت دادن دوربین اقدام می‌کند — و environment با آنچه دوربین می‌بیند پاسخ می‌دهد. پس از چند loop، خروجی یک گزارش بازرسی کامل است. agent فقط کار را توصیف نکرد؛ کار را انجام داد.',
    } },
    { t: 'h', text: { en: 'What an action looks like: one tool call', fa: 'یک اقدام چه شکلی است: یک tool call' } },
    { t: 'p', text: {
      en: 'Suppose the drone agent decides the next unvisited point, P2, is worth checking. One pass around the loop looks like this:',
      fa: 'فرض کنید agent پهپاد تشخیص می‌دهد نقطهٔ بازدید‌نشدهٔ بعدی، P2، ارزش بررسی دارد. یک دور کامل loop این‌گونه است:',
    } },
    { t: 'ul', items: {
      en: [
        'Decide — simulated thinking looks a few steps ahead and picks P2 as the next point.',
        'Act — call the camera tool with the coordinates of P2: the tool aims the gimbal and takes a photo.',
        'Observe — the environment reports back the image and its quality score.',
        'Record — if the image shows a defect, the agent writes a line into the inspection report: a change in the environment, not just a reply.',
      ],
      fa: [
        'تصمیم — simulated thinking چند گام جلوتر را می‌بیند و P2 را به‌عنوان نقطهٔ بعدی برمی‌گزیند.',
        'اقدام — tool دوربین را با مختصات P2 صدا می‌زند: دوربین را نشانه می‌گیرد و عکس می‌اندازد.',
        'مشاهده — environment تصویر و نمرهٔ کیفیتش را گزارش می‌دهد.',
        'ثبت — اگر تصویر نقصی نشان دهد، agent سطری در گزارش بازرسی می‌نویسد: تغییری در environment، نه فقط یک پاسخ.',
      ],
    } },
    { t: 'note', text: {
      en: 'An action becomes real when it is wired to a {{tool}}. The AI Interfacing with Things course takes this further with the MCP standard, Skills, and Tools; here it is enough to see that an action changes the environment and its result returns as the next observation.',
      fa: 'یک اقدام وقتی واقعی می‌شود که به یک {{tool}} وصل باشد. دورهٔ AI Interfacing with Things این را با استاندارد MCP، Skill ها و Tools جلو می‌برد؛ اینجا همین بس است که ببینیم اقدام environment را عوض می‌کند و نتیجه‌اش به‌عنوان مشاهدهٔ بعدی بازمی‌گردد.',
    } },
    { t: 'note', text: {
      en: 'A plain chatbot is a model plus a conversation: it answers. Modern assistants blur the line by calling tools — but the clean difference is that an agent runs a loop in an environment and produces changes beyond the reply.',
      fa: 'یک chatbot ساده یعنی یک model به‌علاوهٔ یک گفت‌وگو: پاسخ می‌دهد. دستیارهای امروزی با صدا زدن tools این مرز را محو می‌کنند — اما تفاوت روشن این است که agent یک loop را در یک environment اجرا می‌کند و تغییراتی فراتر از پاسخ تولید می‌کند.',
    } },
    { t: 'h', text: { en: 'A second case: triage, not hangar', fa: 'نمونهٔ دوم: بررسی خطا، نه آشیانه' } },
    { t: 'p', text: {
      en: 'The hangar is one environment; the pattern is general. Consider a software-triage agent working through a queue of bug reports. A chatbot answers “what might be wrong with report 42?”. The agent reads the queue (observe), thinks about which failing test is the likely cause (simulated thinking), runs that test in a staging copy (action), reads the log (feedback), opens a draft fix, and re-checks. The message to the user is a side effect — the deliverable is a working patch in the staging environment.',
      fa: 'آشیانه یک environment است؛ الگو کلی است. یک agent بررسی خطا را در نظر بگیرید که صف گزارش‌های خطا را پیش می‌برد. یک chatbot پاسخ می‌دهد «مشکل گزارش ۴۲ ممکن است چه باشد؟». agent صف را می‌خواند (مشاهده)، درباره اینکه کدام آزمون ناموفق علت محتمل است فکر می‌کند (simulated thinking)، آن آزمون را در یک کپی staging اجرا می‌کند (اقدام)، لاگ را می‌خواند (بازخورد)، یک اصلاح پیش‌نویس باز می‌کند و دوباره بررسی می‌کند. پیام به کاربر یک اثر جانبی است — خروجی اصلی، یک patch کارآمد در environment آزمایشی است.',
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
  scenario: {
    q: {
      en: 'A field rover is told to inspect a solar farm. On each loop it moves a camera, checks the images, updates its map — and when a camera fails, it re-plans its route. Which description fits what is happening?',
      fa: 'به یک خودروی میدانی گفته می‌شود یک نیروگاه خورشیدی را بازرسی کند. در هر loop دوربین را جابه‌جا می‌کند، تصویرها را بررسی می‌کند، نقشه‌اش را به‌روز می‌کند — و وقتی دوربینی خراب می‌شود، مسیرش را دوباره برنامه‌ریزی می‌کند. کدام توصیف با آنچه می‌گذرد جور است؟',
    },
    options: {
      en: [
        'A deterministic rule that gives the same output for the same input',
        'Model + environment + actions in a loop, with simulated thinking planning ahead',
        'A chatbot answering questions about the solar farm',
        'A train of thought with no environment',
      ],
      fa: [
        'یک قاعدهٔ قطعی که برای همان ورودی همان خروجی را می‌دهد',
        'model + environment + اقدام‌ها در یک loop، به‌همراه simulated thinking که جلوتر را برنامه‌ریزی می‌کند',
        'یک chatbot که به پرسش‌ها دربارهٔ نیروگاه خورشیدی پاسخ می‌دهد',
        'یک Train of thought بدون environment',
      ],
    },
    answer: 1,
    explain: {
      en: 'It observes an environment, acts on it, sees the changed result, and re-plans when the feedback says something failed — all parts of the agent loop are working.',
      fa: 'environment را مشاهده می‌کند، در آن اقدام می‌کند، نتیجهٔ تغییریافته را می‌بیند و وقتی بازخورد از خرابی خبر می‌دهد دوباره برنامه‌ریزی می‌کند — همهٔ بخش‌های agent loop در کارند.',
    },
  },
}
