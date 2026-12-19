import type { Bi, Lang } from '../data/types'

/** Shared bilingual data for the timeline (chapter text + animation E). */
export interface Era {
  id: string
  label: Bi
  who: Bi
  /** 0–8: how much the machine does on its own once instructed. */
  agency: number
}

export const eras: Era[] = [
  {
    id: 'humans',
    label: { en: 'Human calculators', fa: 'ماشین‌حساب‌های انسانی' },
    who: { en: 'Other humans, by handing over calculations', fa: 'انسان‌های دیگر، با سپردن محاسبات' },
    agency: 0,
  },
  {
    id: 'machine-language',
    label: { en: 'Machine language', fa: 'Machine language' },
    who: { en: 'Specialists who speak the machine’s raw language', fa: 'متخصصانی که زبان خام ماشین را می‌دانند' },
    agency: 1,
  },
  {
    id: 'programmer',
    label: { en: 'The programmer', fa: 'برنامه‌نویس' },
    who: { en: 'A dedicated translator role appears', fa: 'نقش مترجم اختصاصی پدید می‌آید' },
    agency: 2,
  },
  {
    id: 'assembly',
    label: { en: 'Assembly', fa: 'Assembly' },
    who: { en: 'Programmers, with readable mnemonics', fa: 'برنامه‌نویسان، با نمادهای خوانا' },
    agency: 3,
  },
  {
    id: 'c',
    label: { en: 'C', fa: 'C' },
    who: { en: 'Programmers, closer to plain logic', fa: 'برنامه‌نویسان، نزدیک‌تر به منطق ساده' },
    agency: 4,
  },
  {
    id: 'cpp',
    label: { en: 'C++', fa: 'C++' },
    who: { en: 'Programmers who accept complexity for control', fa: 'برنامه‌نویسانی که پیچیدگی را به‌ازای کنترل می‌پذیرند' },
    agency: 5,
  },
  {
    id: 'python',
    label: { en: 'Python', fa: 'Python' },
    who: { en: 'Far more people, close to natural language', fa: 'افراد بسیار بیشتر، نزدیک به زبان طبیعی' },
    agency: 6,
  },
  {
    id: 'genai',
    label: { en: 'Generative AI', fa: 'Generative AI' },
    who: { en: 'Anyone who can describe the goal', fa: 'هرکسی که بتواند هدف را توصیف کند' },
    agency: 7,
  },
  {
    id: 'environment',
    label: { en: '…and an environment', fa: '…و یک environment' },
    who: { en: 'Anyone — the machine then acts on its own', fa: 'هر کس — سپس ماشین خودش اقدام می‌کند' },
    agency: 8,
  },
]

/** A: candidate next chunks with relative weights (diagram data, Latin digits). */
export const tokenCandidates: { word: Bi; weight: number }[] = [
  { word: { en: 'hangar', fa: 'آشیانه' }, weight: 40 },
  { word: { en: 'runway', fa: 'باند' }, weight: 25 },
  { word: { en: 'weather', fa: 'هوا' }, weight: 20 },
  { word: { en: 'silence', fa: 'سکوت' }, weight: 10 },
  { word: { en: 'unicorn', fa: 'تک‌شاخ' }, weight: 5 },
]

export const tokenSentenceStart: Record<Lang, string[]> = {
  en: ['The', 'inspection', 'drone', 'flew', 'over', 'the'],
  fa: ['پهپاد', 'بازرسی', 'بالای', 'آشیانه', 'به', 'سمت'],
}

/** B: context spotlight — sentence tokens and their topic groups. */
export const spotlightSentence: Record<Lang, { tokens: string[]; groups: number[] }> = {
  en: {
    tokens: ['The', 'inspection', 'drone', 'checked', 'the', 'fuel', 'before', 'its', 'flight'],
    // groups: 0 mission, 1 action, 2 aircraft, 3 other
    groups: [3, 0, 0, 1, 3, 2, 3, 0, 2],
  },
  fa: {
    tokens: ['هواپیمای', 'بدون', 'سرنشین', 'بازرسی', 'سوخت', 'را', 'پیش', 'از', 'پرواز', 'بررسی', 'کرد'],
    groups: [0, 0, 0, 0, 2, 3, 3, 3, 2, 1, 1],
  },
}

/** C: train-of-thought steps (task: drone battery check). */
export const thoughtSteps: Bi[] = [
  {
    en: 'Restate: I must check the battery before the flight.',
    fa: 'بازنویسی: پیش از پرواز باید باتری را بررسی کنم.',
  },
  {
    en: 'Read the reported charge level: 41%.',
    fa: 'خواندن سطح شارژ گزارش‌شده: ۴۱ درصد.',
  },
  {
    en: 'Compare with today’s minimum: mission needs 60%.',
    fa: 'مقایسه با حداقل امروز: مأموریت ۶۰ درصد می‌خواهد.',
  },
  {
    en: 'Below the limit → flag “do not fly”, suggest a battery swap.',
    fa: 'زیر حد → پرچم «پرواز ممنوع»، پیشنهاد تعویض باتری.',
  },
]

