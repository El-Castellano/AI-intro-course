import type { Chapter } from '../data/types'

export const chLanguage: Chapter = {
  meta: {
    id: 'language',
    num: 2,
    minutes: 15,
    title: { en: 'How language is modeled', fa: 'زبان چگونه مدل می‌شود' },
    animations: ['A', 'B', 'F', 'I'],
  },
  objectives: {
    en: [
      'Describe in plain words what an LLM does at each step: chunks, context, next-chunk prediction, feedback.',
      'Recognize the analogy-level picture for what it is — no math required.',
      'Explain why prediction is not the same as looking up an answer.',
    ],
    fa: [
      'با زبان ساده بگویید Language Model در هر گام چه می‌کند: chunk‌ها، context، پیش‌بینی chunk بعدی، بازخورد.',
      'تصویر تشبیهی را همان‌چیزی ببینید که هست — بدون نیاز به ریاضی.',
      'توضیح دهید چرا prediction با جست‌وجوی پاسخ فرق دارد.',
    ],
  },
  blocks: [
    { t: 'p', text: {
      en: 'Before we can build agents, we need one honest picture of the engine inside them: a large language model. This chapter is deliberately analogy-level. We will not derive anything.',
      fa: 'پیش از آن‌که بتوانیم agent بسازیم، به یک تصویر درست از موتور درون آن نیاز داریم: یک Language Model بزرگ. این فصل عمداً در حد تشبیه است و چیزی را استخراج نمی‌کنیم.',
    } },
    { t: 'analogy', text: {
      en: 'Analogy: imagine an autocomplete that has read an enormous library. It has never “understood” a book the way you have, but it has seen so much text that it has a feel for what word usually comes next. That feel is the whole trick.',
      fa: 'تشبیه: یک autocomplete را تصور کنید که کتابخانه‌ای عظیم خوانده است. هرگز مثل شما کتاب را «درک» نکرده، اما متن‌های بسیاری دیده و در نتیجه حس می‌کند معمولاً بعد از هر واژه چه واژه‌ای می‌آید. همین «حس» تمام ماجراست.',
    } },
    { t: 'h', text: { en: 'Step 1 — text arrives in chunks', fa: 'گام ۱ — متن به شکل chunk‌ها می‌رسد' } },
    { t: 'p', text: {
      en: 'The model does not read letters one by one. Text is split into {{token}}s — chunks like whole words or word-pieces (this course does not go deeper than that). The sentence you send becomes a sequence of chunks.',
      fa: 'model حرف‌به‌حرف نمی‌خواند. متن به قطعه‌هایی به نام {{token}} تقسیم می‌شود — chunk‌هایی مثل واژه‌های کامل یا تکه‌های واژه (این دوره فراتر از این نمی‌رود). جمله‌ای که می‌فرستید به زنجیره‌ای از chunk‌ها تبدیل می‌شود.',
    } },
    { t: 'h', text: { en: 'Step 2 — context: a spotlight on what came before', fa: 'گام ۲ — context: نورافکنی بر آنچه پیش آمده' } },
    { t: 'p', text: {
      en: 'To guess what comes next, the model weighs the whole {{context}} — everything you have sent so far. Not every earlier chunk matters equally: some words are bright under the spotlight, others fade — conceptually, this weighing is called {{attention}}. The interactive below shows this as an analogy.',
      fa: 'برای حدس آینده، model کل {{context}} را می‌سنجد — هر آنچه تا اینجا فرستاده‌اید. همه chunk‌های پیشین به یک اندازه اهمیت ندارند: بعضی واژه‌ها زیر spotlight روشن‌اند و بعضی کم‌رنگ — مفهوماً این سنجش را {{attention}} می‌نامیم. تصویر تعاملی زیر این را به‌صورت تشبیه نشان می‌دهد.',
    } },
    { t: 'h', text: { en: 'Step 3 — {{next-token}}', fa: 'گام ۳ — {{next-token}}' } },
    { t: 'p', text: {
      en: 'From that context the model scores candidate next chunks: “sky” might be likely, “refrigerator” unlikely. One candidate is chosen — not always the top one, which is why the same prompt can give different answers. Then, crucially: the chosen chunk is appended, and the whole sentence becomes the input for the next round. Output feeds back in.',
      fa: 'از دل همان context، model به chunk‌های بعدیِ محتمل امتیاز می‌دهد: «آسمان» محتمل است، «یخچال» نه. یک گزینه انتخاب می‌شود — و همیشه بالاترین گزینه نیست؛ به همین دلیل یک prompt یکسان می‌تواند پاسخ‌های متفاوت بدهد. و نکته کلیدی: chunk انتخاب‌شده به جمله افزوده می‌شود و کل جمله ورودی دور بعد می‌شود. خروجی به ورودی بازمی‌گردد.',
    } },
    { t: 'note', text: {
      en: 'This is a simplification, not a derivation. Real models use layers of computation built from these same ideas — but “score candidates from context, pick one, feed it back” is an honest mental model at this level. And because it predicts plausible text rather than checking facts, it can be fluently wrong — that is {{hallucination}}.',
      fa: 'این یک ساده‌سازی است، نه استخراج ریاضی. model‌های واقعی لایه‌هایی از محاسبه دارند که از همین ایده‌ها ساخته شده‌اند — اما «از context امتیاز گرفتن، یکی را انتخاب کردن و بازخورد دادن» در این سطح، یک مدل ذهنی درست است. و چون متن محتمل را پیش‌بینی می‌کند نه اینکه واقعیت‌ها را بررسی کند، می‌تواند روان اما نادرست باشد — این همان {{hallucination}} است.',
    } },
    { t: 'h', text: { en: 'Where meaning fits', fa: 'معنا کجا جا می‌گیرد' } },
    { t: 'p', text: {
      en: 'The model has no dictionary of definitions. Instead, things it has seen in similar situations end up behaving similarly — words used in similar contexts get similar treatment. Conceptually, this is a {{meaning-space}}: nearby places mean similar things. (The 3D view below is a conceptual analogy; no math in this course.)',
      fa: 'model فرهنگ لغتی از تعاریف ندارد. در عوض، چیزهایی که در موقعیت‌های مشابه دیده است شبیه هم رفتار می‌کنند — واژه‌هایی که در context‌های مشابه به کار رفته‌اند، شبیه‌تر در نظر گرفته می‌شوند. مفهومی بگوییم، این یک {{meaning-space}} است: جاهای نزدیک‌تر معنای مشابهی دارند. (نمای سه‌بعدی زیر یک تشبیه مفهومی است؛ در این دوره ریاضی نداریم.)',
    } },
    { t: 'h', text: { en: 'Training vs. inference', fa: 'Training در برابر inference' } },
    { t: 'p', text: {
      en: 'Two moments are easy to blur. During {{training}}, a model adjusts its internal layout by seeing lots of examples — pieces that behave alike slowly settle near each other. During {{inference}}, a trained model is put to work: the context fixes a starting point, and the model chooses a path from one likely next chunk to the next. The 3D view below shows both moments on one coordinate system — an analogy, not the math.',
      fa: 'دو لحظه را به‌آسانی می‌توان با هم اشتباه گرفت. در {{training}}، model چیدمان درونی خود را با دیدن نمونه‌های فراوان تنظیم می‌کند — قطعه‌هایی که شبیه هم رفتار می‌کنند کم‌کم نزدیک هم جا می‌گیرند. در {{inference}}، model آموزش‌دیده به کار می‌افتد: context یک نقطهٔ آغاز را تعیین می‌کند و model مسیری از یک chunk بعدی محتمل به بعدی انتخاب می‌کند. نمای سه‌بعدی زیر هر دو لحظه را روی یک دستگاه مختصات نشان می‌دهد — یک تشبیه، نه ریاضی.',
    } },
    { t: 'key', text: {
      en: 'At every step, a language model predicts a plausible next chunk from the context — then lives with that choice as input to the next step. It predicts; it does not look answers up.',
      fa: 'Language Model در هر گام یک chunk بعدی محتمل را از دل context پیش‌بینی می‌کند — و همان انتخاب را به‌عنوان ورودی گام بعد می‌پذیرد. پیش‌بینی می‌کند؛ پاسخ را جست‌وجو نمی‌کند.',
    } },
    { t: 'note', text: {
      en: 'Context is instructions. Everything you send — system instructions, examples, earlier turns, and later the results of actions — enters the model as context and shifts what it predicts next. The follow-on Agentic AI course builds on this: its Markdown standard is a way of writing instructions as a file that sits in the context from the start.',
      fa: 'context همان دستورها است. هر آنچه می‌فرستید — دستورهای سیستمی، نمونه‌ها، نوبت‌های پیشین و در ادامه نتیجهٔ اقدام‌ها — به‌عنوان context وارد model می‌شود و پیش‌بینی گام بعد را جابه‌جا می‌کند. دورهٔ بعدی Agentic AI روی همین بنا می‌شود: استاندارد Markdown آن روشی برای نوشتن دستورها به‌صورت یک پرونده است که از ابتدا در context قرار می‌گیرد.',
    } },
  ],
  check: {
    q: {
      en: 'The model has just chosen the next chunk of a sentence. What happens next?',
      fa: 'model همین حالا chunk بعدی جمله را انتخاب کرده است. حالا چه اتفاقی می‌افتد؟',
    },
    options: {
      en: [
        'The model searches a database for a stored answer.',
        'The model waits for a human to check the chunk first.',
        'The chunk is discarded and the sentence starts over.',
        'The chunk is appended and becomes input for the next step.',
      ],
      fa: [
        'model در یک database به دنبال پاسخ ذخیره‌شده می‌گردد.',
        'model منتظر می‌ماند تا انسان ابتدا chunk را بررسی کند.',
        'chunk دور انداخته می‌شود و جمله از نو شروع می‌شود.',
        'chunk افزوده می‌شود و ورودی گام بعدی می‌شود.',
      ],
    },
    answer: 3,
    explain: {
      en: 'Prediction is a loop: output becomes input. That feedback loop is exactly what later lets us build chains of thought — and agents.',
      fa: 'prediction یک loop است: خروجی به ورودی تبدیل می‌شود. همین loop بازخورد است که بعداً به ما اجازه می‌دهد Train of thought — و agent‌ها — بسازیم.',
    },
  },
  scenario: {
    q: {
      en: 'You type “The hangar door is” and the model completes “open”. A moment later, with the same prompt, it completes “locked”. What best explains the difference?',
      fa: 'می‌نویسید «The hangar door is» و model آن را با «open» کامل می‌کند. لحظه‌ای بعد، با همان prompt، «locked» را کامل می‌کند. کدام توضیح بهتر این تفاوت را می‌دهد؟',
    },
    options: {
      en: [
        'It searched a second database the second time',
        'It samples among likely next chunks — so one prompt can vary',
        'It learned from your surprise and changed its weights',
        'It broke down — a model must repeat the exact same sentence',
      ],
      fa: [
        'بار دوم در یک database دیگر جست‌وجو کرد',
        'در میان chunk‌های بعدی محتمل انتخاب می‌کند — پس یک prompt می‌تواند متفاوت باشد',
        'از تعجب شما یاد گرفت و وزن‌هایش را عوض کرد',
        'خراب شده — model باید دقیقاً همان جمله را تکرار کند',
      ],
    },
    answer: 1,
    explain: {
      en: 'Prediction is a choice among likely next chunks. “open” and “locked” can both be plausible after “door is”, so the pick can vary between runs.',
      fa: 'prediction انتخاب میان chunk‌های بعدی محتمل است. «open» و «locked» هر دو پس از «door is» محتمل‌اند، پس انتخاب می‌تواند از اجرایی به اجرای دیگر فرق کند.',
    },
  },
}
