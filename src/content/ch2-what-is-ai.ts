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
      en: 'People use the word “AI” for three different families of software — and only two of them are really AI. Sorting them out once will make every later conversation about AI clearer.',
      fa: 'مردم واژه «هوش مصنوعی» را برای سه خانوادهٔ متفاوت از نرم‌افزار به کار می‌برند — و تنها دو تای آن‌ها واقعاً هوش مصنوعی‌اند. یک بار آن‌ها را از هم تفکیک کنید تا همه گفت‌وگوهای بعدی‌تان روشن‌تر شود.',
    } },
    { t: 'h', text: { en: '1. Deterministic systems', fa: '۱. سامانه‌های قطعی' } },
    { t: 'p', text: {
      en: 'A deterministic {{deterministic}} program follows fixed rules: the same input always gives the same output. A payroll script, a thermostat, a spreadsheet formula. These are engineering — accurate and repeatable, but they do not learn or adapt, and we normally do not call them AI.',
      fa: 'یک برنامه {{deterministic}} از قواعد ثابت پیروی می‌کند: همان ورودی همیشه همان خروجی را می‌دهد. برنامه حقوق، ترموستات، فرمول صفحه‌گسترده. این‌ها مهندسی‌اند — دقیق و تکرارپذیر، اما چیزی نمی‌آموزند و سازگار نمی‌شوند، و به همین دلیل معمولاً به آن‌ها هوش مصنوعی نمی‌گوییم.',
    } },
    { t: 'h', text: { en: '2. Scientific / computational AI', fa: '۲. هوش مصنوعی علمی / محاسباتی' } },
    { t: 'p', text: {
      en: 'The scientific field called {{ai}} studies how machines can search, plan, recognize patterns, learn from data, and make decisions — problems that historically required something we call intelligence. A route planner finding the fastest path, a chess engine, a spam filter, a recommender system: this is {{scientific-ai}}. It is rigorous and decades old, and most of it — including the predictive machine learning behind recommendations and fraud detection — has nothing to do with writing text.',
      fa: 'حوزه علمی‌ای که {{ai}} نامیده می‌شود بررسی می‌کند که ماشین چگونه می‌تواند جست‌وجو کند، برنامه‌ریزی کند، الگو بشناسد، از داده بیاموزد و تصمیم بگیرد — مسائلی که در گذشته به چیزی نیاز داشتند که «هوش» می‌نامیم. مسیریابی که سریع‌ترین راه را پیدا می‌کند، موتور شطرنج، فیلتر هرزنامه، سامانهٔ توصیه‌گر: این‌ها {{scientific-ai}} هستند. دقیق‌اند و ده‌ها سال سابقه دارند، و بیشترشان — از جمله machine learning پیش‌بینانه پشت پیشنهادها و کشف تقلب — هیچ ربطی به نوشتن متن ندارد.',
    } },
    { t: 'note', text: {
      en: 'The other half of AI today is {{predictive-ai}}. A spam filter, a fraud detector, a recommender, or a handwriting reader does not write a story: it learns from examples to output a label, a score, or a ranking. When a bank, a hospital, or a news feed says “AI”, this is usually what it means — part of scientific/computational AI, not generative AI.',
      fa: 'نیمهٔ دیگر هوش مصنوعی امروز {{predictive-ai}} است. فیلتر هرزنامه، کشف تقلب، سامانهٔ توصیه‌گر یا تشخیص‌دهندهٔ دست‌نوشته داستانی نمی‌نویسد: از نمونه‌ها می‌آموزد تا برچسب، امتیاز یا رتبه‌بندی تولید کند. وقتی یک بانک، بیمارستان یا خبرخوان می‌گوید «هوش مصنوعی»، معمولاً منظور همین است — بخشی از هوش مصنوعی علمی/محاسباتی، نه Generative AI.',
    } },
    { t: 'h', text: { en: '3. Generative AI — what society calls “AI”', fa: '۳. Generative AI — آن‌چه جامعه «هوش مصنوعی» می‌نامد' } },
    { t: 'p', text: {
      en: 'When the news says “AI”, it usually means {{generative-ai}}: systems like {{llm}}s that produce new text, images, or code from patterns learned during training. It feels like intelligence because the output is fluent and novel — but the mechanism is prediction, not understanding (we will see exactly how in the next chapter).',
      fa: 'وقتی رسانه‌ها از «هوش مصنوعی» حرف می‌زنند، معمولاً منظورشان {{generative-ai}} است: سامانه‌هایی مانند {{llm}} که متن، تصویر یا کد جدیدی از الگوهای آموخته‌شده در دوره آموزش تولید می‌کنند. شبیه هوش به نظر می‌رسد، چون خروجی روان و تازه است — اما مکانیسم آن prediction است، نه درک (در فصل بعد دقیقاً می‌بینیم چگونه).',
    } },
    { t: 'note', text: {
      en: 'A useful test: a deterministic system follows fixed rules, so it always gives the same output for the same input. A generative system computes its output from learned probabilities — it can produce something new, and be wrong in new ways, too.',
      fa: 'یک آزمون ساده: سامانه قطعی از قواعد ثابت پیروی می‌کند، پس برای یک ورودی همیشه همان خروجی را می‌دهد. سامانه Generative خروجی‌اش را از احتمال‌های آموخته‌شده محاسبه می‌کند — می‌تواند چیز تازه‌ای بسازد و به شکل‌های تازه‌ای هم اشتباه کند.',
    } },
    { t: 'key', text: {
      en: 'The “AI” in the news is generative AI — one narrow slice of a much older, broader scientific field that also includes predictive machine learning and classical search. Deterministic rules are the third family, but they are not AI at all — just engineering that quietly runs most of the world’s software.',
      fa: '«هوش مصنوعی» خبرها همان Generative AI است — بخشی باریک از یک حوزه علمی بسیار قدیمی‌تر و وسیع‌تر که machine learning پیش‌بینانه و جست‌وجوی کلاسیک را هم در بر می‌گیرد. قواعد قطعی خانواده سوم‌اند، اما اصلاً هوش مصنوعی نیستند — فقط مهندسی‌ای که در سکوت بخش بزرگی از نرم‌افزارهای جهان را می‌چرخاند.',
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
        'Scientific/computational AI only',
        'Generative AI',
        'None — it is just a database lookup',
      ],
      fa: [
        'یک سامانه قطعی',
        'فقط هوش مصنوعی علمی/محاسباتی',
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
        'A deterministic system — fixed rules, the same output every time',
        'Generative AI — it creates new scans',
        'Not AI — it is only a database lookup',
        'Scientific/computational AI — predictive machine learning',
      ],
      fa: [
        'یک سامانه قطعی — قواعد ثابت، هر بار همان خروجی',
        'Generative AI — اسکن‌های تازه‌ای می‌سازد',
        'هوش مصنوعی نیست — فقط جست‌وجو در یک database است',
        'هوش مصنوعی علمی/محاسباتی — machine learning پیش‌بینانه',
      ],
    },
    answer: 3,
    explain: {
      en: 'It learned from examples to output a flag — a prediction, not a fixed rule and not generated text. A human still reviews each flag.',
      fa: 'از نمونه‌ها آموخته تا علامت بزند — یک prediction، نه قاعده‌ای ثابت و نه متن تولیدشده. همچنان انسان هر علامت را بررسی می‌کند.',
    },
  },
}
