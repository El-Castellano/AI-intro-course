/** Shared content types. Content files are the single source of truth for text. */

export type Lang = 'en' | 'fa'

/** A string that exists in both languages. */
export interface Bi {
  en: string
  fa: string
}

/** Parallel arrays (same length in both languages). */
export interface BiList {
  en: string[]
  fa: string[]
}

/**
 * Content blocks. Inline glossary markup: wrap a glossary id in double braces,
 * e.g. "An {{agent}} acts in an {{environment}}."
 */
export type Block =
  | { t: 'h'; text: Bi }
  | { t: 'p'; text: Bi }
  | { t: 'ul'; items: BiList }
  | { t: 'key'; text: Bi }
  | { t: 'analogy'; text: Bi }
  | { t: 'note'; text: Bi }
  | { t: 'table'; head: Bi[]; rows: Bi[][] } // rows are aligned: same length, same order in both languages

export interface Question {
  q: Bi
  options: BiList
  answer: number
  explain: Bi
}

export type AnimationId =
  | 'roadmap' // small 2D course-map (welcome + roadmap chapters)
  | 'A' // next-token roulette (2D)
  | 'B' // attention spotlight (2D)
  | 'C' // train-of-thought chain (2D)
  | 'D' // agent loop diagram (2D)
  | 'E' // accessibility timeline (2D)
  | 'F' // meaning-space city (3D)
  | 'G' // agent environment sandbox (3D)
  | 'H' // three kinds of AI machines (2D)
  | 'I' // training → inference scatter on a coordinate system (3D)
  | 'misconceptions' // misconception flip cards (2D, recap chapter)

export interface ChapterMeta {
  id: string
  num: number // 1..8, shown in nav
  minutes: number
  title: Bi
  animations: AnimationId[]
}

export interface Chapter {
  meta: ChapterMeta
  objectives: BiList
  blocks: Block[]
  check: Question
  /** Optional applied follow-up question; the chapter check passes when both are solved. */
  scenario?: Question
}

export interface GlossaryEntry {
  id: string
  term: Bi
  def: Bi
}
