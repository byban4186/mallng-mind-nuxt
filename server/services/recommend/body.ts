import type { BodySelection } from '#shared/types/body'
import type { CandidateResponse } from '#shared/types/candidate'
import { diversify } from './ranking'

/**
 * 경로 ③ 신체감각 파이프라인 (docs/추천엔진-설계.md)
 *
 * LLM 을 쓰지 않는다. 태그 역조회면 충분하고, 결정적이라 검증도 쉽다.
 *
 *   선택 쌍 → emotion_body 조회 → Σ weight → 동점 처리 → 상위 6개 → 다양성 보정
 */
export async function recommendFromBody(selections: BodySelection[]): Promise<CandidateResponse> {
  if (selections.length === 0) {
    return { candidates: [], source: 'body' }
  }

  let scored = await lookup(selections)

  // 선택이 많을수록 좁혀지지만, 3개 미만이 되면 감각 하나를 완화해서 재조회한다.
  // 사용자에게 "선택을 줄여보세요"라고 요구하지 않는다
  if (scored.length < 3 && selections.length > 1) {
    scored = await lookup(relax(selections))
  }

  return { candidates: diversify(scored), source: 'body' }
}

/**
 * 가장 최근에 더한 (부위, 감각) 쌍의 감각을 떼어 부위만 남긴다.
 * 부위만 남은 선택은 해당 부위의 모든 감각을 OR 로 조회한다.
 */
function relax(selections: BodySelection[]): BodySelection[] {
  const relaxed = [...selections]
  const lastWithSensation = relaxed.findLastIndex(s => s.sensation !== null)
  if (lastWithSensation >= 0) {
    relaxed[lastWithSensation] = { part: relaxed[lastWithSensation]!.part, sensation: null }
  }
  return relaxed
}

async function lookup(_selections: BodySelection[]) {
  // TODO: bodyRepo.findByTags() — 감정별 점수 = Σ(일치한 쌍의 weight)
  //       근거 문구는 매칭된 쌍에서 생성한다: "가슴의 답답함과 자주 함께 나타나요"
  return []
}
