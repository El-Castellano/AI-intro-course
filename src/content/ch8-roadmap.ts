import type { Chapter } from '../data/types'

export const chRoadmap: Chapter = {
  meta: {
    id: 'roadmap',
    num: 7,
    minutes: 5,
    title: { en: 'Where this course goes next', fa: 'این دوره به کجا می‌رود' },
    animations: ['roadmap'],
  },
  objectives: {
    en: [
      'Name the three follow-on courses and what each one adds.',
      'Recognize what was intentionally left out of this introduction.',
    ],
    fa: [
      'سه دوره بعدی و آنچه هر کدام اضافه می‌کنند را نام ببرید.',
      'بشناسید چه چیزی عمداً از این معرفی کنار گذاشته شده است.',
    ],
  },
  blocks: [
    { t: 'p', text: {
      en: 'You have covered the two-hour core: what AI is, how language is modeled at an analogy level, how automation grew toward agency, what simulated thinking is, and how agents run their loop. Three follow-on courses take each thread further.',
      fa: 'هسته دو ساعتی را تمام کردید: هوش مصنوعی چیست، زبان در حد تشبیه چگونه مدل می‌شود، خودکارسازی چگونه به سمت agency رفت، simulated thinking چیست، و agent‌ها loop خود را چگونه می‌چرخانند. سه دوره بعدی هر کدام از این رشته‌ها را جلو می‌برند.',
    } },
    { t: 'h', text: { en: 'The three follow-on courses', fa: 'سه دوره بعدی' } },
    { t: 'ul', items: {
      en: [
        'Agentic AI — the Markdown standard, agent environments, and agent modes.',
        'AI Interfacing with Things — the MCP standard, Skills, and Tools, taught project-based.',
        'Logistics of AI — what it takes to run AI systems at scale (named only here, by design).',
      ],
      fa: [
        'Agentic AI — استاندارد Markdown، environment های agent و modes عامل.',
        'AI Interfacing with Things — استاندارد MCP، Skill ها و Tools، به‌صورت پروژه‌محور.',
        'Logistics of AI — آنچه اجرای سامانه‌های هوش مصنوعی در مقیاس بزرگ لازم دارد (عمداً فقط نام برده می‌شود).',
      ],
    } },
    { t: 'note', text: {
      en: 'Scope reminder: material about AI as a person, a company, or a nation — infrastructure, datacenter economics, power and compute — is deliberately absent here. It belongs solely to the Logistics of AI course, which is why it is only named, not introduced, below.',
      fa: 'یادآوری دامنه: مطالب مربوط به هوش مصنوعی به‌مثابه شخص، شرکت یا ملت — زیرساخت، اقتصاد datacenter، برق و محاسبات — عمداً اینجا نیستند. آن‌ها تنها به دوره «Logistics of AI» تعلق دارند؛ به همین دلیل در ادامه فقط نام برده می‌شوند، نه معرفی.',
    } },
    { t: 'key', text: {
      en: 'You now own the vocabulary: model, chunk, context, simulated thinking, environment, decisions, agent, loop. Every future course — and every article you read — builds on these words.',
      fa: 'حالا واژگان را دارید: model، chunk، context، simulated thinking، environment، تصمیم‌ها، agent، loop. هر دوره بعدی — و هر مقاله‌ای که بخوانید — روی همین واژه‌ها ساخته می‌شود.',
    } },
  ],
  check: {
    q: {
      en: 'Which follow-on course covers the MCP standard, Skills, and Tools?',
      fa: 'کدام دوره بعدی استاندارد MCP، Skill ها و Tools را پوشش می‌دهد؟',
    },
    options: {
      en: [
        'AI Interfacing with Things',
        'Agentic AI',
        'Logistics of AI',
        'This introductory course',
      ],
      fa: [
        'AI Interfacing with Things',
        'Agentic AI',
        'Logistics of AI',
        'همین دوره مقدماتی',
      ],
    },
    answer: 0,
    explain: {
      en: 'AI Interfacing with Things is the project-based course on the MCP standard, Skills, and Tools. Agentic AI covers the Markdown standard, environments, and modes; Logistics of AI covers running systems at scale.',
      fa: 'دوره AI Interfacing with Things پروژه‌محور است و استاندارد MCP، Skill ها و Tools را پوشش می‌دهد. دوره Agentic AI به استاندارد Markdown، environment ها و modes می‌پردازد؛ و Logistics of AI به اجرای سامانه‌ها در مقیاس بزرگ.',
    },
  },
}
