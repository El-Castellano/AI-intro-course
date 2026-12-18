import type { Bi, Question } from '../data/types'

/** Six misconception cards for the recap chapter (flip cards). */
export interface Misconception {
  id: string
  myth: Bi
  truth: Bi
}

export const misconceptions: Misconception[] = [
  {
    id: 'database',
    myth: { en: '“AI is just a database.”', fa: '«هوش مصنوعی همان پایگاه داده است.»' },
    truth: {
      en: 'A database stores records you can look up. A model learned patterns from training text and generates new continuations — it has no answer table to search.',
      fa: 'پایگاه داده رکوردهایی ذخیره می‌کند که می‌توان جست‌وجوشان کرد. مدل از متن آموزشی الگو آموخته و ادامه‌های نو تولید می‌کند — جدول پاسخی برای جست‌وجو ندارد.',
    },
  },
  {
    id: 'knows-answer',
    myth: { en: '“The model knows the answer.”', fa: '«مدل پاسخ را می‌داند.»' },
    truth: {
      en: 'It estimates what would plausibly come next. It can be confidently wrong (hallucination) — which is why important outputs need checking.',
      fa: 'آنچه محتمل می‌آید تخمین می‌زند. می‌تواند با اطمینان اشتباه کند (توهم) — به همین دلیل خروجی‌های مهم باید بررسی شوند.',
    },
  },
  {
    id: 'agents-chatbots',
    myth: { en: '“Agents are just chatbots.”', fa: '«عامل‌ها همان چت‌بات‌اند.»' },
    truth: {
      en: 'A chatbot only answers. An agent adds a loop and an environment: it observes, acts, and produces something beyond the reply.',
      fa: 'چت‌بات فقط پاسخ می‌دهد. عامل حلقه و محیط را اضافه می‌کند: مشاهده می‌کند، اقدام می‌کند و چیزی فراتر از پاسخ تولید می‌کند.',
    },
  },
  {
    id: 'human-mind',
    myth: { en: '“It thinks exactly like a human.”', fa: '«دقیقاً مثل انسان فکر می‌کند.»' },
    truth: {
      en: 'Simulated thinking is generated text fed back as input — useful chains of reasoning without feelings, awareness, or a mind.',
      fa: 'تفکر شبیه‌سازی‌شده متن تولیدشده‌ای است که به‌عنوان ورودی بازمی‌گردد — زنجیره‌های استدلال سودمند، بی‌احساس و بی‌آگاهی و بی‌ذهن.',
    },
  },
  {
    id: 'genai-is-all',
    myth: { en: '“Generative AI is all of AI.”', fa: '«هوش مصنوعی تولیدی همه هوش مصنوعی است.»' },
    truth: {
      en: 'Generative AI is one family. The scientific field also includes search, planning, optimization — and most software is still deterministic rules.',
      fa: 'هوش مصنوعی تولیدی فقط یک خانواده است. حوزه علمی جست‌وجو، برنامه‌ریزی و بهینه‌سازی را هم در بر می‌گیرد — و بیشتر نرم‌افزارها هنوز قواعد قطعی‌اند.',
    },
  },
  {
    id: 'fluency-accuracy',
    myth: { en: '“If it sounds right, it is right.”', fa: '«اگر درست به نظر برسد، پس درست است.»' },
    truth: {
      en: 'Fluency and accuracy are different things. The model optimizes for plausible text, not verified truth — verify anything that matters.',
      fa: 'روانی و درستی دو چیز جدا هستند. مدل برای متن محتمل بهینه می‌شود، نه برای حقیقتِ راستی‌آزمایی‌شده — هرچه اهمیت دارد را راستی‌آزمایی کنید.',
    },
  },
]

/** Final quiz: 8 questions, one per major idea. `id` is used for retry bookkeeping. */
export interface QuizQuestion extends Question {
  id: string
}

