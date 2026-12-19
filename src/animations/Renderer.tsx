import type { AnimationId } from '../data/types'
import { RoadmapAnim } from './RoadmapAnim'
import { NextTokenRoulette } from './NextTokenRoulette'
import { AttentionSpotlight } from './AttentionSpotlight'
import { TrainOfThought } from './TrainOfThought'
import { AgentLoop } from './AgentLoop'
import { TimelineAnim } from './TimelineAnim'
import { MeaningCity } from './MeaningCity'
import { AgentSandbox } from './AgentSandbox'
import { ThreeKindsAI } from './ThreeKindsAI'
import { TrainingInference } from './TrainingInference'
import { Misconceptions } from '../components/Misconceptions'

/** Maps a chapter's animation id to its component. */
export function AnimationRenderer({ id }: { id: AnimationId }) {
  switch (id) {
    case 'roadmap':
      return <RoadmapAnim />
    case 'A':
      return <NextTokenRoulette />
    case 'B':
      return <AttentionSpotlight />
    case 'C':
      return <TrainOfThought />
    case 'D':
      return <AgentLoop />
    case 'E':
      return <TimelineAnim />
    case 'F':
      return <MeaningCity />
    case 'G':
      return <AgentSandbox />
    case 'H':
      return <ThreeKindsAI />
    case 'I':
      return <TrainingInference />
    case 'misconceptions':
      return <Misconceptions />
  }
}
