import type { BodyPartCode } from '../constants/body-parts'
import type { SensationCode } from '../constants/sensations'

/**
 * 경로 ③ 선택 단위. 다중 부위 × 다중 감각이 가능하다.
 * 부위만 고르고 감각을 안 골랐으면 sensation이 null이고,
 * 서버는 해당 부위의 모든 감각을 OR로 조회한다.
 */
export interface BodySelection {
  part: BodyPartCode
  sensation: SensationCode | null
}

export interface BodyRecommendRequest {
  selections: BodySelection[]
}

/** 같은 (부위, 감각) 쌍이 두 번 선택되지 않게 만드는 키. 칩 목록 dedupe에 쓴다. */
export function selectionKey(selection: BodySelection): string {
  return `${selection.part}:${selection.sensation ?? '*'}`
}
