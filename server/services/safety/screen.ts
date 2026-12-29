import { normalizeText } from '#shared/utils/normalize'
import terms from './crisis-terms.json'

/**
 * 안전 스크리닝 (docs/추천엔진-설계.md [2])
 *
 * LLM 에 보내기 **전에** 규칙으로 먼저 거른다. 모델 판단에 맡기지 않는다.
 * 감지되면 후보 추천을 하지 않고 전용 안내 화면으로 전환한다.
 *
 * ⚠️ 감지 사실은 로그에 남기되 입력 원문은 절대 저장하지 않는다.
 */

const PATTERNS = terms.patterns.map(source => new RegExp(source))

export interface ScreenResult {
  crisis: boolean
}

export function screenInput(text: string): ScreenResult {
  const normalized = normalizeText(text)

  // 관용 표현('피곤해 죽겠다')을 먼저 지워 과탐지를 줄인다.
  // 과탐지는 사용자에게 차단당한 느낌을 준다.
  const masked = terms.exclusions.reduce(
    (acc, phrase) => acc.replaceAll(normalizeText(phrase), ''),
    normalized,
  )

  const hit
    = terms.terms.some(term => masked.includes(normalizeText(term)))
      || PATTERNS.some(pattern => pattern.test(text))

  if (hit) {
    // 원문 없이 발생 사실만 남긴다
    console.warn('[safety] crisis screening hit')
  }

  return { crisis: hit }
}
