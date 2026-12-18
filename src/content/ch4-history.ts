import type { Chapter } from '../data/types'

export const chHistory: Chapter = {
  meta: {
    id: 'history',
    num: 3,
    minutes: 20,
    title: { en: 'From automation to agency', fa: 'از خودکارسازی تا agency' },
    animations: ['E'],
  },
  objectives: {
    en: [
      'Trace one selected thread: human calculators → machine language → Assembly → C → C++ → Python → generative AI.',
      'Explain the through-line: each step made instruction easier and gave the machine more agency.',
      'Say why “then we gave it an environment” is the step that creates agents.',
    ],
    fa: [
      'یک رشتهٔ گزیده را دنبال کنید: ماشین‌حساب انسانی ← زبان ماشین ← Assembly ← C ← C++ ← Python ← Generative AI.',
      'محور اصلی را توضیح دهید: در هر گام دستور دادن آسان‌تر شد و ماشین agency بیشتری یافت.',
      'بگویید چرا «بعد به آن environment دادیم» همان گامی است که agent‌ها را می‌سازد.',
    ],
  },
  blocks: [
    { t: 'p', text: {
      en: 'The story of automation is usually told as a story about speed. A better framing is a story about agency: who can tell the machine what to do, and how much the machine then does on its own.',
      fa: 'داستان خودکارسازی معمولاً داستان سرعت تعریف می‌شود. قاب بهتری در کار است: داستان agency — اینکه چه کسی می‌تواند به ماشین دستور دهد و ماشین پس از آن خودش تا چه حد پیش می‌رود.',
    } },
    { t: 'note', text: {
      en: 'One honest caveat: this is a selected story about who can give instructions — not the actual lineage of AI. Language models grew out of statistics and machine learning, not out of C++ or Python. The line is drawn to make agency visible; read it as an analogy, not as the history of the field.',
      fa: 'یک تذکر صادقانه: این یک روایت گزیده دربارهٔ اینکه چه کسی می‌تواند دستور دهد است — نه تبار واقعی هوش مصنوعی. Language Model ها از آمار و machine learning درآمدند، نه از C++ یا Python. این خط برای دیده‌شدن agency کشیده شده است؛ آن را تشبیه بخوانید، نه تاریخ این حوزه.',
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
        'ماشین‌حساب‌های انسانی — افرادی که محاسبات را دستی انجام می‌دادند؛ «کامپیوتر» یک عنوان شغلی بود.',
        'زبان ماشین — واژگان خامِ خودِ ماشین؛ فقط متخصصان با آن حرف می‌زدند.',
        'برنامه‌نویس — نقش تازه‌ای پیدا می‌شود: کسی که شغلش ترجمه نیت انسان به زبان ماشین است.',
        'Assembly — نمادهای خوانا به‌جای الگوهای بیتی خام؛ همچنان نزدیک به ماشین و دور از مردم.',
        'C — ساختار سطح‌بالاتر: توابع، منطق، و اجرا روی ماشین‌های مختلف.',
        'C++ — توان بیشتر و مسئولیت بیشتر: پیچیدگی به‌ازای کنترل.',
        'Python — نزدیک به زبان روزمره؛ افراد بسیار بیشتری می‌توانند به ماشین دستور دهند و ماشین خودش جزئیات بیشتری را بر عهده می‌گیرد.',
        'Generative AI — شما به زبان طبیعی دستور می‌دهید؛ ماشین بخشِ زبانِ ماشین را می‌نویسد.',
      ],
    } },
    { t: 'note', text: {
      en: 'The other line, in one breath: perceptron (1958) → backpropagation (1980s) → statistical machine translation (1990s) → deep learning on GPUs → transformers (2017) → large language models and Generative AI. That is the lineage language models actually come from — statistics and machine learning, not programming languages.',
      fa: 'خط دیگر، در یک نفس: perceptron (۱۹۵۸) ← backpropagation (دههٔ ۱۹۸۰) ← statistical machine translation (دههٔ ۱۹۹۰) ← deep learning روی GPU‌ها ← transformer‌ها (۲۰۱۷) ← Language Model‌های بزرگ و Generative AI. این همان تبار واقعی Language Model‌ها است — آمار و machine learning، نه زبان‌های برنامه‌نویسی.',
    } },
    { t: 'analogy', text: {
      en: 'Analogy: each language is a thinner wall between intent and machine. Early on the wall was thick and only translators could pass through; today you can nearly speak straight through it — and the machine fills the gaps itself.',
      fa: 'تشبیه: هر زبان، دیواری نازک‌تر میان نیت و ماشین است. در آغاز دیوار کلفت بود و فقط مترجم‌ها از آن رد می‌شدند؛ امروز تقریباً می‌توانید مستقیم از آن حرف بزنید — و ماشین خودش شکاف‌ها را پر می‌کند.',
    } },
    { t: 'p', text: {
      en: 'Then comes the twist that makes this course necessary: we gave the machine an environment — somewhere to look, things to act on, and feedback that answers back. A machine that can only receive instructions is automation. A machine that can look, decide, and act in an environment, over and over, is starting to behave like an agent.',
      fa: 'سپس پیچ داستانی می‌آید که این دوره را ضروری می‌کند: به ماشین environment دادیم — جایی برای نگاه‌کردن، چیزهایی برای اقدام کردن روی آن‌ها، و بازخوردی که پاسخ می‌دهد. ماشینی که فقط می‌تواند دستور بگیرد، خودکارسازی است. ماشینی که می‌تواند در یک environment نگاه کند، تصمیم بگیرد و اقدام کند — بارها و بارها — کم‌کم مثل یک agent رفتار می‌کند.',
    } },
    { t: 'key', text: {
      en: 'Every step on this road lowered the barrier to instruction and widened what the machine does on its own. The last step — giving it an environment — is where automation turns into agency.',
      fa: 'هر گام در این مسیر، مانع دستور دادن را کم‌تر کرد و دامنه کاری را که ماشین خودش انجام می‌دهد گسترده‌تر کرد. گام آخر — دادن environment به آن — همان‌جایی است که خودکارسازی به agency تبدیل می‌شود.',
    } },
  ],
  check: {
    q: {
      en: 'Why is Python a significant step on this path?',
      fa: 'چرا Python گام مهمی در این مسیر است؟',
    },
    options: {
      en: [
        'It made programs run without any hardware.',
        'It removed the need for anyone to translate intent into machine terms.',
        'It let far more people express intent close to plain language, while the machine handled more detail itself.',
        'It was the first language to give machines an environment.',
      ],
      fa: [
        'اجازه داد برنامه‌ها بدون هیچ سخت‌افزاری اجرا شوند.',
        'نیاز به ترجمه نیت انسان به زبان ماشین را برای همه حذف کرد.',
        'به افراد بسیار بیشتری اجازه داد نیتشان را نزدیک به زبان روزمره بیان کنند، در حالی که ماشین خودش جزئیات بیشتری را بر عهده گرفت.',
        'اولین زبانی بود که به ماشین environment داد.',
      ],
    },
    answer: 2,
    explain: {
      en: 'The through-line is accessibility of instruction plus machine autonomy. Python pushed both — which is why it sits right before the generative-AI step on our timeline.',
      fa: 'محور اصلی، در دسترس شدن دستور دادن به‌همراه استقلال بیشتر ماشین است. Python هر دو را جلو برد — به همین دلیل در خط زمانی ما درست پیش از گام Generative AI می‌نشیند.',
    },
  },
  scenario: {
    q: {
      en: 'A team moves a control script from Assembly to Python. Which change should they expect?',
      fa: 'تیمی یک کنترل‌اسکریپت را از Assembly به Python منتقل می‌کند. کدام تغییر را باید انتظار داشته باشد؟',
    },
    options: {
      en: [
        'The code no longer contains any instructions',
        'Programs now run without any hardware',
        'More people can express intent in near-plain language, while the machine handles more detail itself',
        'The code becomes harder to read, in exchange for more control — as with C++',
      ],
      fa: [
        'کد دیگر هیچ دستوری ندارد',
        'برنامه‌ها اکنون بدون هیچ سخت‌افزاری اجرا می‌شوند',
        'افراد بیشتری می‌توانند نیت را نزدیک به زبان روزمره بیان کنند، در حالی که ماشین خودش جزئیات بیشتری را بر عهده می‌گیرد',
        'کد ناخواناتر می‌شود، به‌ازای کنترل بیشتر — مثل C++',
      ],
    },
    answer: 2,
    explain: {
      en: 'On the timeline, Python’s step is exactly that: instruction gets closer to plain language and the machine absorbs more detail. The “harder to read for more control” trade belongs to C++.',
      fa: 'در خط زمانی، گام Python دقیقاً همین است: دستور دادن به زبان روزمره نزدیک‌تر می‌شود و ماشین جزئیات بیشتری را جذب می‌کند. معاملهٔ «ناخواناتر به‌ازای کنترل بیشتر» مربوط به C++ است.',
    },
  },
}
