import type { Bi, BiList, Lang } from '../data/types'

/** UI strings for shell + components. Content text lives in src/content/. */
export const ui = {
  siteTitle: { en: 'Agentic AI — Interactive Intro', fa: 'Agentic AI — معرفی تعاملی' },
  courseTitle: { en: 'Agentic AI: A 2-Hour Introduction', fa: 'Agentic AI: معرفی ۲ ساعته' },
  skipToContent: { en: 'Skip to content', fa: 'پرش به محتوا' },
  menu: { en: 'Menu', fa: 'منو' },
  closeMenu: { en: 'Close menu', fa: 'بستن منو' },
  chapters: { en: 'Chapters', fa: 'فصل‌ها' },
  chapter: { en: 'Chapter', fa: 'فصل' },
  home: { en: 'Start here', fa: 'شروع اینجاست' },
  glossaryNav: { en: 'Glossary', fa: 'واژه‌نامه' },
  reference: { en: 'Reference', fa: 'مرجع' },
  progressNav: { en: 'Progress', fa: 'پیشرفت' },
  minutes: { en: 'min', fa: 'دقیقه' },
  languageLabel: { en: 'Language', fa: 'زبان' },
  switchLang: { en: 'فارسی', fa: 'English' },
  themeLabel: { en: 'Theme', fa: 'پوسته' },
  themeToDark: { en: 'Dark theme', fa: 'پوسته تیره' },
  themeToLight: { en: 'Light theme', fa: 'پوسته روشن' },

  objectives: { en: 'Learning objectives', fa: 'اهداف یادگیری' },
  keyIdea: { en: 'Key idea', fa: 'ایده کلیدی' },
  analogyLabel: { en: 'Analogy', fa: 'تشبیه' },
  noteLabel: { en: 'Note', fa: 'یادداشت' },
  checkTitle: { en: 'Check your understanding', fa: 'درک خود را بسنجید' },
  correct: { en: 'Correct!', fa: 'درست است!' },
  tryAgain: { en: 'Not quite — try again.', fa: 'درست نیست — دوباره تلاش کنید.' },
  explanation: { en: 'Explanation', fa: 'توضیح' },
  nextChapter: { en: 'Next chapter', fa: 'فصل بعدی' },
  prevChapter: { en: 'Previous chapter', fa: 'فصل قبلی' },
  chapterDone: { en: 'Chapter complete', fa: 'فصل کامل شد' },
  interactiveExplainer: { en: 'Interactive explainer', fa: 'آموزش تعاملی' },

  progressTitle: { en: 'Your progress', fa: 'پیشرفت شما' },
  progressChapters: { en: 'Chapters visited', fa: 'فصل‌های بازدیدشده' },
  progressChecks: { en: 'Checks passed', fa: 'آزمون‌های گذرانده' },
  progressQuiz: { en: 'Final quiz score', fa: 'نمره آزمون پایانی' },
  progressMisconceptions: { en: 'Misconceptions cleared', fa: 'باورهای نادرست اصلاح‌شده' },
  notAttempted: { en: 'not attempted', fa: 'شروع‌نشده' },
  resetProgress: { en: 'Reset all progress', fa: 'بازنشانی همه پیشرفت‌ها' },
  resetConfirm: {
    en: 'Reset all progress and quiz score? This cannot be undone.',
    fa: 'همهٔ پیشرفت‌ها و نمرهٔ آزمون بازنشانی شوند؟ این کار برگشت‌پذیر نیست.',
  },

  quizTitle: { en: 'Final quiz', fa: 'آزمون پایانی' },
  quizIntro: { en: 'Eight questions covering the whole course. Each answer comes with feedback; missed questions can be retried at the end with a hint.', fa: 'هشت پرسش درباره کل دوره. پس از هر پاسخ بازخورد می‌بینید؛ پرسش‌های نادرست را می‌توانید در پایان با راهنما دوباره بیازمایید.' },
  questionOf: { en: 'Question', fa: 'پرسش' },
  of: { en: 'of', fa: 'از' },
  yourScore: { en: 'Your score', fa: 'نمره شما' },
  startQuiz: { en: 'Start the quiz', fa: 'شروع آزمون' },
  retakeQuiz: { en: 'Retake quiz', fa: 'آزمون مجدد' },
  nextQuestion: { en: 'Next question', fa: 'پرسش بعدی' },
  seeResults: { en: 'See results', fa: 'دیدن نتایج' },
  retryMissed: { en: 'Retry missed questions', fa: 'تلاش دوباره برای پرسش‌های نادرست' },
  quizPassed: { en: 'Well done — you passed.', fa: 'آفرین — قبول شدید.' },
  quizRetryHint: { en: 'Review the hint, then answer again.', fa: 'راهنما را بخوانید و دوباره پاسخ دهید.' },
  backToRecap: { en: 'Back to recap', fa: 'بازگشت به مرور' },

  misTitle: { en: 'Common misconceptions', fa: 'باورهای نادرست رایج' },
  misIntro: { en: 'Click each card to flip it and see what is actually going on.', fa: 'روی هر کارت کلیک کنید تا برگردد و واقعیت را ببینید.' },
  flipCard: { en: 'Flip card', fa: 'برگرداندن کارت' },
  cleared: { en: 'Cleared', fa: 'اصلاح شد' },
  mythLabel: { en: 'What people say', fa: 'آن‌چه می‌گویند' },
  truthLabel: { en: 'What is actually going on', fa: 'آن‌چه واقعاً رخ می‌دهد' },

  glossaryTitle: { en: 'Glossary', fa: 'واژه‌نامه' },
  glossaryHint: { en: 'Terms in the text link here. Tap a term for its definition.', fa: 'واژه‌های متن به اینجا پیوند دارند. روی واژه بزنید تا تعریفش را ببینید.' },
  glossarySearch: { en: 'Search terms…', fa: 'جست‌وجوی واژه‌ها…' },
  noResults: { en: 'No matching terms.', fa: 'واژه‌ای پیدا نشد.' },

  roadmapTitle: { en: 'Where this course goes next', fa: 'این دوره به کجا می‌رود' },
  roadmapLater: { en: 'Later courses', fa: 'دوره‌های بعدی' },

  fallback3d: { en: 'Static view (3D animation reduced for this device)', fa: 'نمای ثابت (انیمیشن سه‌بعدی برای این دستگاه کاهش یافته)' },
  reducedMotion: { en: 'Reduced motion is on — animations show step-by-step instead.', fa: 'حالت کاهش حرکت روشن است — انیمیشن‌ها گام‌به‌گام نمایش داده می‌شوند.' },
  loading3d: { en: 'Loading 3D view…', fa: 'بارگذاری نمای سه‌بعدی…' },
  show2d: { en: 'Switch to 2D map', fa: 'رفتن به نقشهٔ دوبعدی' },
  show3d: { en: 'Show 3D city', fa: 'نمایش شهر سه‌بعدی' },
  show2dView: { en: 'Switch to 2D view', fa: 'رفتن به نمای دوبعدی' },
  show3dView: { en: 'Show 3D view', fa: 'نمایش نمای سه‌بعدی' },

  scenarioTitle: { en: 'Apply it — scenario', fa: 'به‌کار ببندید — سناریو' },
  exitReveal: { en: 'Reveal model answer', fa: 'نمایش پاسخ نمونه' },
  exitHide: { en: 'Hide model answer', fa: 'پنهان‌کردن پاسخ نمونه' },

  examples: {
    title: { en: 'Quick classify: which kind is it?', fa: 'دسته‌بندی سریع: کدام نوع است؟' },
    caption: {
      en: 'Pick a category for each everyday system. Wrong picks turn red — keep going until every card is classified.',
      fa: 'برای هر سامانهٔ روزمره یک دسته انتخاب کنید. انتخاب نادرست قرمز می‌شود — ادامه دهید تا همهٔ کارت‌ها دسته‌بندی شوند.',
    },
    deterministic: { en: 'Deterministic', fa: 'قطعی' },
    scientific: { en: 'Scientific / computational AI', fa: 'هوش مصنوعی علمی / محاسباتی' },
    generative: { en: 'Generative AI', fa: 'Generative AI' },
    wrong: { en: 'Not this one — try another category.', fa: 'این یکی نیست — دستهٔ دیگری را امتحان کنید.' },
    reset: { en: 'Reset', fa: 'بازنشانی' },
    progress: { en: 'Classified', fa: 'دسته‌بندی‌شده' },
    solvedLabel: { en: 'Classified correctly', fa: 'درست دسته‌بندی شد' },
  },

  anim: {
    aTitle: { en: 'Next-token roulette', fa: 'Next-token roulette' },
    aCaption: {
      en: 'The model scores candidate next chunks, then picks one — and that pick becomes the new input.',
      fa: 'Language Model به chunk‌های بعدی محتمل امتیاز می‌دهد و یکی را برمی‌گزیند — و همان انتخاب، ورودی بعدی می‌شود.',
    },
    aSpin: { en: 'Predict next chunk', fa: 'پیش‌بینی chunk بعدی' },
    aReset: { en: 'Start over', fa: 'از نو' },
    aInput: { en: 'Input sentence', fa: 'جمله ورودی' },
    aChosen: { en: 'Chosen chunk', fa: 'chunk انتخاب‌شده' },
    aFeed: { en: 'output → input', fa: 'خروجی ← ورودی' },

    bTitle: { en: 'Context spotlight', fa: 'Context spotlight' },
    bCaption: {
      en: 'Analogy: when picking the next chunk, the model weighs which earlier words matter most right now.',
      fa: 'تشبیه: هنگام انتخاب chunk بعدی، Language Model می‌سنجد کدام واژه‌های پیشین اکنون بیشتر اهمیت دارند.',
    },
    bHint: { en: 'Click a word to aim the spotlight.', fa: 'روی یک واژه کلیک کنید تا spotlight روی آن بیفتد.' },
    bRelevance: { en: 'Relevance to the query', fa: 'مرتبط بودن با پرسش' },

    cTitle: { en: 'A train of thought', fa: 'Train of thought' },
    cCaption: {
      en: 'Each answer is fed back as the next input — a chain of simulated thinking, one step at a time.',
      fa: 'هر پاسخ به‌عنوان ورودی بعدی بازمی‌گردد — زنجیره‌ای از simulated thinking، گام‌به‌گام.',
    },
    cAdd: { en: 'Add a reasoning step', fa: 'افزودن گام استدلال' },
    cReset: { en: 'Clear', fa: 'پاک‌کردن' },
    cModel: { en: 'LLM', fa: 'Language Model' },
    cTask: { en: 'Task: check a drone battery before flight', fa: 'وظیفه: بررسی باتری یک پهپاد پیش از پرواز' },
    cFeed: {
      en: 'each step is fed back as the next input',
      fa: 'هر گام به‌عنوان ورودی بعدی بازمی‌گردد',
    },

    dTitle: { en: 'The agent loop', fa: 'Agent loop' },
    dCaption: {
      en: 'Observe → think → act → observe. The environment answers back, and the loop continues.',
      fa: 'مشاهده ← تفکر ← اقدام ← مشاهده. environment پاسخ می‌دهد و loop ادامه می‌یابد.',
    },
    dStep: { en: 'Next step', fa: 'گام بعدی' },
    dReset: { en: 'Reset', fa: 'بازنشانی' },
    dWith: { en: 'With simulated thinking', fa: 'با simulated thinking' },
    dWithout: { en: 'Without thinking (react only)', fa: 'بدون simulated thinking (فقط واکنش)' },
    dObserve: { en: 'Observe', fa: 'مشاهده' },
    dThink: { en: 'Think', fa: 'تفکر' },
    dAct: { en: 'Act', fa: 'اقدام' },
    dEnvNote: { en: 'The environment is where the agent looks and where its actions have effects.', fa: 'environment جایی است که agent می‌بیند و اقدام‌هایش در آنجا اثر می‌گذارد.' },
    dLoops: { en: 'Loops completed', fa: 'loop‌های کامل‌شده' },

    eTitle: { en: 'From calculators to agents', fa: 'از ماشین‌حساب تا agent‌ها' },
    eCaption: {
      en: 'Each step made instruction easier — and gave the machine more agency.',
      fa: 'در هر گام، دستور دادن آسان‌تر شد — و ماشین agency بیشتری یافت.',
    },
    eWho: { en: 'Who can instruct the machine', fa: 'چه کسی می‌تواند به ماشین دستور دهد' },
    eAgency: { en: 'Machine agency', fa: 'agency ماشین' },
    eScrub: { en: 'Select an era', fa: 'انتخاب یک دوره' },

    fTitle: { en: 'The meaning landscape', fa: 'Meaning landscape' },
    fCaption: {
      en: 'Conceptual analogy only: words with similar meanings sit near each other. (No math in this course.)',
      fa: 'فقط یک تشبیه مفهومی: واژه‌های هم‌معنا به هم نزدیک‌اند. (در این دوره ریاضی نداریم.)',
    },
    fHint: { en: 'Click a building to highlight its neighbours.', fa: 'روی ساختمانی کلیک کنید تا همسایگانش روشن شوند.' },
    fDistricts: {
      en: 'Districts: everyday life, engineering, emotions, science',
      fa: 'ناحیه‌ها: زندگی روزمره، مهندسی، هیجان‌ها، علوم',
    },

    gTitle: { en: 'An agent in its environment', fa: 'یک agent در environment خود' },
    gCaption: {
      en: 'Aerospace example: an inspection agent observes the hangar, thinks, acts — and the environment reports back.',
      fa: 'نمونه هوافضایی: یک agent بازرسی آشیانه را می‌بیند، فکر می‌کند، اقدام می‌کند — و environment گزارش می‌دهد.',
    },
    gGoal: { en: 'Goal: inspect all marked points', fa: 'هدف: بازرسی همه نقاط علامت‌گذاری‌شده' },
    gStep: { en: 'Run one loop', fa: 'یک loop اجرا شود' },
    gReset: { en: 'Reset', fa: 'بازنشانی' },
    gThought: { en: 'Simulated thinking', fa: 'Simulated thinking' },
    gFeedback: { en: 'Environment feedback', fa: 'بازخورد environment' },
    gDone: { en: 'All points inspected.', fa: 'همه نقاط بازرسی شدند.' },

    iTitle: { en: 'Training and inference', fa: 'Training و inference' },
    iCaption: {
      en: 'Conceptual analogy only: training lets similar dots settle near each other; inference chooses a path between the settled dots. (No math in this course.)',
      fa: 'فقط تشبیه مفهومی: Training نقطه‌های مشابه را نزدیک هم جا می‌دهد؛ inference مسیری میان نقطه‌های جا گرفته انتخاب می‌کند. (در این دوره ریاضی نداریم.)',
    },
    iHint: {
      en: 'Run training first, then run inference to watch a path chosen between the dots.',
      fa: 'نخست Training را اجرا کنید، سپس inference را اجرا کنید تا انتخاب مسیر میان نقطه‌ها را ببینید.',
    },
    iTrain: { en: 'Run training', fa: 'اجرای Training' },
    iInfer: { en: 'Run inference', fa: 'اجرای inference' },
    iReset: { en: 'Reset', fa: 'بازنشانی' },
    iIdle: {
      en: 'Ready — dots are scattered. Run training.',
      fa: 'آماده — نقطه‌ها پراکنده‌اند. Training را اجرا کنید.',
    },
    iTraining: {
      en: 'Training — dots are moving into place…',
      fa: 'Training — نقطه‌ها در حال جا گرفتن‌اند…',
    },
    iTrained: {
      en: 'Training done — similar dots now sit near each other. Run inference.',
      fa: 'Training تمام شد — نقطه‌های مشابه اکنون نزدیک هم‌اند. inference را اجرا کنید.',
    },
    iInferring: {
      en: 'Inference — a path is being chosen between the dots…',
      fa: 'inference — مسیری میان نقطه‌ها انتخاب می‌شود…',
    },
    iDone: {
      en: 'Inference done — one chosen path now connects the dots.',
      fa: 'inference تمام شد — یک مسیر انتخاب‌شده اکنون نقطه‌ها را به هم وصل می‌کند.',
    },

    hTitle: { en: 'Three machines people call “AI”', fa: 'سه ماشین که همه به آن‌ها «هوش مصنوعی» می‌گویند' },
    hCaption: {
      en: 'Toggle between them to see how their inputs and outputs differ.',
      fa: 'بین آن‌ها جابه‌جا شوید تا تفاوت ورودی و خروجی‌شان را ببینید.',
    },
    hDeterministic: { en: 'Deterministic', fa: 'قطعی' },
    hScientific: { en: 'Scientific / computational', fa: 'علمی / محاسباتی' },
    hGenerative: { en: 'Generative (what society calls AI)', fa: 'Generative (آن‌چه جامعه هوش مصنوعی می‌نامد)' },
    hInput: { en: 'Input', fa: 'ورودی' },
    hOutput: { en: 'Output', fa: 'خروجی' },
    hMachine: { en: 'Machine', fa: 'ماشین' },

    roadmapTitle: { en: 'The course map', fa: 'نقشه دوره' },
    roadmapCaption: {
      en: 'Eight steps, two hours — from “what is AI” to a working picture of agents.',
      fa: 'هشت گام، دو ساعت — از «هوش مصنوعی چیست» تا تصویری کارآمد از agent‌ها.',
    },
    roadmapPick: { en: 'Click a stop to jump there.', fa: 'روی هر ایستگاه کلیک کنید تا بروید.' },
  },

  roadmap: {
    laterLabel: { en: 'Later courses (not covered here)', fa: 'دوره‌های بعدی (اینجا پوشش داده نمی‌شوند)' },
    agenticDeep: { en: 'Agentic AI', fa: 'Agentic AI' },
    agenticDeepDesc: {
      en: 'The Markdown standard, agent environments, and agent modes.',
      fa: 'استاندارد Markdown، environment‌های agent و modes مربوط به agent.',
    },
    mcp: { en: 'AI Interfacing with Things', fa: 'AI Interfacing with Things' },
    mcpDesc: {
      en: 'The MCP standard, Skills, and Tools — project-based.',
      fa: 'استاندارد MCP، Skill‌ها و Tools — پروژه‌محور.',
    },
    logistics: { en: 'Logistics of AI', fa: 'لجستیک هوش مصنوعی' },
    logisticsDesc: {
      en: 'What it takes to run AI systems at scale (separate course).',
      fa: 'اجرای سامانه‌های هوش مصنوعی در مقیاس بزرگ (دوره جداگانه).',
    },
  },
} as const

export type UiDict = typeof ui

/** Type-safe lookup helpers. */
export function tr(bi: Bi, lang: Lang): string {
  return bi[lang]
}

export function trList(bi: BiList, lang: Lang): string[] {
  return bi[lang]
}
