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
    myth: { en: '“AI is just a database.”', fa: '«هوش مصنوعی همان database است.»' },
    truth: {
      en: 'A database stores records you can look up. A model learned patterns from training text and generates new continuations — it has no answer table to search.',
      fa: 'database رکوردهایی ذخیره می‌کند که می‌توان جست‌وجویشان کرد. model از متن آموزشی الگو آموخته و ادامه‌های نو تولید می‌کند — جدولی از پاسخ برای جست‌وجو ندارد.',
    },
  },
  {
    id: 'knows-answer',
    myth: { en: '“The model knows the answer.”', fa: '«model پاسخ را می‌داند.»' },
    truth: {
      en: 'It estimates what would plausibly come next. It can be confidently wrong (hallucination) — which is why important outputs need checking.',
      fa: 'model آنچه محتمل است را تخمین می‌زند. می‌تواند با اطمینان اشتباه کند (hallucination) — به همین دلیل خروجی‌های مهم باید بررسی شوند.',
    },
  },
  {
    id: 'understands',
    myth: { en: '“It understands what it says.”', fa: '«معنای آنچه می‌گوید را می‌فهمد.»' },
    truth: {
      en: 'It predicts likely next chunks from patterns in text. The output can be useful and accurate — but no one checks the sense as it is generated, which is why it can be fluent and wrong at the same time.',
      fa: 'model chunk بعدی محتمل را از الگوهای متن prediction می‌کند. خروجی می‌تواند سودمند و درست باشد — اما هنگام تولید، کسی معنا را بررسی نمی‌کند؛ به همین دلیل می‌تواند هم روان باشد و هم نادرست.',
    },
  },
  {
    id: 'longer-prompt',
    myth: { en: '“An agent is just a chatbot with a longer prompt.”', fa: '«agent فقط یک chatbot با prompt بلندتر است.»' },
    truth: {
      en: 'A longer prompt changes what the model conditions on; it adds no environment, no actions, and no loop. An agent needs a loop in an environment where its actions have effects — a different setup, not a longer message.',
      fa: 'prompt بلندتر فقط context را عوض می‌کند؛ نه environment‌ای اضافه می‌کند، نه اقدام‌ها، نه loop. agent به loop در یک environment نیاز دارد که اقدام‌هایش در آنجا اثر بگذارند — ساختاری متفاوت، نه پیامی بلندتر.',
    },
  },
  {
    id: 'bigger-is-better',
    myth: { en: '“A bigger model can’t be wrong.”', fa: '«model بزرگ‌تر نمی‌تواند اشتباه کند.»' },
    truth: {
      en: 'Size improves fluency and range, not a guarantee of truth. Every model predicts plausible continuations and can hallucinate; checking still matters.',
      fa: 'اندازه، روانی و گستره را بهتر می‌کند، نه تضمین درستی را. هر model ادامه‌های محتمل را prediction می‌کند و می‌تواند hallucination داشته باشد؛ بررسی همچنان مهم است.',
    },
  },
  {
    id: 'fluency-accuracy',
    myth: { en: '“If it sounds right, it is right.”', fa: '«اگر درست به نظر برسد، پس درست است.»' },
    truth: {
      en: 'Fluency and accuracy are different things. The model optimizes for plausible text, not verified truth — verify anything that matters.',
      fa: 'روانی و درستی دو چیز جدا هستند. model برای متن محتمل بهینه می‌شود، نه برای حقیقتِ راستی‌آزمایی‌شده — هرچه اهمیت دارد را راستی‌آزمایی کنید.',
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
      en: [
        'An autonomous agent that plans several steps ahead',
        'A deterministic system of fixed hand-written rules',
        'A generative language model that writes new text',
        'A predictive machine-learning model that labels data',
      ],
      fa: [
        'یک agent خودمختار که از پیش چند گام برنامه‌ریزی می‌کند',
        'یک سامانهٔ قطعی با قواعد ثابت و دست‌نویس',
        'یک Language Model تولیدی که متن تازه می‌نویسد',
        'یک مدل machine learning پیش‌بینانه که داده را برچسب می‌زند',
      ],
    },
    answer: 1,
    explain: {
      en: 'Fixed rules, same input → same output: deterministic. No learning, no generation, no loop.',
      fa: 'قواعد ثابت، همان ورودی ← همان خروجی: deterministic. نه یادگیری در کار است، نه تولید، نه loop.',
    },
  },
  {
    id: 'q2',
    q: {
      en: 'Which one is generative AI?',
      fa: 'کدام یک Generative AI است؟',
    },
    options: {
      en: [
        'A spreadsheet formula calculating monthly totals',
        'A shortest-path route planner for drivers',
        'A system writing a new story from a prompt',
        'A payroll script printing monthly payslips',
      ],
      fa: [
        'فرمول صفحه‌گسترده برای جمع هزینه‌های ماهانه',
        'مسیریاب کوتاه‌ترین مسیر برای رانندگان',
        'سامانه‌ای که از یک prompt داستان کوتاه تازه‌ای می‌نویسد',
        'برنامه حقوق برای چاپ فیش‌های ماهانه',
      ],
    },
    answer: 2,
    explain: {
      en: 'It creates novel text from learned patterns — the defining trait of generative AI.',
      fa: 'متن تازه‌ای از الگوهای آموخته‌شده می‌سازد — ویژگی تعیین‌کننده Generative AI.',
    },
  },
  {
    id: 'q3',
    q: {
      en: 'At each step, what does a language model actually do?',
      fa: 'Language Model در هر گام واقعاً چه می‌کند؟',
    },
    options: {
      en: [
        'Searches a fact database for the correct answer',
        'Reads the whole internet live on every step',
        'Waits for a human to confirm each word',
        'Predicts a likely next chunk from the context',
      ],
      fa: [
        'در یک database دنبال پاسخ درست می‌گردد',
        'در هر گام کل اینترنت را به‌صورت زنده می‌خواند',
        'منتظر تأیید انسان برای هر واژه می‌ماند',
        'یک chunk بعدی محتمل را از context پیش‌بینی می‌کند',
      ],
    },
    answer: 3,
    explain: {
      en: 'Score candidates from context, pick one, append it, repeat. Prediction, not lookup.',
      fa: 'امتیازدهی به گزینه‌ها از context، انتخاب، افزودن، تکرار. prediction، نه جست‌وجو.',
    },
  },
  {
    id: 'q4',
    q: {
      en: 'What did the move from Assembly to Python mainly change?',
      fa: 'گذار از Assembly به Python عمدتاً چه چیزی را عوض کرد؟',
    },
    options: {
      en: [
        'Who can instruct the machine, and how much it does alone',
        'How much faster the same instructions execute on the same hardware',
        'Whether programs can contain mistakes and ever need debugging',
        'Which physical hardware is required to run any program at all',
      ],
      fa: [
        'اینکه چه کسی می‌تواند به ماشین دستور دهد و ماشین خودش چقدر انجام می‌دهد',
        'اینکه همان دستورها روی همان سخت‌افزار چقدر سریع‌تر اجرا می‌شوند',
        'اینکه آیا برنامه‌ها می‌توانند اشتباه داشته باشند و به اشکال‌زدایی نیاز پیدا کنند',
        'اینکه برای اجرای هر برنامه چه سخت‌افزار فیزیکی لازم است',
      ],
    },
    answer: 0,
    explain: {
      en: 'The through-line of the history chapter is who can instruct the machine and how much it does on its own — not raw execution speed. Easier instruction + more machine agency at every step.',
      fa: 'محور فصل تاریخ این است که چه کسی می‌تواند به ماشین دستور دهد و ماشین خودش چقدر انجام می‌دهد — نه سرعت خام اجرا. در هر گام، دستور دادن آسان‌تر و agency ماشین بیشتر.',
    },
  },
  {
    id: 'q5',
    q: {
      en: 'In a train of thought, what is fed back into the model?',
      fa: 'در یک Train of thought، چه چیزی به model بازخورد داده می‌شود؟',
    },
    options: {
      en: [
        'A human expert’s correction at every step',
        'A random, unrelated sentence from elsewhere',
        'The model’s own previous output, as input',
        'Nothing — the answer appears in one shot',
      ],
      fa: [
        'تصحیح یک متخصص انسانی در هر مرحله',
        'یک جمله تصادفی و نامرتبط از جای دیگر',
        'خروجی قبلی خودِ model، به‌عنوان ورودی',
        'هیچ — پاسخ در یک نوبت ظاهر می‌شود',
      ],
    },
    answer: 2,
    explain: {
      en: 'Output → input, one link at a time. That feedback loop is what builds the chain — simulated thinking.',
      fa: 'خروجی ← ورودی، گام به گام. همین loop بازخورد زنجیره را می‌سازد — simulated thinking.',
    },
  },
  {
    id: 'q6',
    q: {
      en: 'What turns a language model into an agent?',
      fa: 'چه چیزی یک Language Model را به agent تبدیل می‌کند؟',
    },
    options: {
      en: [
        'A longer and more detailed system prompt',
        'A larger number of parameters in the model',
        'Being connected to the internet in real time',
        'An environment to act in, run inside a loop',
      ],
      fa: [
        'یک prompt سیستمی بلندتر و دقیق‌تر',
        'تعداد پارامترهای بیشتر در model',
        'اتصال به اینترنت به‌صورت زنده',
        'یک environment برای اقدام، در یک loop',
      ],
    },
    answer: 3,
    explain: {
      en: 'Model + environment + decisions/actions, repeated in a loop — with simulated thinking as the planning layer. Without the environment and the loop, it is still just a chatbot.',
      fa: 'model + environment + تصمیم‌ها/اقدام‌ها، تکرارشونده در یک loop — و simulated thinking به‌عنوان لایهٔ برنامه‌ریزی. بدون environment و loop، همچنان فقط یک chatbot است.',
    },
  },
  {
    id: 'q7',
    q: {
      en: 'What is the correct order of the agent loop?',
      fa: 'ترتیب درست Agent loop چیست؟',
    },
    options: {
      en: [
        'Act → observe → think → act',
        'Observe → think → act → observe',
        'Think → act → think → act',
        'Observe → act → think → act',
      ],
      fa: [
        'اقدام ← مشاهده ← تفکر ← اقدام',
        'مشاهده ← تفکر ← اقدام ← مشاهده',
        'تفکر ← اقدام ← تفکر ← اقدام',
        'مشاهده ← اقدام ← تفکر ← اقدام',
      ],
    },
    answer: 1,
    explain: {
      en: 'You must see the world first, decide what to do, do it — then look again, because your action changed things.',
      fa: 'اول باید دنیا را ببینید، تصمیم بگیرید، اقدام کنید — و دوباره نگاه کنید، چون اقدام شما چیزها را عوض کرده است.',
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
        'They are plausible continuations and can be wrong',
        'They are copied verbatim from a fact table',
        'They are always correct once the model is large',
        'They are human thoughts translated into machine code',
      ],
      fa: [
        'ادامه‌های محتمل‌اند و می‌توانند نادرست باشند',
        'کلمه به کلمه از جدول واقعیت‌ها کپی شده‌اند',
        'با بزرگ‌تر شدن model همیشه درست‌اند',
        'اندیشه‌های انسانی‌اند که به کد ماشین ترجمه شده‌اند',
      ],
    },
    answer: 0,
    explain: {
      en: 'Prediction optimizes for plausibility, not truth. That is why misconceptions like “it knows the answer” are risky.',
      fa: 'prediction برای محتمل بودن بهینه می‌شود، نه برای حقیقت. به همین دلیل باورهایی مثل «پاسخ را می‌داند» خطرناک‌اند.',
    },
  },
]
