import type { EmotionSummary } from '#shared/types/emotion'
import * as emotionRepo from '~~/server/repositories/emotion.repo'

/**
 * 오늘의 감정. 무작위가 아니라 **하루 단위 고정**이다.
 * 매 요청 무작위면 SSR 캐시가 무효가 되고, 새로고침마다 바뀌어 "오늘의"가 아니게 된다.
 */
export default defineEventHandler(async (event): Promise<EmotionSummary | null> => {
  setResponseHeader(event, 'Cache-Control', 'public, max-age=3600')

  return emotionRepo.pickDeterministic(new Date().toISOString().slice(0, 10))
})
