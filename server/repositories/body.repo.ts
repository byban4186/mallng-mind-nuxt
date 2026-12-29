import type { BodyPartCode } from '#shared/constants/body-parts'
import type { SensationCode } from '#shared/constants/sensations'
import type { BodySelection } from '#shared/types/body'

/** emotion_body 역조회. 부위·감각을 감정으로 되짚는다. */

export interface BodyMatch {
  slug: string
  name: string
  definition: string
  category: string
  intensity: number
  score: number
  /** 근거 문구 생성용. 실제로 일치한 쌍 */
  matched: BodySelection[]
}

export async function findByTags(_selections: BodySelection[]): Promise<BodyMatch[]> {
  // TODO: sensation 이 null 인 선택은 해당 부위의 모든 감각을 OR 로 조회
  return []
}

/** 부위별로 실제 등록된 감각. 빈 결과가 나올 선택지를 애초에 보여주지 않기 위해서다. */
export async function availableSensationsByPart(): Promise<Record<BodyPartCode, SensationCode[]>> {
  // TODO
  return {} as Record<BodyPartCode, SensationCode[]>
}
