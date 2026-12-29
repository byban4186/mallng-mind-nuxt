import type { RecommendResponse } from '#shared/types/candidate'
import { FEELING_INPUT_MAX, FEELING_INPUT_MIN } from '#shared/types/candidate'
import { generateCandidates } from '../llm/client'
import { screenInput } from '../safety/screen'
import { keywordCandidates } from './fallback-keyword'
import { diversify } from './ranking'

/**
 * 경로 ② 상황 입력 파이프라인 (docs/추천엔진-설계.md)
 *
 *   [1] 정규화 → [2] 안전 스크리닝 → [3] LLM → [4] 검증 → [5] 랭킹·다양성 → [6] 응답
 *
 * ⚠️ 이 함수는 HTTP 핸들러가 아니라 서비스다.
 *    scripts/eval/run.ts 가 골든셋 50문장을 돌릴 때 여기를 직접 import 한다.
 *    로직을 핸들러로 옮기면 회귀 측정이 불가능해진다.
 */
export async function recommendFromFeeling(rawText: string): Promise<RecommendResponse> {
  // [1] 정규화
  const text = rawText.trim().slice(0, FEELING_INPUT_MAX)
  if (text.length < FEELING_INPUT_MIN) {
    return { candidates: [], source: 'keyword' }
  }

  // [2] 안전 스크리닝 — LLM 에 보내기 '전에' 규칙으로 거른다
  if (screenInput(text).crisis) {
    return { crisis: true }
  }

  // [3] 후보 생성
  const llm = await generateCandidates(text)

  if (llm.ok) {
    // [4] 검증 — 모델이 스키마를 지켜도 코드로 다시 확인한다
    const verified = await verify(llm.candidates)

    // 검증 후 3개 미만이면 폴백 결과를 병합한다
    if (verified.length >= 3) {
      return { candidates: diversify(verified), source: 'llm' }
    }
    const merged = [...verified, ...await keywordCandidates(text)]
    return { candidates: diversify(dedupe(merged)), source: 'llm' }
  }

  // 폴백. 사용자에게 거절·장애 사실을 노출하지 않는다
  return { candidates: diversify(await keywordCandidates(text)), source: 'keyword' }
}

/**
 * slug 가 DB 에 실존하고 is_published = true 인지 확인하고, 중복을 제거한다.
 * 발행되지 않은 원고가 후보로 새어나가면 404 로 이어진다.
 */
async function verify(_candidates: { slug: string, reason: string }[]) {
  // TODO: emotionRepo.findPublishedBySlugs() 로 대조하고 Scored 로 변환
  return [] as Awaited<ReturnType<typeof keywordCandidates>>
}

function dedupe<T extends { slug: string }>(items: T[]): T[] {
  const seen = new Set<string>()
  return items.filter(item => !seen.has(item.slug) && seen.add(item.slug))
}
