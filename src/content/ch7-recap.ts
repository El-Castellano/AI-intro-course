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
    { t: 'p', text: {
      en: 'Three ideas carry this whole course: prediction (not lookup), simulated thinking (not a mind), and the loop (not an answer box). The cards below are the beliefs that most often get in the way — flip each one.',
      fa: 'سه ایده کل این دوره را حمل می‌کنند: prediction (نه جست‌وجو)، simulated thinking (نه ذهن)، و loop (نه جعبه پاسخ). کارت‌های زیر باورهایی‌اند که بیشتر از همه سد راه می‌شوند — هر کدام را برگردانید.',
    } },
    { t: 'h', text: { en: 'Final quiz', fa: 'آزمون پایانی' } },
    { t: 'p', text: {
      en: 'Eight questions, one per major idea. Wrong answers come back at the end with a hint — the “heavy” path: you do not move on until the idea lands.',
      fa: 'هشت پرسش، یکی برای هر ایده اصلی. پاسخ‌های نادرست در پایان با راهنما بازمی‌گردند — مسیر سخت‌گیرانه: تا ایده جا نیفتد، جلو نمی‌روید.',
    } },
    { t: 'key', text: {
      en: 'If you remember one sentence: a language model predicts the next chunk, simulated thinking chains those predictions, and an agent runs that chain inside an environment until something gets done.',
      fa: 'اگر فقط یک جمله را نگه می‌دارید: Language Model chunk بعدی را پیش‌بینی می‌کند، simulated thinking این پیش‌بینی‌ها را زنجیر می‌کند، و agent آن زنجیره را در یک environment اجرا می‌کند تا کاری انجام شود.',
    } },
  ],
  check: {
    q: {
      en: 'Which statement is accurate?',
      fa: 'کدام گزاره درست است؟',
    },
    options: {
      en: [
        'The model estimates likely continuations and can be confidently wrong.',
        'The model looks up the correct answer in a table of facts.',
        'Agents and chatbots are the same thing with different names.',
        'Simulated thinking means the model has human consciousness.',
      ],
      fa: [
        'model ادامه‌های محتمل را تخمین می‌زند و می‌تواند با اطمینان اشتباه کند.',
        'model پاسخ درست را در جدولی از واقعیت‌ها جست‌وجو می‌کند.',
        'agent و chatbot یک چیزند با نام‌های متفاوت.',
        'simulated thinking یعنی model آگاهی انسانی دارد.',
      ],
    },
    answer: 0,
    explain: {
      en: 'Prediction with uncertainty is the honest description. Fluency is not knowledge, which is why checking important outputs still matters.',
      fa: 'prediction همراه با عدم قطعیت، توصیف درستی است. روانی سخن گفتن، دانش نیست؛ به همین دلیل بررسی خروجی‌های مهم همچنان لازم است.',
    },
  },
}
