import type { Chapter, GlossaryEntry } from '../data/types'
import { chWelcome } from './ch1-welcome'
import { chWhatIsAI } from './ch2-what-is-ai'
import { chLanguage } from './ch3-language'
import { chHistory } from './ch4-history'
import { chThinking } from './ch5-thinking'
import { chAgents } from './ch6-agents'
import { chRecap } from './ch7-recap'
import { chRoadmap } from './ch8-roadmap'
import { glossary } from './glossary'

/** Course order = navigation order. Total ≈ 120 minutes. */
export const chapters: Chapter[] = [
  chWelcome,
  chWhatIsAI,
  chLanguage,
  chHistory,
  chThinking,
  chAgents,
  chRecap,
  chRoadmap,
]

export const chapterIds = chapters.map((c) => c.meta.id)

export function isChapterId(id: string): boolean {
  return chapterIds.includes(id)
}

export function chapterById(id: string): Chapter | undefined {
  return chapters.find((c) => c.meta.id === id)
}

/** Hash route for a chapter (works on GitHub Pages without server config). */
export function chapterHref(id: string): string {
  return `#/ch/${id}`
}

export { glossary }
export type { GlossaryEntry }
