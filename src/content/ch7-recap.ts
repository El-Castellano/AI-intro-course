import type { Chapter } from '../data/types'

export const chRecap: Chapter = {
  meta: {
    id: 'recap',
    num: 6,
    minutes: 15,
    title: { en: 'Recap, misconceptions, quiz', fa: 'مرور، باورهای نادرست، آزمون' },
    animations: ['misconceptions'],
  },
  objectives: {
    en: [
      'Correct the most common misconceptions about AI and agents.',
      'Answer an eight-question quiz covering the whole course.',
      'Retry missed questions with hints until the ideas stick.',
    ],
    fa: [
      'رایج‌ترین باورهای نادرست درباره هوش مصنوعی و agent‌ها را اصلاح کنید.',
      'به هشت پرسش آزمون کل دوره پاسخ دهید.',
      'با راهنما، پاسخ‌های نادرست را دوباره بیازمایید تا ایده‌ها جا بیفتند.',
    ],
  },
  blocks: [
    { t: 'key', text: {
      en: 'If you remember one sentence: a language model predicts the next chunk, simulated thinking chains those predictions, and an agent runs that chain inside an environment until something gets done.',
      fa: 'اگر فقط یک جمله را نگه می‌دارید: Language Model chunk بعدی را پیش‌بینی می‌کند، simulated thinking این پیش‌بینی‌ها را زنجیر می‌کند، و agent آن زنجیره را در یک environment اجرا می‌کند تا کاری انجام شود.',
    } },
    { t: 'h', text: { en: 'The terms you now own', fa: 'واژه‌هایی که اکنون در اختیار دارید' } },
    { t: 'p', text: {
      en: 'Specialized terms stay in English in both languages. Here is the whole vocabulary in one place — one line each.',
      fa: 'واژه‌های تخصصی در هر دو زبان انگلیسی می‌مانند. اینجا کل واژگان یک‌جا آمده است — هر کدام یک سطر.',
    } },
    { t: 'table',
      head: [
        { en: 'Term', fa: 'واژه' },
        { en: 'One-line meaning', fa: 'معنای یک‌خطی' },
      ],
      rows: [
        [
          { en: 'Language Model (LLM)', fa: 'Language Model (LLM)' },
          { en: 'The prediction engine inside chatbots and agents: given context, it scores likely next chunks of text.', fa: 'موتور prediction درون chatbot‌ها و agent‌ها: با گرفتن context، به chunk‌های بعدی محتمل امتیاز می‌دهد.' },
        ],
        [
          { en: 'model', fa: 'model' },
          { en: 'A system that learned patterns from data and turns an input into a prediction.', fa: 'سامانه‌ای که از داده الگو آموخته و ورودی را به یک prediction تبدیل می‌کند.' },
        ],
        [
          { en: 'token / chunk', fa: 'token / chunk' },
          { en: 'A small piece of text — a whole word or a word-piece — handled at each step.', fa: 'تکهٔ کوچکی از متن — یک واژهٔ کامل یا بخشی از واژه — که در هر گام پردازش می‌شود.' },
        ],
        [
          { en: 'prompt / context', fa: 'prompt / context' },
          { en: 'What you send, plus everything already generated: everything the model sees before predicting.', fa: 'آنچه می‌فرستید به‌همراه هر آنچه تا اینجا تولید شده: هر آنچه model پیش از prediction می‌بیند.' },
        ],
        [
          { en: 'prediction', fa: 'prediction' },
          { en: 'Estimating the most plausible next chunk — not looking up a stored answer.', fa: 'تخمین محتمل‌ترین chunk بعدی — نه جست‌وجوی پاسخ ذخیره‌شده.' },
        ],
        [
          { en: 'attention', fa: 'attention' },
          { en: 'The model weighing which parts of the context matter most right now.', fa: 'اینکه model می‌سنجد کدام بخش‌های context اکنون بیشترین اهمیت را دارند.' },
        ],
        [
          { en: 'meaning space', fa: 'meaning space' },
          { en: 'Conceptual picture: words used in similar contexts end up near each other.', fa: 'تصویری مفهومی: واژه‌هایی که در context‌های مشابه به کار رفته‌اند، نزدیک هم می‌نشینند.' },
        ],
        [
          { en: 'training', fa: 'training' },
          { en: 'The phase where a model adjusts its internal layout from lots of examples — not a stored answer table.', fa: 'مرحله‌ای که model چیدمان درونی خود را از نمونه‌های فراوان تنظیم می‌کند — نه جدول پاسخ ذخیره‌شده.' },
        ],
        [
          { en: 'inference', fa: 'inference' },
          { en: 'Using a trained model to choose likely next chunks from a context, one step at a time.', fa: 'به‌کارگیری model آموزش‌دیده برای انتخاب chunk‌های بعدی محتمل از context، گام‌به‌گام.' },
        ],
        [
          { en: 'Generative AI', fa: 'Generative AI' },
          { en: 'Systems that produce new text, images, or code from learned patterns.', fa: 'سامانه‌هایی که از الگوهای آموخته‌شده متن، تصویر یا کد تازه تولید می‌کنند.' },
        ],
        [
          { en: 'deterministic system', fa: 'سامانهٔ قطعی' },
          { en: 'Hand-written fixed rules, no learning from examples: same input, same output. Engineering, not AI.', fa: 'قواعد ثابت دست‌نویس، بدون یادگیری از نمونه‌ها: همان ورودی، همان خروجی. مهندسی است، نه هوش مصنوعی.' },
        ],
        [
          { en: 'Train of thought / simulated thinking', fa: 'Train of thought / simulated thinking' },
          { en: 'Feeding the model’s own output back as input, step by step: reasoning-shaped text, not a mind.', fa: 'بازخورد دادن خروجی خودِ model به‌عنوان ورودی، گام‌به‌گام: متنی شبیه استدلال، نه یک ذهن.' },
        ],
        [
          { en: 'agent', fa: 'agent' },
          { en: 'A model placed in an environment, making decisions and taking actions in a loop.', fa: 'model‌ی که در یک environment قرار گرفته و در یک loop تصمیم می‌گیرد و اقدام می‌کند.' },
        ],
        [
          { en: 'agent loop', fa: 'agent loop' },
          { en: 'Observe → think → act → observe. Each action changes the environment, so the next look differs.', fa: 'مشاهده ← تفکر ← اقدام ← مشاهده. هر اقدام environment را عوض می‌کند، پس نگاه بعدی فرق دارد.' },
        ],
        [
          { en: 'environment / action', fa: 'environment / action' },
          { en: 'Where the agent looks and where its actions have effects (files, sensors, a hangar, a web page).', fa: 'جایی که agent می‌بیند و اقدام‌هایش اثر می‌گذارند (پرونده‌ها، حسگرها، آشیانه، یک صفحه وب).' },
        ],
        [
          { en: 'tool / tool call', fa: 'tool / tool call' },
          { en: 'A named action the agent invokes (move a camera, run a test); the result returns as an observation.', fa: 'اقدامی نام‌دار که agent صدا می‌زند (جابه‌جایی دوربین، اجرای یک آزمون)؛ نتیجه به‌صورت مشاهده بازمی‌گردد.' },
        ],
        [
          { en: 'hallucination', fa: 'hallucination' },
          { en: 'Fluent output that is false, because the model predicts plausible text rather than checking facts.', fa: 'خروجی روانی که نادرست است، چون model متن محتمل را prediction می‌کند نه اینکه واقعیت‌ها را بررسی کند.' },
        ],
        [
          { en: 'agency', fa: 'agency' },
          { en: 'How much the machine does on its own once instructed.', fa: 'میزانی که ماشین پس از دریافت دستور خودش انجام می‌دهد.' },
        ],
      ],
    },
    { t: 'p', text: {
      en: 'Three ideas carry this whole course: prediction (not lookup), simulated thinking (not a mind), and the loop (not an answer box). The cards below are the beliefs that most often get in the way — flip each one.',
      fa: 'سه ایده کل این دوره را حمل می‌کنند: prediction (نه جست‌وجو)، simulated thinking (نه ذهن)، و loop (نه جعبه پاسخ). کارت‌های زیر باورهایی‌اند که بیشتر از همه سد راه می‌شوند — هر کدام را برگردانید.',
    } },
  ],
  check: {
    q: {
      en: 'Which statement is accurate?',
      fa: 'کدام گزاره درست است؟',
    },
    options: {
      en: [
        'The model looks up the correct answer in a table of facts.',
        'The model predicts likely text and can be confidently wrong.',
        'Agents and chatbots are the same thing with different names.',
        'Simulated thinking means the model has human consciousness.',
      ],
      fa: [
        'model پاسخ درست را در جدولی از واقعیت‌ها جست‌وجو می‌کند.',
        'model متن محتمل را prediction می‌کند و می‌تواند با اطمینان اشتباه کند.',
        'agent و chatbot یک چیزند با نام‌های متفاوت.',
        'simulated thinking یعنی model آگاهی انسانی دارد.',
      ],
    },
    answer: 1,
    explain: {
      en: 'Prediction with uncertainty is the honest description. Fluency is not knowledge, which is why checking important outputs still matters.',
      fa: 'prediction همراه با عدم قطعیت، توصیف درستی است. روانی سخن گفتن، دانش نیست؛ به همین دلیل بررسی خروجی‌های مهم همچنان لازم است.',
    },
  },
  scenario: {
    q: {
      en: 'A model answers a medical question fluently and confidently — but gives a wrong dose. What happened?',
      fa: 'model‌ی به یک پرسش پزشکی روان و با اطمینان پاسخ می‌دهد — اما دوز دارو را نادرست می‌گوید. چه اتفاقی افتاده است؟',
    },
    options: {
      en: [
        'It predicted a plausible answer — fluency is not truth, so verify',
        'It looked up the wrong row in its fact table',
        'It has a mind that made an ordinary human mistake',
        'It is a deterministic system that gives every input the same answer',
      ],
      fa: [
        'پاسخ محتملی را prediction کرد — روانی سخن گفتن حقیقت نیست، پس راستی‌آزمایی کنید',
        'در جدول واقعیت‌هایش سطر اشتباه را جست‌وجو کرد',
        'ذهنی دارد که اشتباهی معمولیِ انسانی کرده است',
        'سامانه‌ای قطعی است که به هر ورودی همان پاسخ را می‌دهد',
      ],
    },
    answer: 0,
    explain: {
      en: 'Confident fluency is exactly what next-chunk prediction produces. It is not a guarantee of facts — which is why anything that matters needs verification.',
      fa: 'روانیِ همراه با اطمینان دقیقاً همان چیزی است که prediction chunk بعدی تولید می‌کند. این تضمین درستی واقعیت‌ها نیست — به همین دلیل هر چیزی که اهمیت دارد به راستی‌آزمایی نیاز دارد.',
    },
  },
}