/** D: agent-loop stage descriptions. */
export const loopStages: { id: 'observe' | 'think' | 'act'; text: Bi }[] = [
  {
    id: 'observe',
    text: { en: 'See what the environment holds right now.', fa: 'دیدن آنچه environment اکنون در خود دارد.' },
  },
  {
    id: 'think',
    text: {
      en: 'Plan the next move (simulated thinking).',
      fa: 'برنامه‌ریزی حرکت بعدی (simulated thinking).',
    },
  },
  {
    id: 'act',
    text: {
      en: 'Do something that changes the environment.',
      fa: 'انجام کاری که environment را تغییر دهد.',
    },
  },
]

/** F: meaning-space districts (word → district). Districts drive colour + neighbours. */
export interface District {
  id: string
  name: Bi
  color: string
  words: Bi[]
}

export const districts: District[] = [
  {
    id: 'daily',
    name: { en: 'Everyday life', fa: 'زندگی روزمره' },
    color: '#7aa2f7',
    words: [
      { en: 'bread', fa: 'نان' },
      { en: 'home', fa: 'خانه' },
      { en: 'street', fa: 'خیابان' },
      { en: 'market', fa: 'بازار' },
    ],
  },
  {
    id: 'engineering',
    name: { en: 'Engineering', fa: 'مهندسی' },
    color: '#e0af68',
    words: [
      { en: 'wing', fa: 'بال' },
      { en: 'torque', fa: 'گشتاور' },
      { en: 'engine', fa: 'موتور' },
      { en: 'circuit', fa: 'مدار' },
    ],
  },
  {
    id: 'emotions',
    name: { en: 'Emotions', fa: 'هیجان‌ها' },
    color: '#f7768e',
    words: [
      { en: 'joy', fa: 'شادی' },
      { en: 'fear', fa: 'ترس' },
      { en: 'calm', fa: 'آرامش' },
      { en: 'anger', fa: 'خشم' },
    ],
  },
  {
    id: 'science',
    name: { en: 'Science', fa: 'علوم' },
    color: '#9ece6a',
    words: [
      { en: 'atom', fa: 'اتم' },
      { en: 'orbit', fa: 'مدار' },
      { en: 'gene', fa: 'ژن' },
      { en: 'proof', fa: 'اثبات' },
    ],
  },
]

/** G: agent sandbox — inspection points on the hangar floor (x/z in metres). */
export const inspectionPoints: { id: string; x: number; z: number }[] = [
  { id: 'P1', x: -3, z: -2 },
  { id: 'P2', x: 3, z: -2 },
  { id: 'P3', x: 3, z: 2.5 },
  { id: 'P4', x: -3, z: 2.5 },
]

/** H: example input → machine → output for the three kinds of AI. */
export interface KindExample {
  input: Bi
  machine: Bi
  machineSub: Bi
  output: Bi
}

export const kindExamples: Record<'deterministic' | 'scientific' | 'generative', KindExample> = {
  deterministic: {
    input: { en: 'Room = 30°C, limit = 22°C', fa: 'اتاق = 30 درجه، حد = 22 درجه' },
    machine: { en: 'Fixed rule', fa: 'قاعده ثابت' },
    machineSub: { en: 'if T > limit → ON', fa: 'اگر دما > حد → روشن' },
    output: { en: 'Cooling: ON (always)', fa: 'خنک‌سازی: روشن (همیشه)' },
  },
  scientific: {
    input: { en: 'Email: “Claim your prize now!”', fa: 'ایمیل: «همین حالا جایزه‌ات را بگیر!»' },
    machine: { en: 'Predictive ML model', fa: 'مدل machine learning پیش‌بینانه' },
    machineSub: { en: 'learned from labeled examples', fa: 'آموخته از نمونه‌های برچسب‌دار' },
    output: { en: 'Label: spam → move to Junk', fa: 'برچسب: هرزنامه ← انتقال به هرزنامه' },
  },
  generative: {
    input: { en: 'Prompt: a haiku about flight', fa: 'Prompt: هایکویی درباره پرواز' },
    machine: { en: 'Predict next chunk, repeat', fa: 'پیش‌بینی chunk بعدی، تکرار' },
    machineSub: { en: 'score candidates → pick → feed back', fa: 'امتیازدهی ← انتخاب ← بازخورد' },
    output: {
      en: '“wings lift the morning — clouds step aside for one breath”',
      fa: '«بال‌ها صبح را بلند می‌کنند — ابرها یک نفس کنار می‌روند»',
    },
  },
}

export const shortLabels: Record<string, Bi> = {
  welcome: { en: 'Welcome', fa: 'خوش‌آمد' },
  'what-is-ai': { en: 'What is AI?', fa: 'AI چیست؟' },
  language: { en: 'Language', fa: 'زبان' },
  history: { en: 'History', fa: 'تاریخچه' },
  thinking: { en: 'Thinking', fa: 'Thinking' },
  agents: { en: 'Agents', fa: 'Agent‌ها' },
  recap: { en: 'Recap', fa: 'مرور' },
  roadmap: { en: 'Next', fa: 'ادامه' },
}

export function biText(b: Bi, lang: Lang): string {
  return b[lang]
}