export const finalQuiz: QuizQuestion[] = [
  {
    id: 'q1',
    q: {
      en: 'A thermostat turns the heating on below a set temperature, every time, identically. What is it?',
      fa: 'یک ترموستات زیر دمای تنظیم‌شده، هر بار و دقیقاً یکسان، گرمایش را روشن می‌کند. آن چیست؟',
    },
    options: {
      en: ['A deterministic system', 'Generative AI', 'An agent', 'A language model'],
      fa: ['یک سامانه قطعی', 'هوش مصنوعی تولیدی', 'یک عامل', 'یک مدل زبانی'],
    },
    answer: 0,
    explain: {
      en: 'Fixed rules, same input → same output: deterministic. No learning, no generation, no loop.',
      fa: 'قواعد ثابت، همان ورودی ← همان خروجی: قطعی. نه یادگیری هست، نه تولید، نه حلقه.',
    },
  },
  {
    id: 'q2',
    q: {
      en: 'Which one is generative AI?',
      fa: 'کدام یک هوش مصنوعی تولیدی است؟',
    },
    options: {
      en: [
        'A system writing a new short story from a prompt',
        'A spreadsheet formula',
        'A shortest-path route planner',
        'A payroll script',
      ],
      fa: [
        'سامانه‌ای که از یک پرامپت داستان کوتاه جدیدی می‌نویسد',
        'فرمول صفحه‌گسترده',
        'مسیریاب کوتاه‌ترین مسیر',
        'برنامه حقوق',
      ],
    },
    answer: 0,
    explain: {
      en: 'It creates novel text from learned patterns — the defining trait of generative AI.',
      fa: 'متن نویی از الگوهای آموخته‌شده می‌سازد — ویژگی تعیین‌کننده هوش مصنوعی تولیدی.',
    },
  },
  {
    id: 'q3',
    q: {
      en: 'At each step, what does a language model actually do?',
      fa: 'مدل زبانی در هر گام واقعاً چه می‌کند؟',
    },
    options: {
      en: [
        'Predicts a likely next chunk of text from the context',
        'Searches a fact database for the correct answer',
        'Reads the whole internet live',
        'Waits for a human to confirm each word',
      ],
      fa: [
        'یک تکه بعدی محتمل را از بافت پیش‌بینی می‌کند',
        'در پایگاه داده واقعیت‌ها دنبال پاسخ درست می‌گردد',
        'کل اینترنت را به‌صورت زنده می‌خواند',
        'منتظر تأیید انسان برای هر واژه می‌ماند',
      ],
    },
    answer: 0,
    explain: {
      en: 'Score candidates from context, pick one, append it, repeat. Prediction, not lookup.',
      fa: 'امتیازدهی به گزینه‌ها از بافت، انتخاب، افزودن، تکرار. پیش‌بینی، نه جست‌وجو.',
    },
  },
  {
    id: 'q4',
    q: {
      en: 'What did the move from Assembly to Python mainly change?',
      fa: 'گذار از اسمبلی به پایتون عمدتاً چه چیزی را عوض کرد؟',
    },
    options: {
      en: [
        'Who can instruct the machine, and how much detail it handles itself',
        'Whether computers need electricity',
        'The speed of electricity in the wires',
        'Whether programs can make mistakes',
      ],
      fa: [
        'اینکه چه کسی می‌تواند به ماشین دستور دهد و ماشین خودش تا چه حد جزئیات را بر عهده گیرد',
        'اینکه کامپیوترها به برق نیاز دارند یا نه',
        'سرعت برق در سیم‌ها',
        'اینکه آیا برنامه‌ها می‌توانند اشتباه کنند یا نه',
      ],
    },
    answer: 0,
    explain: {
      en: 'The through-line of the history chapter: easier instruction + more machine agency at every step.',
      fa: 'محور فصل تاریخ: در هر گام، دستوردادن آسان‌تر و اختیار ماشین بیشتر.',
    },
  },
  {
    id: 'q5',
    q: {
      en: 'In a train of thought, what is fed back into the model?',
      fa: 'در زنجیره تفکر، چه چیزی به مدل بازخورد داده می‌شود؟',
    },
    options: {
      en: [
        'The model’s own previous output, as the next input',
        'A human expert’s correction each time',
        'A random unrelated sentence',
        'Nothing — the answer appears in one shot',
      ],
      fa: [
        'خروجی قبلی خودِ مدل، به‌عنوان ورودی بعدی',
        'تصحیح یک متخصص انسانی در هر مرحله',
        'یک جمله تصادفی و نامرتبط',
        'هیچ — پاسخ در یک نوبت ظاهر می‌شود',
      ],
    },
    answer: 0,
    explain: {
      en: 'Output → input, one link at a time. That feedback loop is what builds the chain — simulated thinking.',
      fa: 'خروجی ← ورودی، حلقه به حلقه. همین حلقه بازخورد زنجیره را می‌سازد — تفکر شبیه‌سازی‌شده.',
    },
  },
  {
    id: 'q6',
    q: {
      en: 'What turns a language model into an agent?',
      fa: 'یک مدل زبانی را چه چیزی به عامل تبدیل می‌کند؟',
    },
    options: {
      en: [
        'An environment to observe and act in, run inside a loop',
        'A longer system prompt',
        'A larger number of parameters',
        'Being connected to the internet',
      ],
      fa: [
        'محیطی برای مشاهده و اقدام، که در یک حلقه اجرا شود',
        'پرامپت سیستمی بلندتر',
        'تعداد پارامترهای بیشتر',
        'اتصال به اینترنت',
      ],
    },
    answer: 0,
    explain: {
      en: 'Model + simulated thinking + environment + decisions/actions, repeated. Without the environment and the loop, it is still just a chatbot.',
      fa: 'مدل + تفکر شبیه‌سازی‌شده + محیط + تصمیم‌ها/اقدام‌ها، تکرارشونده. بدون محیط و حلقه، همچنان فقط یک چت‌بات است.',
    },
  },
  {
    id: 'q7',
    q: {
      en: 'What is the correct order of the agent loop?',
      fa: 'ترتیب درست حلقه عامل چیست؟',
    },
    options: {
      en: [
        'Observe → think → act → observe',
        'Act → observe → think → act',
        'Think → act → think → act',
        'Observe → act → think → act',
      ],
      fa: [
        'مشاهده ← تفکر ← اقدام ← مشاهده',
        'اقدام ← مشاهده ← تفکر ← اقدام',
        'تفکر ← اقدام ← تفکر ← اقدام',
        'مشاهده ← اقدام ← تفکر ← اقدام',
      ],
    },
    answer: 0,
    explain: {
      en: 'You must see the world first, decide what to do, do it — then look again, because your action changed things.',
      fa: 'اول باید دنیا را ببینی، تصمیم بگیری، اقدام کنی — و دوباره نگاه کنی، چون اقدامت چیزها را عوض کرده است.',
    },
  },
  {
    id: 'q8',
    q: {
      en: 'Which statement about generated answers is honest?',
      fa: 'کدام گزاره درباره پاسخ‌های تولیدشده صادقانه است؟',
    },
    options: {
      en: [
        'They are plausible continuations and can be wrong — verify what matters',
        'They are copied verbatim from a fact table',
        'They are always correct once the model is large',
        'They are human thoughts translated into machine code',
      ],
      fa: [
        'ادامه‌های محتمل‌اند و می‌توانند نادرست باشند — آنچه اهمیت دارد را راستی‌آزمایی کنید',
        'کلمه به کلمه از جدول واقعیت‌ها کپی شده‌اند',
        'با بزرگ‌شدن مدل همیشه درست‌اند',
        'اندیشه‌های انسانی‌اند که به کد ماشین ترجمه شده‌اند',
      ],
    },
    answer: 0,
    explain: {
      en: 'Prediction optimizes for plausibility, not truth. That is why misconceptions like “it knows the answer” are risky.',
      fa: 'پیش‌بینی برای محتمل‌بودن بهینه می‌شود، نه برای حقیقت. به همین دلیل باورهایی مثل «پاسخ را می‌داند» خطرناک‌اند.',
    },
  },
]

