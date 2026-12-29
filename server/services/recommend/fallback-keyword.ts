import type { Scored } from './ranking'

/**
 * 폴백 — 키워드 매칭 (docs/추천엔진-설계.md · 폴백)
 *
 * LLM 실패·거절·타임아웃 시. 품질이 낮지만 **화면이 비지 않게 하는 것**이 목적이다.
 * 매칭이 0건이면 후보 대신 전체 목록으로 유도한다 (빈 배열을 돌려준다).
 */
export async function keywordCandidates(_text: string): Promise<Scored[]> {
  // TODO
  // 1. 입력을 형태소 단위로 쪼갠다 (shared/utils/normalize.ts 의 searchKeys 활용)
  // 2. emotion_keyword / emotion_alias 와 매칭
  // 3. 매칭 수 × weight 합으로 정렬, 상위 5개
  // 4. 근거 문구를 매칭된 키워드로 생성: "'무관심'이라는 표현과 가까워요"
  return []
}
