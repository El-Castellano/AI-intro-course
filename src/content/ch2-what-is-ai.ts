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
      'سامانه‌های قطعی، هوش مصنوعی علمی/محاسباتی و هوش مصنوعی تولیدی را از هم تفکیک کنید.',
      'توضیح دهید چرا «هوش مصنوعی» خبرها فقط بخشی از آن حوزه علمی است.',
      'چند نمونه واقعی را در دسته درست جای‌دهی کنید.',
    ],
  },
  blocks: [
    { t: 'p', text: {
      en: 'The word “AI” is used for at least three different things. Sorting them out once will make every later conversation about AI clearer.',
      fa: 'واژه «هوش مصنوعی» دست‌کم برای سه چیز مختلف به کار می‌رود. یک بار آن‌ها را از هم تفکیک کنید، همه گفت‌وگوهای بعدی‌تان روشن‌تر می‌شود.',
    } },
    { t: 'h', text: { en: '1. Deterministic systems', fa: '۱. سامانه‌های قطعی' } },
    { t: 'p', text: {
      en: 'A deterministic {{deterministic}} program follows fixed rules: the same input always gives the same output. A payroll script, a thermostat, a spreadsheet formula. These are engineering — accurate and repeatable, but they do not learn or adapt, and we normally do not call them AI.',
      fa: 'یک برنامه {{deterministic}} از قواعد ثابَت پیروی می‌کند: همان ورودی همیشه همان خروجی را می‌دهد. برنامه حقوق، ترموستات، فرمول صفحه‌گسترده. این‌ها مهندسی‌اند — دقیق و تکرارپذیر، اما چیزی نمی‌آموزند و سازگار نمی‌شوند و معمولاً به آن‌ها هوش مصنوعی نمی‌گوییم.',
    } },
    { t: 'h', text: { en: '2. Scientific / computational AI', fa: '۲. هوش مصنوعی علمی / محاسباتی' } },
    { t: 'p', text: {
      en: 'The scientific field called {{ai}} studies how machines can search, plan, recognize patterns, and make decisions — problems that historically required something we call intelligence. A route planner finding the fastest path, a chess engine, a scheduling system: this is {{scientific-ai}}. It is rigorous and decades old, and much of it has nothing to do with writing text.',
      fa: 'حوزه علمی‌ای که به آن {{ai}} می‌گوییم بررسی می‌کند ماشین چگونه می‌تواند جست‌وجو کند، برنامه‌ریزی کند، الگو بشناسد و تصمیم بگیرد — مسائلی که تاریخاً به چیزی نیاز داشتند که هوش می‌نامیم. مسیریابی که سریع‌ترین راه را پیدا می‌کند، موتور شطرنج، سامانه زمان‌بندی: این‌ها {{scientific-ai}} هستند. دقیق و ده‌ها ساله‌اند و بخش بزرگی از آن‌ها هیچ ربطی به نوشتن متن ندارد.',
    } },
    { t: 'h', text: { en: '3. Generative AI — what society calls “AI”', fa: '۳. هوش مصنوعی تولیدی — آن‌چه جامعه «هوش مصنوعی» می‌نامد' } },
    { t: 'p', text: {
      en: 'When the news says “AI”, it usually means {{generative-ai}}: systems like {{llm}}s that produce new text, images, or code from patterns learned during training. It feels like intelligence because the output is fluent and novel — but the mechanism is prediction, not understanding (we will see exactly how in the next chapter).',
      fa: 'وقتی رسانه‌ها از «هوش مصنوعی» حرف می‌زنند، معمولاً منظورشان {{generative-ai}} است: سامانه‌هایی مانند {{llm}}ها که متن، تصویر یا کد جدیدی از الگوهای آموخته‌شده در دوره آموزش تولید می‌کنند. شبیه هوش به نظر می‌رسد چون خروجی روان و تازه است — اما مکانیسم آن پیش‌بینی است، نه درک (در فصل بعد دقیقاً می‌بینیم چگونه).',
    } },
    { t: 'note', text: {
      en: 'A useful test: a deterministic system never surprises you (same input, same output); a generative system can produce something new every time — and can be wrong in new ways, too.',
      fa: 'یک آزمون ساده: یک سامانه قطعی هرگز غافلگیرتان نمی‌کند (همان ورودی، همان خروجی)؛ یک سامانه تولیدی می‌تواند هر بار چیز تازه‌ای بسازد — و البته به شکل‌های تازه‌ای هم می‌تواند اشتباه کند.',
    } },
    { t: 'key', text: {
      en: 'The “AI” in the news is generative AI — one narrow slice of a much older, broader scientific field. Deterministic rules are the third family, and they quietly run most of the world’s software.',
      fa: '«هوش مصنوعی» خبرها همان هوش مصنوعی تولیدی است — بخشی باریک از یک حوزه علمی بسیار قدیمی‌تر و وسیع‌تر. قواعد قطعی خانواده سوم‌اند و در سکوت، بخش بزرگی از نرم‌افزارهای جهان را می‌چرخانند.',
    } },
  ],
  check: {
    q: {
      en: 'A chatbot writes a brand-new poem in the style you ask for. Which kind of AI is this?',
      fa: 'یک چت‌بات شعری کاملاً تازه را دقیقاً در همان سبکی که بخواهید می‌نویسد. این کدام نوع هوش مصنوعی است؟',
    },
    options: {
      en: [
        'Generative AI',
        'A deterministic system',
        'Scientific/computational AI only',
        'None — it is just a database lookup',
      ],
      fa: [
        'هوش مصنوعی تولیدی',
        'یک سامانه قطعی',
        'فقط هوش مصنوعی علمی/محاسباتی',
        'هیچ‌کدام — فقط جست‌وجو در یک پایگاه داده است',
      ],
    },
    answer: 0,
    explain: {
      en: 'It creates a novel output from learned patterns — that is generative AI. A deterministic system would always produce the same poem for the same request.',
      fa: 'خروجی نو و جدیدی از الگوهای آموخته‌شده می‌سازد — این یعنی هوش مصنوعی تولیدی. یک سامانه قطعی برای همان درخواست همیشه همان شعر را تحویل می‌داد.',
    },
  },
}
