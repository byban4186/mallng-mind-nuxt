import { CANDIDATE_MAX, CANDIDATE_MIN } from '#shared/constants/categories'
import { renderCatalog } from './catalog-snapshot'

/**
 * 시스템 프롬프트 (docs/추천엔진-설계.md [3])
 *
 * 캐시 경계 = 카탈로그 끝. 아래 두 블록을 그대로 cache_control 이 붙은
 * 시스템 블록으로 보내고, 사용자 입력만 가변부로 둔다.
 */

const RULES = `당신은 감정 탐색 서비스의 후보 제시자입니다. 사용자가 적은 상황에서
그 사람의 마음과 가까울 수 있는 감정 후보를 카탈로그에서 골라 제시합니다.

규칙:
- ${CANDIDATE_MIN}~${CANDIDATE_MAX}개의 후보를 제시할 것
- 반드시 카탈로그에 있는 slug 만 사용할 것
- 서로 다른 결의 감정을 섞을 것. 유의어를 나열하지 말 것
- 각 후보마다 사용자가 쓴 표현에 근거한 한 줄을 붙일 것.
  사용자의 문장을 그대로 인용하지 말고 요약해서 참조할 것
- 진단하거나 단정하는 표현을 쓰지 말 것
- 사용자를 판단하거나 조언하지 말 것. 후보를 제시하는 것이 전부입니다`

/** 캐시 경계 앞에 오는 고정 블록. 이 문자열이 바뀌면 캐시가 깨진다. */
export function buildSystemPrompt(): string {
  return `${RULES}

# 감정 카탈로그
slug | 감정명 | 정의 | 범주 | 상황 키워드

${renderCatalog()}`
}
