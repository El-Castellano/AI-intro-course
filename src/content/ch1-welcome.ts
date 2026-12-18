import type { Chapter } from '../data/types'

export const chWelcome: Chapter = {
  meta: {
    id: 'welcome',
    num: 0,
    minutes: 10,
    title: { en: 'Welcome & roadmap', fa: 'خوش آمدید و نقشه راه' },
    animations: ['roadmap'],
  },
  objectives: {
    en: [
      'Know what this 2-hour course covers — and what it deliberately skips.',
      'See the eight stops of the journey, from “what is AI” to a working picture of agents.',
      'Know which follow-on courses exist and when you would take them.',
    ],
    fa: [
      'بدانید این دوره ۲ ساعته چه چیزی را پوشش می‌دهد — و عمداً از چه چیزی صرف‌نظر می‌کند.',
      'با هشت ایستگاه این مسیر آشنا شوید: از «هوش مصنوعی چیست» تا تصویری کارآمد از agent‌ها.',
      'بدانید دوره‌های بعدی چه هستند و چه زمانی مناسب شما هستند.',
    ],
  },
  blocks: [
    { t: 'p', text: {
      en: 'Welcome. In two hours you will build an honest, working picture of what AI is today, how language models work at an analogy level, and — the main event — what an agent actually is. No coding background is required, and no equations will appear.',
      fa: 'خوش آمدید. در دو ساعت یک تصویر درست و کارآمد از هوش مصنوعی امروز می‌سازید: اینکه Language Model‌ها در حد تشبیه چگونه کار می‌کنند و مهم‌تر از همه، agent واقعاً چیست. پیش‌نیاز برنامه‌نویسی لازم نیست و هیچ معادله‌ای هم در کار نخواهد بود.',
    } },
    { t: 'h', text: { en: 'What this course covers', fa: 'آن‌چه این دوره پوشش می‌دهد' } },
    { t: 'ul', items: {
      en: [
        'The difference between scientific/computational AI, deterministic systems, and the generative AI that society calls “AI”.',
        'A short, analogy-level picture of how a language model handles text.',
        'The road from human calculators to modern programming — and toward giving machines agency.',
        'Simulated thinking: how a model chains its own output into a train of thought.',
        'Agents: model + environment + actions wrapped in a loop — plus simulated thinking when the agent plans.',
        'Common misconceptions, plus a short quiz to check yourself.',
      ],
      fa: [
        'تفاوت هوش مصنوعی علمی/محاسباتی، سامانه‌های قطعی، و Generative AI که جامعه آن را «هوش مصنوعی» می‌نامد.',
        'یک تصویر کوتاه در حد تشبیه از نحوه کار یک Language Model با متن.',
        'مسیر از ماشین‌حساب‌های انسانی تا زبان‌های برنامه‌نویسی مدرن — و تا واگذاری agency به ماشین.',
        'Simulated thinking: چگونه model خروجی خود را به Train of thought تبدیل می‌کند.',
        'Agent‌ها: model + environment + اقدام‌ها در یک loop — و simulated thinking وقتی agent برنامه‌ریزی می‌کند.',
        'باورهای نادرست رایج و یک آزمون کوتاه برای سنجش خود.',
      ],
    } },
    { t: 'h', text: { en: 'What we deliberately do not cover yet', fa: 'آن‌چه عمداً هنوز پوشش نمی‌دهیم' } },
    { t: 'ul', items: {
      en: [
        'No math: no softmax, no embeddings derivations, no backpropagation.',
        'No deep tokenization or model training internals.',
        'No code — everything here is ideas you can explain in plain language.',
        'No datacenter economics, power, cooling, or compute logistics. That material belongs to a separate, later course (see the roadmap at the end).',
      ],
      fa: [
        'بدون ریاضی: نه softmax، نه استخراج embedding‌ها، نه backpropagation.',
        'بدون جزئیات عمیق tokenization یا درون‌مایه آموزش model.',
        'بدون کد — همه آنچه اینجا می‌بینید ایده‌هایی است که می‌توانید به زبان ساده توضیح دهید.',
        'بدون اقتصاد datacenter، برق، خنک‌سازی یا لجستیک محاسبات. این مطالب به دوره جداگانه‌ای در آینده تعلق دارد (نقشه راه انتهای دوره را ببینید).',
      ],
    } },
    { t: 'key', text: {
      en: 'Goal for the next two hours: leave able to explain — in one sentence each — what a language model does, what simulated thinking is, and what makes a system an agent.',
      fa: 'هدف دو ساعت پیش رو: طوری اینجا را ترک کنید که بتوانید هر کدام را در یک جمله توضیح دهید: Language Model چه می‌کند، simulated thinking چیست، و چه چیزی یک سامانه را «agent» می‌کند.',
    } },
  ],
  check: {
    q: {
      en: 'Which topic belongs to this course?',
      fa: 'کدام موضوع به این دوره تعلق دارد؟',
    },
    options: {
      en: [
        'Deriving the softmax function step by step',
        'Explaining how an agent’s observe–think–act loop works',
        'Fine-tuning a model on your own GPU',
        'Datacenter cooling and power budgets',
      ],
      fa: [
        'استخراج گام‌به‌گام تابع softmax',
        'توضیح چگونگی loop مشاهده–تفکر–اقدام یک agent',
        'Fine-tune کردن یک model روی GPU خودتان',
        'خنک‌سازی و بودجه برق datacenter',
      ],
    },
    answer: 1,
    explain: {
      en: 'The agent loop is the heart of this course. The other three belong to the math, infrastructure, and hands-on tracks — later courses.',
      fa: 'Agent loop قلب این دوره است. سه مورد دیگر به مسیرهای ریاضی، زیرساخت و تمرین عملی تعلق دارند — دوره‌های بعدی.',
    },
  },
  scenario: {
    q: {
      en: 'A classmate asks what you will be able to do at the end of this two-hour introduction. Which promise fits the course?',
      fa: 'هم‌کلاسی‌تان می‌پرسد در پایان این معرفی دو ساعته چه کاری از شما برمی‌آید. کدام وعده با این دوره جور است؟',
    },
    options: {
      en: [
        'Derive the mathematics of transformer models',
        'Build, deploy, and fine-tune an autonomous agent',
        'Explain in one sentence each what a language model does, what simulated thinking is, and what makes a system an agent',
        'Work out the power and cooling needs of a datacenter running AI models',
      ],
      fa: [
        'ریاضیات مدل‌های transformer را استخراج کنید',
        'یک agent خودمختار را بسازید، مستقر کنید و fine-tune کنید',
        'هر کدام را در یک جمله توضیح دهید: Language Model چه می‌کند، simulated thinking چیست، و چه چیزی یک سامانه را agent می‌کند',
        'نیاز برق و خنک‌سازی یک datacenter اجراکننده model‌های هوش مصنوعی را تعیین کنید',
      ],
    },
    answer: 2,
    explain: {
      en: 'The goal stated at the start is one-sentence explanations of those three ideas — no code, no equations, no infrastructure.',
      fa: 'هدف اعلام‌شده در آغاز، توضیح یک‌جمله‌ای همین سه ایده است — بدون کد، بدون معادله، بدون زیرساخت.',
    },
  },
}
