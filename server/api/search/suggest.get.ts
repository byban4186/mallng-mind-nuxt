import type { CandidateResponse } from '#shared/types/candidate'
import * as emotionRepo from '~~/server/repositories/emotion.repo'

/**
 * 검색 0건일 때 유사 감정 제안 (요청서 59줄).
 * 후보 리스트 컴포넌트를 그대로 재사용하므로 CandidateResponse 형태로 돌려준다.
 */
export default defineEventHandler(async (event): Promise<CandidateResponse> => {
  const { q } = getQuery(event)
  if (typeof q !== 'string' || !q.trim()) {
    return { candidates: [], source: 'keyword' }
  }

  const similar = await emotionRepo.findSimilarByName(q)

  return {
    candidates: similar.map(emotion => ({
      slug: emotion.slug,
      name: emotion.name,
      definition: emotion.definition,
      reason: `'${q}'과(와) 비슷한 이름이에요`,
    })),
    source: 'keyword',
  }
})
