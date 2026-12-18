import type { Bi } from '../data/types'

export interface ExitPrompt {
  id: string
  prompt: Bi
  answer: Bi
}

/** Exit ticket for the recap chapter: finish the sentence, then compare with a model answer. */
export const exitTicket: {
  title: Bi
  intro: Bi
  prompts: ExitPrompt[]
} = {
  title: { en: 'Exit ticket', fa: 'بلیت خروج' },
  intro: {
    en: 'Close the notes in your head and finish each sentence out loud — then reveal the model answer and compare.',
    fa: 'یادداشت‌ها را کنار بگذارید و هر جمله را بلند کامل کنید — سپس پاسخ نمونه را نمایش دهید و مقایسه کنید.',
  },
  prompts: [
    {
      id: 'model',
      prompt: { en: 'A language model does…', fa: 'یک Language Model ...' },
      answer: {
        en: '…predicts a likely next chunk of text from its context, then feeds that choice back as input for the next step. Prediction, not a lookup.',
        fa: '... chunk بعدی محتمل را از دل context پیش‌بینی می‌کند و همان انتخاب را به‌عنوان ورودی گام بعد بازخورد می‌دهد. prediction، نه جست‌وجو.',
      },
    },
    {
      id: 'thinking',
      prompt: { en: 'Simulated thinking is…', fa: 'Simulated thinking ...' },
      answer: {
        en: '…a chain of generated steps where each step becomes input for the next. It is reasoning-shaped text, not a human mind — useful, but no guarantee of truth.',
        fa: '... زنجیره‌ای از گام‌های تولیدشده که هر گام ورودی گام بعد می‌شود. متنی شبیه استدلال است، نه ذهن انسانی — سودمند، اما بی‌تضمین درستی.',
      },
    },
    {
      id: 'agent',
      prompt: { en: 'An agent is…', fa: 'یک agent ...' },
      answer: {
        en: '…a model in a loop with an environment and actions. It observes, thinks (when planning is switched on), acts — and the environment reports back, so something gets done.',
        fa: '... یک model در یک loop به‌همراه environment و اقدام‌ها. مشاهده می‌کند، فکر می‌کند (وقتی برنامه‌ریزی روشن است)، اقدام می‌کند — و environment گزارش می‌دهد، پس کاری انجام می‌شود.',
      },
    },
  ],
}
