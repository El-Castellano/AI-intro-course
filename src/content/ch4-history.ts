import type { Chapter } from '../data/types'

export const chHistory: Chapter = {
  meta: {
    id: 'history',
    num: 3,
    minutes: 20,
    title: { en: 'From automation to agency', fa: 'از خودکارسازی تا اختیار' },
    animations: ['E'],
  },
  objectives: {
    en: [
      'Trace the line: human calculators → machine language → Assembly → C → C++ → Python → generative AI.',
      'Explain the through-line: each step made instruction easier and gave the machine more agency.',
      'Say why “then we gave it an environment” is the step that creates agents.',
    ],
    fa: [
      'خط مسیر را دنبال کنید: ماشین‌حساب انسانی ← زبان ماشین ← اسمبلی ← C ← C++ ← پایتون ← هوش مصنوعی تولیدی.',
      'محور اصلی را توضیح دهید: در هر گام دستوردادن آسان‌تر شد و ماشین اختیار بیشتری یافت.',
      'بگویید چرا «بعد به آن محیط دادیم» همان گامی است که عامل‌ها را می‌سازد.',
    ],
  },
  blocks: [
    { t: 'p', text: {
      en: 'The story of automation is usually told as a story about speed. A better framing is a story about agency: who can tell the machine what to do, and how much the machine then does on its own.',
      fa: 'داستان خودکارسازی معمولاً داستان سرعت تعریف می‌شود. قاب بهتری بگیریم: داستان اختیار — اینکه چه کسی می‌تواند به ماشین دستور دهد و ماشین بعد خودش تا چه حد پیش می‌رود.',
    } },
    { t: 'ul', items: {
      en: [
        'Human calculators — people doing arithmetic by hand; the “computer” was a job title.',
        'Machine language — the machine’s own raw vocabulary; only specialists could speak it.',
        'The programmer — a new role appears: someone whose job is translating human intent into machine terms.',
        'Assembly — mnemonics instead of raw bit patterns; still close to the machine, far from people.',
        'C — higher-level structure: functions, logic, portability across machines.',
        'C++ — more power and more responsibility: complexity in exchange for control.',
        'Python — close to plain language; far more people can now instruct machines, and the machine handles more detail itself.',
        'Generative AI — you instruct in natural language; the machine writes the machine-language part.',
      ],
      fa: [
        'ماشین‌حساب‌های انسانی — مردمی که محاسبات را دستی انجام می‌دادند؛ «کامپیوتر» یک عنوان شغلی بود.',
        'زبان ماشین — واژگان خامِ خودِ ماشین؛ فقط متخصصان با آن حرف می‌زدند.',
        'برنامه‌نویس — نقش تازه‌ای پیدا می‌شود: کسی که شغلش ترجمه نیت انسان به زبان ماشین است.',
        'اسمبلی — نمادهای خوانا به‌جای الگوهای بیتی خام؛ همچنان نزدیک به ماشین و دور از مردم.',
        'C — ساختار سطح‌بالاتر: توابع، منطق، و قابلیت اجرا روی ماشین‌های مختلف.',
        'C++ — توان بیشتر و مسئولیت بیشتر: پیچیدگی به‌ازای کنترل.',
        'پایتون — نزدیک به زبان روزمره؛ افراد بسیار بیشتری می‌توانند به ماشین دستور دهند و ماشین خودش جزئیات بیشتری را بر عهده می‌گیرد.',
        'هوش مصنوعی تولیدی — شما به زبان طبیعی دستور می‌دهید؛ ماشین بخشِ زبانِ ماشین را می‌نویسد.',
      ],
    } },
    { t: 'analogy', text: {
      en: 'Analogy: each language is a thinner wall between intent and machine. Early on the wall was thick and only translators could pass through; today you can nearly speak straight through it — and the machine fills the gaps itself.',
      fa: 'تشبیه: هر زبانی دیواری نازک‌تر میان نیت و ماشین است. اوایل دیوار کلفت بود و فقط مترجم‌ها از آن رد می‌شدند؛ امروز تقریباً می‌توانید مستقیم از آن حرف بزنید — و ماشین خودش شکاف‌ها را پر می‌کند.',
    } },
    { t: 'p', text: {
      en: 'Then comes the twist that makes this course necessary: we gave the machine an environment — somewhere to look, things to act on, and feedback that answers back. A machine that can only receive instructions is automation. A machine that can look, decide, and act in an environment, over and over, is starting to behave like an agent.',
      fa: 'سپس پیچ داستانی می‌آید که برگزاری این دوره را لازم می‌کند: به ماشین محیط دادیم — جایی برای نگاه‌کردن، چیزهایی برای اقدام رویشان، و بازخوردی که پاسخ می‌دهد. ماشینی که فقط می‌تواند دستور بگیرد، خودکارسازی است. ماشینی که می‌تواند در محیطی نگاه کند، تصمیم بگیرد و اقدام کند، بارها و بارها، شروع به رفتارِ عامل‌گونه می‌کند.',
    } },
    { t: 'key', text: {
      en: 'Every step on this road lowered the barrier to instruction and widened what the machine does on its own. The last step — giving it an environment — is where automation turns into agency.',
      fa: 'هر گام در این مسیر، مانع دستوردادن را کم‌تر کرد و دامنه کاری را که ماشین خودش انجام می‌دهد گسترده‌تر کرد. گام آخر — دادن محیط به آن — همان‌جایی است که خودکارسازی به اختیار تبدیل می‌شود.',
    } },
  ],
  check: {
    q: {
      en: 'Why is Python a significant step on this path?',
      fa: 'چرا پایتون گام مهمی در این مسیر است؟',
    },
    options: {
      en: [
        'It let far more people express intent close to plain language, while the machine handled more detail itself.',
        'It made programs run without any hardware.',
        'It removed the need for anyone to translate intent into machine terms.',
        'It was the first language to give machines an environment.',
      ],
      fa: [
        'به افراد بسیار بیشتری اجازه داد نیتشان را نزدیک به زبان روزمره بیان کنند، در حالی که ماشین خودش جزئیات بیشتری را بر عهده گرفت.',
        'اجازه داد برنامه‌ها بدون هیچ سخت‌افزاری اجرا شوند.',
        'نیاز به ترجمه نیت انسان به زبان ماشین را برای همه حذف کرد.',
        'اولین زبانی بود که به ماشین محیط داد.',
      ],
    },
    answer: 0,
    explain: {
      en: 'The through-line is accessibility of instruction plus machine autonomy. Python pushed both — which is why it sits right before the generative-AI step on our timeline.',
      fa: 'محور اصلی، در دسترس‌شدن دستوردادن به‌همراه استقلال بیشتر ماشین است. پایتون هر دو را جلو برد — به همین دلیل در خط زمانی ما درست پیش از گام هوش مصنوعی تولیدی می‌نشیند.',
    },
  },
}
