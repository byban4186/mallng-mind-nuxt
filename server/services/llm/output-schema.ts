import { CANDIDATE_MAX, CANDIDATE_MIN } from '#shared/constants/categories'
import { catalogSlugs } from './catalog-snapshot'

/**
 * 구조화 출력 스키마 (docs/추천엔진-설계.md [3])
 *
 * enum 에 400개 slug 를 나열하면 스키마가 커지지만, 이것이 환각을 원천 차단하는
 * 유일한 방법이다. 스키마도 캐시 경계 앞에 두어 매 요청 비용에 포함되지 않게 한다.
 */
export function buildOutputSchema() {
  return {
    type: 'object',
    properties: {
      candidates: {
        type: 'array',
        minItems: CANDIDATE_MIN,
        maxItems: CANDIDATE_MAX,
        items: {
          type: 'object',
          properties: {
            slug: { type: 'string', enum: catalogSlugs() },
            reason: { type: 'string', maxLength: 60 },
          },
          required: ['slug', 'reason'],
          additionalProperties: false,
        },
      },
    },
    required: ['candidates'],
    additionalProperties: false,
  } as const
}
