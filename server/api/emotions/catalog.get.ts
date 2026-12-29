import type { EmotionSearchEntry } from '#shared/types/emotion'
import * as emotionRepo from '~~/server/repositories/emotion.repo'

/**
 * 자동완성용 전체 카탈로그. 400개 전량을 한 번에 내려보낸다.
 *
 * 400행 규모라 클라이언트 인메모리 검색이 서버 왕복보다 빠르고 싸다.
 * chosung·normalized 는 저장 시점에 계산된 것을 그대로 내려준다.
 */
export default defineEventHandler(async (event): Promise<EmotionSearchEntry[]> => {
  // 원고가 바뀌지 않는 한 고정이므로 오래 캐시한다
  setResponseHeader(event, 'Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400')

  return emotionRepo.searchCatalog()
})
