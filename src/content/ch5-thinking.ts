import type { Chapter } from '../data/types'

export const chThinking: Chapter = {
  meta: {
    id: 'thinking',
    num: 4,
    minutes: 15,
    title: { en: 'Simulated thinking', fa: 'Simulated thinking' },
    animations: ['C'],
  },
  objectives: {
    en: [
      'Explain how feeding output back as input creates a chain of reasoning.',
      'Describe a “train of thought” as steps that build on each other.',
      'State clearly why this is simulated thinking, not human cognition.',
    ],
    fa: [
      'توضیح دهید چگونه بازخورد دادن خروجی به‌عنوان ورودی، زنجیره‌ای از استدلال می‌سازد.',
      '«Train of thought» را گام‌هایی توصیف کنید که بر پایه هم ساخته می‌شوند.',
      'روشن بگویید چرا این simulated thinking است، نه شناخت انسانی.',
    ],
  },
  blocks: [
    { t: 'p', text: {
      en: 'You already know the mechanism: output becomes input. Now watch what that single trick unlocks. If the model’s answer can be fed back in, we can ask for one step of reasoning, take that step, feed it back, and ask for the next — a chain, one link at a time.',
      fa: 'مکانیسم را از قبل می‌شناسید: خروجی به ورودی تبدیل می‌شود. حالا ببینید همین ترفند ساده چه چیزی را ممکن می‌کند. اگر پاسخ model را بتوان بازخورد داد، می‌توانیم یک گام استدلال بخواهیم، همان گام را بگیریم، بازخورد دهیم و گام بعدی را طلب کنیم — زنجیره‌ای، یک پیوند در هر گام.',
    } },
    { t: 'analogy', text: {
      en: 'Analogy: solving a problem on a scratchpad. You write a line, look at what you wrote, and the next line follows from it. You are not thinking in one giant leap — you are using your own writing as input. That is exactly the pattern here.',
      fa: 'تشبیه: حل مسئله روی یک برگه یادداشت. یک سطر می‌نویسید، به نوشته‌تان نگاه می‌کنید و سطر بعدی از دل آن درمی‌آید. در یک پرش بزرگ فکر نمی‌کنید — از نوشته خودتان به‌عنوان ورودی استفاده می‌کنید. دقیقاً همین الگو اینجا هم برقرار است.',
    } },
    { t: 'h', text: { en: 'What a train of thought looks like', fa: 'Train of thought چه شکلی است' } },
    { t: 'ul', items: {
      en: [
        'Restate the task in your own words (the model writes this down).',
        'Take the first small step and write the result.',
        'Feed that result back in; take the next step that follows from it.',
        'Repeat until a final answer appears — each link depends on the previous one.',
      ],
      fa: [
        'وظیفه را با واژه‌های خودتان بازنویسی کنید (model این را می‌نویسد).',
        'نخستین گام کوچک را بردارید و نتیجه را بنویسید.',
        'آن نتیجه را بازخورد بدهید و گام بعدی را که از آن برمی‌آید بردارید.',
        'تکرار کنید تا پاسخ نهایی پدیدار شود — هر پیوند به پیوند پیشین وابسته است.',
      ],
    } },
    { t: 'note', text: {
      en: 'Important: this is simulated thinking. The chain is generated text used as further input — not a human-like mind deliberating. The model has no feelings, no awareness, and no guarantee of correctness; it has a very good habit of continuing coherently.',
      fa: 'نکته مهم: این simulated thinking است. زنجیره، متنی تولیدشده است که به‌عنوان ورودی بیشتر به کار می‌رود — نه ذهنی شبیه انسان که درنگ می‌کند. model نه احساسی دارد، نه آگاهی، و نه تضمینی برای درستی؛ فقط عادت بسیار خوبی دارد که ادامه‌ای منسجم بسازد.',
    } },
    { t: 'key', text: {
      en: 'A train of thought is simply the model reading its own writing before continuing. That habit — chain your output into the next input — is the bridge from “answering” to “reasoning step by step”.',
      fa: 'Train of thought به زبان ساده یعنی model پیش از ادامه، نوشتهٔ خودش را می‌خواند. همین عادت — پیوند زدن خروجی به ورودی بعدی — پلی است از «پاسخ دادن» تا «استدلال گام‌به‌گام».',
    } },
  ],
  check: {
    q: {
      en: 'Why do we call this “simulated” thinking?',
      fa: 'چرا به این «simulated thinking» می‌گوییم؟',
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
        'چون model تظاهر به فکر کردن می‌کند و انسان کار واقعی را انجام می‌دهد.',
        'چون فقط داخل یک بازی رایانه‌ای کار می‌کند.',
        'چون model تا وقتی به‌اندازه کافی «فکر» نکرده پاسخ نمی‌دهد.',
      ],
    },
    answer: 0,
    explain: {
      en: 'The “thinking” is text: each step is generated, written down, and fed back. Calling it simulated keeps us honest — it behaves like reasoning without being a mind.',
      fa: 'این «تفکر» متن است: هر گام تولید می‌شود، نوشته می‌شود و بازخورد داده می‌شود. نامیدنش simulated ما را صادق نگه می‌دارد: شبیه استدلال رفتار می‌کند، بی‌آنکه ذهنی باشد.',
    },
  },
  scenario: {
    q: {
      en: 'A model is asked “What is 17 × 24? Think step by step.” It writes “17 × 20 = 340”, then “17 × 4 = 68”, then “total = 408”. What produced the final answer?',
      fa: 'از یک model پرسیده می‌شود «۱۷ × ۲۴ چند است؟ گام‌به‌گام فکر کن.» می‌نویسد «۱۷ × ۲۰ = ۳۴۰»، سپس «۱۷ × ۴ = ۶۸»، سپس «مجموع = ۴۰۸». چه چیزی پاسخ نهایی را ساخت؟',
    },
    options: {
      en: [
        'A hidden calculator looked up 408',
        'A human verified each line',
        'It knew 408 in advance from a fact table',
        'Each written step was fed back as input, so the next step was predicted from the previous ones',
      ],
      fa: [
        'یک ماشین‌حساب پنهان ۴۰۸ را جست‌وجو کرد',
        'انسانی هر سطر را بررسی کرد',
        'از قبل ۴۰۸ را از جدول واقعیت‌ها می‌دانست',
        'هر گام نوشته‌شده به‌عنوان ورودی بازخورد داده شد، پس گام بعدی از گام‌های پیشین پیش‌بینی شد',
      ],
    },
    answer: 3,
    explain: {
      en: 'The model reads its own writing: each result becomes part of the context for the next line. That is simulated thinking — text chained step by step, not a calculator or a mind.',
      fa: 'model نوشتهٔ خودش را می‌خواند: هر نتیجه بخشی از context سطر بعد می‌شود. این همان simulated thinking است — متنی که گام‌به‌گام زنجیر می‌شود، نه ماشین‌حساب و نه ذهن.',
    },
  },
}
