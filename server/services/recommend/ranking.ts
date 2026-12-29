import type { Candidate } from '#shared/types/candidate'
import { CANDIDATE_MAX } from '#shared/constants/categories'

/**
 * 랭킹·다양성 보정 (docs/추천엔진-설계.md [5])
 *
 * 서운함·섭섭함·서러움처럼 인접 감정만 5개 나오면 사용자가 고를 수가 없다.
 * 점수·퍼센트는 절대 화면에 노출하지 않는다 — 정답처럼 보인다.
 */

export interface Scored extends Candidate {
  category: string
  intensity: number
  score: number
}

const MAX_PER_CATEGORY = 3

export function diversify(items: Scored[]): Candidate[] {
  const sorted = [...items].sort((a, b) =>
    // 동점 처리: 점수 → 강도 낮은 순 → 이름 가나다순.
    // 결정적으로 만들어야 같은 입력에 결과가 매번 흔들리지 않는다
    b.score - a.score
    || a.intensity - b.intensity
    || a.name.localeCompare(b.name, 'ko'),
  )

  const picked: Scored[] = []
  const deferred: Scored[] = []
  const perCategory = new Map<string, number>()

  for (const item of sorted) {
    const count = perCategory.get(item.category) ?? 0
    if (count >= MAX_PER_CATEGORY) {
      // 초과분은 버리지 않고 뒤로 민다. 다른 범주가 모자라면 다시 쓴다
      deferred.push(item)
      continue
    }
    perCategory.set(item.category, count + 1)
    picked.push(item)
  }

  const result = [...picked, ...deferred].slice(0, CANDIDATE_MAX)

  return result.map(({ slug, name, definition, reason }) => ({ slug, name, definition, reason }))
}
