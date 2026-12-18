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
      fa: 'هسته دو ساعتی را تمام کردید: هوش مصنوعی چیست، زبان در حد تشبیه چگونه مدل می‌شود، خودکارسازی چگونه به سمت اختیار رفت، تفکر شبیه‌سازی‌شده چیست، و عامل‌ها حلقه‌شان را چگونه می‌چرخانند. سه دوره بعدی هر کدام از این رشته‌ها را جلو می‌برند.',
    } },
    { t: 'note', text: {
      en: 'Scope reminder: material about AI as a person, a company, or a nation — infrastructure, datacenter economics, power and compute — is deliberately absent here. It belongs solely to the Logistics of AI course, which is why it is only named, not introduced, below.',
      fa: 'یادآوری دامنه: مطالب مربوط به هوش مصنوعی به‌مثابه شخص، شرکت یا ملت — زیرساخت، اقتصاد دیتا‌سنتر، برق و محاسبات — عمداً اینجا نیستند. آن‌ها تنها به دوره «لجستیک هوش مصنوعی» تعلق دارند؛ به همین دلیل در ادامه فقط نام‌برده می‌شوند، نه معرفی.',
    } },
    { t: 'key', text: {
      en: 'You now own the vocabulary: model, chunk, context, simulated thinking, environment, decisions, agent, loop. Every future course — and every article you read — builds on these words.',
      fa: 'حالا واژگان را دارید: مدل، تکه، بافت، تفکر شبیه‌سازی‌شده، محیط، تصمیم‌ها، عامل، حلقه. هر دوره بعدی — و هر مقاله‌ای که بخوانید — روی همین واژه‌ها ساخته می‌شود.',
    } },
  ],
  check: {
    q: {
      en: 'Which follow-on course covers MCP, tools, and sandboxes?',
      fa: 'کدام دوره بعدی MCP، ابزارها و جعبه‌های شنی را پوشش می‌دهد؟',
    },
    options: {
      en: [
        'The MCP / tools / sandboxes course',
        'This introductory course',
        'None — the topic does not exist yet',
        'The deeper agentic AI course only',
      ],
      fa: [
        'دوره MCP / ابزارها / جعبه‌های شنی',
        'همین دوره مقدماتی',
        'هیچ‌کدام — این موضوع هنوز وجود ندارد',
        'فقط دوره عمیق‌تر هوش مصنوعی عامل',
      ],
    },
    answer: 0,
    explain: {
      en: 'Three follow-ons: a deeper agentic AI course, the MCP/tools/sandboxes course, and Logistics of AI. Each is a separate course with its own prerequisites.',
      fa: 'سه دوره بعدی: دوره عمیق‌تر هوش مصنوعی عامل، دوره MCP/ابزارها/جعبه‌های شنی، و لجستیک هوش مصنوعی. هر کدام دوره جداگانه‌ای با پیش‌نیازهای خودش هستند.',
    },
  },
}
