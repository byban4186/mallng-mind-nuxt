import type { EmotionSummary } from '#shared/types/emotion'
import * as emotionRepo from '~~/server/repositories/emotion.repo'

/**
 * 감정 목록. 범주·강도 필터. 발행된 감정만 내려간다.
 *
 * 반환 타입을 명시한다 — 리포지토리가 스텁인 동안에도 클라이언트가 올바른 타입을
 * 보게 하고, 구현이 들어올 때 계약이 흔들리지 않게 한다.
 */
export default defineEventHandler(async (event): Promise<EmotionSummary[]> => {
  const { category, intensity } = getQuery(event)

  return emotionRepo.list({
    category: typeof category === 'string' ? category : null,
    intensity: intensity ? Number(intensity) : null,
  })
})
