/**
 * 검색어 정규화 (docs/데이터-스키마.md 2)
 *
 * emotion.normalized / emotion_alias 를 만들 때와, 클라이언트가 검색어를 던질 때
 * 같은 함수를 통과시켜야 "서운 함", "서운함!", "서운하다"가 한곳으로 모인다.
 */

/**
 * 공백·제로폭 문자·문장부호를 제거하고 NFC 로 통일한다.
 *
 * 제로폭 문자(U+200B~U+200D, U+FEFF)는 원고를 문서 편집기에서 복붙할 때 섞여 들어오는데,
 * 눈에 보이지 않아서 "분명히 같은 글자인데 검색이 안 된다"로 나타난다.
 * 이스케이프로 적는다 — 리터럴로 두면 소스 코드에서도 보이지 않는다.
 */
const INVISIBLE = /[\s\u200B-\u200D\uFEFF]/g
const PUNCTUATION = /[!-/:-@[-`{-~·“”‘’…]/g

export function normalizeText(text: string): string {
  return text
    .normalize('NFC')
    .toLowerCase()
    .replace(INVISIBLE, '')
    .replace(PUNCTUATION, '')
}

/**
 * 형용사·동사형 어미를 떼어 어간만 남긴다. "서운하다" → "서운".
 *
 * 형태소 분석기가 아니라 감정명에 실제로 붙는 어미만 다루는 목록이다.
 * 폴백 키워드 매칭(server/services/recommend/fallback-keyword.ts)과
 * 유사어 검색의 재현율을 올리는 용도이고, 여기서 놓친 표현은
 * emotion_alias 에 직접 등록하는 것이 정석이다.
 */
const ENDINGS = [
  '스럽다', '스러움', '스러운',
  '하였다', '했었다', '하겠다',
  '했다', '한다', '하다', '함', '해요', '해', '한',
  '했어요', '했어', '하네', '하고',
  '롭다', '로움', '로운',
  '되다', '됐다', '됨',
  '지다', '졌다', '짐',
  '이다', '였다', '임',
]

export function stripEnding(text: string): string {
  const base = normalizeText(text)
  for (const ending of ENDINGS) {
    if (base.length > ending.length && base.endsWith(ending)) {
      return base.slice(0, -ending.length)
    }
  }
  return base
}

/**
 * 한 감정을 찾기 위해 시도해볼 후보 키 목록. 중복은 제거된다.
 * 검색 파이프라인이 순서대로 시도한다 — 정확일치 → 어간일치 → 부분일치.
 */
export function searchKeys(text: string): string[] {
  return [...new Set([normalizeText(text), stripEnding(text)].filter(Boolean))]
}
