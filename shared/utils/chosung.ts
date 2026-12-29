/**
 * 초성 검색 (docs/데이터-스키마.md 2 · 검색 인덱스)
 *
 * 서버는 저장 시점에 emotion.chosung / emotion_alias.chosung 을 계산해두고,
 * 클라이언트는 자동완성에서 입력값을 같은 함수로 분해해 비교한다.
 * 양쪽이 같은 구현을 써야 하므로 shared/ 에 둔다.
 */

const HANGUL_BASE = 0xac00
const HANGUL_LAST = 0xd7a3
const JUNG_COUNT = 21
const JONG_COUNT = 28

/** 초성 19자. 인덱스 순서가 유니코드 조합 순서와 같아야 한다 */
const CHOSUNG = [
  'ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ',
  'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ',
] as const

const CHOSUNG_SET = new Set<string>(CHOSUNG)

/**
 * 완성형 음절을 초성으로 바꾼다. 한글이 아닌 문자는 그대로 둔다.
 * `서운함` → `ㅅㅇㅎ`
 */
export function toChosung(text: string): string {
  let out = ''
  for (const char of text) {
    const code = char.codePointAt(0)!
    if (code >= HANGUL_BASE && code <= HANGUL_LAST) {
      const index = Math.floor((code - HANGUL_BASE) / (JUNG_COUNT * JONG_COUNT))
      out += CHOSUNG[index]
    }
    else {
      out += char
    }
  }
  return out
}

/** 입력이 초성만으로 이루어졌는지. `ㅅㅇㅎ` → true, `서운` → false */
export function isChosungOnly(text: string): boolean {
  const trimmed = text.replace(/\s/g, '')
  if (trimmed.length === 0) return false
  return [...trimmed].every(char => CHOSUNG_SET.has(char))
}

/**
 * 검색어가 초성 질의인지 판단해 적절한 대상 문자열을 돌려준다.
 * 자동완성에서 `ㅅㅇ` 은 초성 인덱스에, `서운` 은 원문에 매칭돼야 한다.
 */
export function chosungQueryTarget(query: string): { query: string, useChosung: boolean } {
  const useChosung = isChosungOnly(query)
  return {
    query: useChosung ? query.replace(/\s/g, '') : query,
    useChosung,
  }
}
