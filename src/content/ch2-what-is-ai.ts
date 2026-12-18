import type { Chapter } from '../data/types'

export const chWhatIsAI: Chapter = {
  meta: {
    id: 'what-is-ai',
    num: 1,
    minutes: 20,
    title: { en: 'What is AI?', fa: 'هوش مصنوعی چیست؟' },
    animations: ['H'],
  },
  objectives: {
    en: [
      'Tell apart deterministic systems, scientific/computational AI, and generative AI.',
      'Explain why the “AI” in the news is only one slice of the scientific field.',
      'Classify a few real examples into the right category.',
    ],
    fa: [
      'سامانه‌های قطعی، هوش مصنوعی علمی/محاسباتی و Generative AI را از هم تفکیک کنید.',
      'توضیح دهید چرا «هوش مصنوعی» خبرها فقط بخشی از آن حوزه علمی است.',
      'چند نمونه واقعی را در دسته درست جای‌دهی کنید.',
    ],
  },
  blocks: [
    { t: 'p', text: {
      en: 'People use the word “AI” for three very different things — and only two of them are really AI. Sorting them out once will make every later conversation about AI clearer.',
      fa: 'مردم واژه «هوش مصنوعی» را برای سه چیز بسیار متفاوت به کار می‌برند — و تنها دو تای آن‌ها واقعاً هوش مصنوعی‌اند. یک بار آن‌ها را از هم تفکیک کنید تا همه گفت‌وگوهای بعدی‌تان روشن‌تر شود.',
    } },
    { t: 'h', text: { en: '1. Deterministic systems', fa: '۱. سامانه‌های قطعی' } },
    { t: 'p', text: {
      en: 'A deterministic {{deterministic}} program does exactly what its hand-written rules say: the same input always gives the same output. A payroll script, a thermostat, a spreadsheet formula. These are engineering — accurate and repeatable, but nothing is learned from examples, and we normally do not call them AI.',
      fa: 'یک برنامه {{deterministic}} دقیقاً همان کاری را می‌کند که قواعد دست‌نویس‌شده‌اش می‌گویند: همان ورودی همیشه همان خروجی را می‌دهد. برنامه حقوق، ترموستات، فرمول صفحه‌گسترده. این‌ها مهندسی‌اند — دقیق و تکرارپذیر، اما هیچ چیزی از نمونه‌ها نمی‌آموزند، و معمولاً به آن‌ها هوش مصنوعی نمی‌گوییم.',
    } },
    { t: 'h', text: { en: '2. Scientific / computational AI', fa: '۲. هوش مصنوعی علمی / محاسباتی' } },
    { t: 'p', text: {
      en: 'The scientific field called {{ai}} studies how machines can search, plan, recognize patterns, learn from data, and make decisions — problems that historically required something we call intelligence. Classical search (a chess engine), predictive machine learning (a spam filter, a recommender system, fraud detection): in this chapter, {{scientific-ai}} means this non-generative part of the field. It is rigorous and decades old, and none of it is about writing text.',
      fa: 'حوزه علمی‌ای که {{ai}} نامیده می‌شود بررسی می‌کند که ماشین چگونه می‌تواند جست‌وجو کند، برنامه‌ریزی کند، الگو بشناسد، از داده بیاموزد و تصمیم بگیرد — مسائلی که در گذشته به چیزی نیاز داشتند که «هوش» می‌نامیم. جست‌وجوی کلاسیک (موتور شطرنج)، machine learning پیش‌بینانه (فیلتر هرزنامه، سامانهٔ توصیه‌گر، کشف تقلب): در این فصل، منظور از {{scientific-ai}} همین بخش غیرتولیدی حوزه است. دقیق‌اند و ده‌ها سال سابقه دارند و هیچ‌کدام دربارهٔ نوشتن متن نیستند.',
    } },
    { t: 'note', text: {
      en: 'The other half of AI today is {{predictive-ai}}. A spam filter, a fraud detector, a recommender, or a handwriting reader does not write a story: it learns from examples to output a label, a score, or a ranking. When a bank, a hospital, or a news feed says “AI”, this is usually what it means — part of the non-generative scientific field, not generative AI.',
      fa: 'نیمهٔ دیگر هوش مصنوعی امروز {{predictive-ai}} است. فیلتر هرزنامه، کشف تقلب، سامانهٔ توصیه‌گر یا تشخیص‌دهندهٔ دست‌نوشته داستانی نمی‌نویسد: از نمونه‌ها می‌آموزد تا برچسب، امتیاز یا رتبه‌بندی تولید کند. وقتی یک بانک، بیمارستان یا خبرخوان می‌گوید «هوش مصنوعی»، معمولاً منظور همین است — بخشی از حوزه علمی غیرتولیدی، نه Generative AI.',
    } },
    { t: 'h', text: { en: '3. Generative AI — what society calls “AI”', fa: '۳. Generative AI — آن‌چه جامعه «هوش مصنوعی» می‌نامد' } },
    { t: 'p', text: {
      en: 'When the news says “AI”, it usually means {{generative-ai}} — the newer, generative branch of the same field: systems like {{llm}}s that produce new text, images, or code from patterns learned during training. It feels like intelligence because the output is fluent and novel — but the mechanism is prediction, not understanding (we will see exactly how in the next chapter).',
      fa: 'وقتی رسانه‌ها از «هوش مصنوعی» حرف می‌زنند، معمولاً منظورشان {{generative-ai}} است — شاخهٔ تازه‌تر و تولیدی همان حوزه: سامانه‌هایی مانند {{llm}} که متن، تصویر یا کد جدیدی از الگوهای آموخته‌شده در دوره آموزش تولید می‌کنند. شبیه هوش به نظر می‌رسد، چون خروجی روان و تازه است — اما مکانیسم آن prediction است، نه درک (در فصل بعد دقیقاً می‌بینیم چگونه).',
    } },
    { t: 'note', text: {
      en: 'A useful test — what is doing the work? Ordinary deterministic software follows hand-written rules along one fixed path. Predictive machine learning gets its behaviour from examples. Generative AI does that and then writes new text, images, or code instead of a label or a score. A classical game engine is a borderline case: its rules are hand-written, but it searches a space of moves, which is why it sits in the AI tradition.',
      fa: 'یک آزمون ساده — چه چیزی کار را انجام می‌دهد؟ نرم‌افزار قطعی معمولی از قواعد دست‌نویس در یک مسیر ثابت پیروی می‌کند. machine learning پیش‌بینانه رفتارش را از نمونه‌ها می‌گیرد. Generative AI همین کار را می‌کند و به‌جای برچسب یا امتیاز، متن، تصویر یا کد تازه می‌نویسد. موتور بازی کلاسیک حالت مرزی است: قواعدش دست‌نویس‌اند، اما در فضایی از حرکت‌ها جست‌وجو می‌کند؛ به همین دلیل در سنت هوش مصنوعی جای می‌گیرد.',
    } },
    { t: 'key', text: {
      en: 'The “AI” in the news is generative AI — the newest, most visible branch of a much older scientific field that also includes classical search and predictive machine learning. Hand-written deterministic rules are not AI at all — just engineering that quietly runs most of the world’s software.',
      fa: '«هوش مصنوعی» خبرها همان Generative AI است — تازه‌ترین و پرسروصداترین شاخهٔ یک حوزه علمی بسیار قدیمی‌تر که جست‌وجوی کلاسیک و machine learning پیش‌بینانه را هم در بر می‌گیرد. قواعد قطعی دست‌نویس اصلاً هوش مصنوعی نیستند — فقط مهندسی‌ای که در سکوت بخش بزرگی از نرم‌افزارهای جهان را می‌چرخاند.',
    } },
  ],
  check: {
    q: {
      en: 'A chatbot writes a brand-new poem in the style you ask for. Which kind of AI is this?',
      fa: 'یک chatbot شعری کاملاً تازه را دقیقاً در همان سبکی که بخواهید می‌نویسد. این کدام نوع هوش مصنوعی است؟',
    },
    options: {
      en: [
        'A deterministic system',
        'Classical/scientific AI only — search or prediction, not generation',
        'Generative AI',
        'None — it is just a database lookup',
      ],
      fa: [
        'یک سامانه قطعی',
        'فقط هوش مصنوعی کلاسیک/علمی — جست‌وجو یا prediction، نه تولید',
        'Generative AI',
        'هیچ‌کدام — فقط جست‌وجو در یک database است',
      ],
    },
    answer: 2,
    explain: {
      en: 'It creates a novel output from learned patterns — that is generative AI. A deterministic system would always produce the same poem for the same request.',
      fa: 'خروجی نو و جدیدی از الگوهای آموخته‌شده می‌سازد — این یعنی Generative AI. یک سامانه قطعی برای همان درخواست همیشه همان شعر را تحویل می‌داد.',
    },
  },
  scenario: {
    q: {
      en: 'A hospital uses a system that flags scans that look suspicious. It learned from thousands of labeled scans, and a radiologist reviews every flag. Which label fits best?',
      fa: 'بیمارستانی سامانه‌ای به کار می‌برد که اسکن‌های مشکوک را علامت می‌زند. این سامانه از هزاران اسکن برچسب‌دار آموخته است و یک رادیولوژیست هر علامت را بررسی می‌کند. کدام برچسب مناسب‌تر است؟',
    },
    options: {
      en: [
        'A deterministic system — hand-written rules, no training data',
        'Generative AI — it creates new scans',
        'Not AI — it is only a database lookup',
        'Scientific/computational AI — predictive machine learning',
      ],
      fa: [
        'یک سامانه قطعی — قواعد دست‌نویس، بدون داده آموزشی',
        'Generative AI — اسکن‌های تازه‌ای می‌سازد',
        'هوش مصنوعی نیست — فقط جست‌وجو در یک database است',
        'هوش مصنوعی علمی/محاسباتی — machine learning پیش‌بینانه',
      ],
    },
    answer: 3,
    explain: {
      en: 'It learned from examples to output a flag — a prediction, not hand-written rules and not generated text. A human still reviews each flag.',
      fa: 'از نمونه‌ها آموخته تا علامت بزند — یک prediction، نه قواعد دست‌نویس و نه متن تولیدشده. همچنان انسان هر علامت را بررسی می‌کند.',
    },
  },
}
