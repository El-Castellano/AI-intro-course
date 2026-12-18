import type { Bi } from '../data/types'

/** Quick-classify strip in the "What is AI?" chapter. */
export type ExampleCategory = 'deterministic' | 'scientific' | 'generative'

export interface ExampleItem {
  id: string
  label: Bi
  cat: ExampleCategory
  why: Bi
}

export const exampleItems: ExampleItem[] = [
  {
    id: 'thermostat',
    label: {
      en: 'A thermostat switches the heating on below 22°C and off above it.',
      fa: 'ترموستات گرمایش را زیر ۲۲ درجه روشن و بالای آن خاموش می‌کند.',
    },
    cat: 'deterministic',
    why: {
      en: 'Hand-written rule: the same temperature always gives the same switch; nothing is learned.',
      fa: 'قاعدهٔ دست‌نویس: همان دما همیشه همان نتیجه را می‌دهد؛ چیزی آموخته نمی‌شود.',
    },
  },
  {
    id: 'chess',
    label: {
      en: 'A chess engine searches ahead to pick the strongest move.',
      fa: 'موتور شطرنج چند حرکت جلوتر را می‌گردد تا قوی‌ترین حرکت را برگزیند.',
    },
    cat: 'scientific',
    why: {
      en: 'Search and optimization over moves — classical AI: hand-coded rules, but it searches a decision space.',
      fa: 'جست‌وجو و بهینه‌سازی روی حرکت‌ها — هوش مصنوعی کلاسیک: قواعد دست‌نویس، اما در فضایی از تصمیم‌ها جست‌وجو می‌کند.',
    },
  },
  {
    id: 'spam',
    label: {
      en: 'A spam filter moves suspicious emails out of your inbox.',
      fa: 'فیلتر هرزنامه ایمیل‌های مشکوک را از صندوق ورودی‌تان بیرون می‌برد.',
    },
    cat: 'scientific',
    why: {
      en: 'It learned from labeled examples to output a label: predictive machine learning.',
      fa: 'از نمونه‌های برچسب‌دار آموخته تا یک برچسب تولید کند: machine learning پیش‌بینانه.',
    },
  },
  {
    id: 'chatbot',
    label: {
      en: 'A chatbot writes a poem in the style you ask for.',
      fa: 'یک chatbot شعری در همان سبکی که بخواهید می‌نویسد.',
    },
    cat: 'generative',
    why: {
      en: 'It generates new text from learned patterns — generative AI.',
      fa: 'متن تازه‌ای از الگوهای آموخته‌شده تولید می‌کند — Generative AI.',
    },
  },
  {
    id: 'spreadsheet',
    label: {
      en: 'A spreadsheet formula adds up your monthly expenses.',
      fa: 'فرمول یک صفحه‌گسترده هزینه‌های ماهانه‌تان را جمع می‌زند.',
    },
    cat: 'deterministic',
    why: {
      en: 'Fixed arithmetic rules: the same numbers in, the same total out.',
      fa: 'قواعد حساب ثابت: همان اعداد وارد شوند، همان جمع بیرون می‌آید.',
    },
  },
  {
    id: 'recommender',
    label: {
      en: 'A streaming service predicts which film you will like.',
      fa: 'یک سرویس پخش، فیلمی را که دوست خواهید داشت پیش‌بینی می‌کند.',
    },
    cat: 'scientific',
    why: {
      en: 'It learned from viewing examples to predict a score — predictive machine learning.',
      fa: 'از نمونه‌های تماشا آموخته تا امتیازی را prediction کند — machine learning پیش‌بینانه.',
    },
  },
]
