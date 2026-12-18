import type { Chapter } from '../data/types'

export const chThinking: Chapter = {
  meta: {
    id: 'thinking',
    num: 4,
    minutes: 15,
    title: { en: 'Simulated thinking', fa: 'تفکر شبیه‌سازی‌شده' },
    animations: ['C'],
  },
  objectives: {
    en: [
      'Explain how feeding output back as input creates a chain of reasoning.',
      'Describe a “train of thought” as steps that build on each other.',
      'State clearly why this is simulated thinking, not human cognition.',
    ],
    fa: [
      'توضیح دهید چگونه بازخورد خروجی به ورودی، زنجیره‌ای از استدلال می‌سازد.',
      '«زنجیره تفکر» را گام‌هایی توصیف کنید که بر پایه هم ساخته می‌شوند.',
      'روشن بگویید چرا این تفکر شبیه‌سازی‌شده است، نه شناخت انسانی.',
    ],
  },
  blocks: [
    { t: 'p', text: {
      en: 'You already know the mechanism: output becomes input. Now watch what that single trick unlocks. If the model’s answer can be fed back in, we can ask for one step of reasoning, take that step, feed it back, and ask for the next — a chain, one link at a time.',
      fa: 'مکانیسم را از قبل می‌شناسید: خروجی به ورودی تبدیل می‌شود. حالا ببینید همین ترفند ساده چه چیزی را ممکن می‌کند. اگر پاسخ مدل را بتوان بازخورد داد، می‌توانیم یک گام استدلال بخواهیم، همان گام را بگیریم، بازخورد دهیم و گام بعدی را طلب کنیم — زنجیره‌ای، حلقه به حلقه.',
    } },
    { t: 'analogy', text: {
      en: 'Analogy: solving a problem on a scratchpad. You write a line, look at what you wrote, and the next line follows from it. You are not thinking in one giant leap — you are using your own writing as input. That is exactly the pattern here.',
      fa: 'تشبیه: حل مسئله روی یک برگه یادداشت. یک سطر می‌نویسید، به نوشته‌تان نگاه می‌کنید و سطر بعدی از دل آن درمی‌آید. در یک پرش بزرگ فکر نمی‌کنید — از نوشته خودتان به‌عنوان ورودی استفاده می‌کنید. دقیقاً همین الگویی است که اینجا داریم.',
    } },
    { t: 'h', text: { en: 'What a train of thought looks like', fa: 'زنجیره تفکر چه شکلی است' } },
    { t: 'ul', items: {
      en: [
        'Restate the task in your own words (the model writes this down).',
        'Take the first small step and write the result.',
        'Feed that result back in; take the next step that follows from it.',
        'Repeat until a final answer appears — each link depends on the previous one.',
      ],
      fa: [
        'وظیفه را با واژه‌های خودت بازنویسی کن (مدل این را می‌نویسد).',
        'اولین گام کوچک را بردار و نتیجه را بنویس.',
        'آن نتیجه را بازخورد بده و گام بعدی را که از آن برمی‌آید بردار.',
        'تکرار کن تا پاسخ نهایی ظاهر شود — هر حلقه به حلقه پیشین وابسته است.',
      ],
    } },
    { t: 'note', text: {
      en: 'Important: this is simulated thinking. The chain is generated text used as further input — not a human-like mind deliberating. The model has no feelings, no awareness, and no guarantee of correctness; it has a very good habit of continuing coherently.',
      fa: 'نکته مهم: این تفکر شبیه‌سازی‌شده است. زنجیره، متن تولیدشده‌ای است که به‌عنوان ورودی بیشتر به کار می‌رود — نه ذهنی شبیه انسان که درنگ کند. مدل نه احساسی دارد، نه آگاهی، و نه تضمینی برای درستی؛ فقط عادت بسیار خوبی دارد که ادامه‌ای منسجم بسازد.',
    } },
    { t: 'key', text: {
      en: 'A train of thought is simply the model reading its own writing before continuing. That habit — chain your output into the next input — is the bridge from “answering” to “reasoning step by step”.',
      fa: 'زنجیره تفکر همان است که مدل پیش از ادامه، نوشته خودش را بخواند. همین عادت — پیوند زدن خروجی به ورودی بعدی — پلی است از «پاسخ‌دادن» تا «استدلال گام‌به‌گام».',
    } },
  ],
  check: {
    q: {
      en: 'Why do we call this “simulated” thinking?',
      fa: 'چرا به این «تفکر شبیه‌سازی‌شده» می‌گوییم؟',
    },
    options: {
      en: [
        'Because it is a chain of generated text used as further input, not human-style cognition.',
        'Because the model pretends to think while a human does the real work.',
        'Because it only works inside a computer simulation game.',
        'Because the model refuses to answer until it has “thought” long enough.',
      ],
      fa: [
        'چون زنجیره‌ای از متن تولیدشده است که به‌عنوان ورودی بیشتر به کار می‌رود، نه شناختی به سبک انسان.',
        'چون مدل تظاهر به فکرکردن می‌کند و انسان کار واقعی را انجام می‌دهد.',
        'چون فقط داخل یک بازی رایانه‌ای کار می‌کند.',
        'چون مدل تا وقتی به‌اندازه کافی «فکر» نکرده پاسخ نمی‌دهد.',
      ],
    },
    answer: 0,
    explain: {
      en: 'The “thinking” is text: each step is generated, written down, and fed back. Calling it simulated keeps us honest — it behaves like reasoning without being a mind.',
      fa: 'این «تفکر» متن است: هر گام تولید می‌شود، نوشته می‌شود و بازخورد داده می‌شود. نامیدنش شبیه‌سازی‌شده، ما را صادق نگه می‌دارد: شبیه استدلال رفتار می‌کند، بی‌آنکه ذهنی باشد.',
    },
  },
}
