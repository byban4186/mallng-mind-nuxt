/**
 * 감정명 → slug (docs/데이터-스키마.md 1)
 *
 * 국어의 로마자 표기법에 따른 음절 단위 전사다. 자음 동화·구개음화 같은
 * 음운 변동은 적용하지 않는다. 정확한 표기가 필요하면 CMS에서 수동으로 고친다.
 *
 * ⚠️ slug 는 발행 이후 바꾸지 않는다. 인쇄물 QR·NFC 가 이 URL 을 물고 나가면
 * 되돌릴 수 없다. 불가피하게 바꿀 때는 emotion_slug_history 에 남기고 301 로 넘긴다.
 */

const HANGUL_BASE = 0xac00
const HANGUL_LAST = 0xd7a3
const JUNG_COUNT = 21
const JONG_COUNT = 28

const CHO = [
  'g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's',
  'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h',
]

const JUNG = [
  'a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa',
  'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i',
]

const JONG = [
  '', 'k', 'k', 'k', 'n', 'n', 'n', 't', 'l', 'k',
  'm', 'l', 'l', 'l', 'p', 'l', 'm', 'p', 't', 't',
  'ng', 't', 't', 'k', 't', 'p', 't',
]

/** 받침 있는 음절 뒤에 모음이 오면 받침이 다음 음절 초성으로 넘어간다 (연음) */
function romanizeSyllable(code: number): { cho: string, jung: string, jong: string } {
  const offset = code - HANGUL_BASE
  const choIndex = Math.floor(offset / (JUNG_COUNT * JONG_COUNT))
  const jungIndex = Math.floor((offset % (JUNG_COUNT * JONG_COUNT)) / JONG_COUNT)
  const jongIndex = offset % JONG_COUNT
  return {
    cho: CHO[choIndex]!,
    jung: JUNG[jungIndex]!,
    jong: JONG[jongIndex] ?? '',
  }
}

export function romanize(text: string): string {
  let out = ''
  for (const char of text.normalize('NFC')) {
    const code = char.codePointAt(0)!
    if (code >= HANGUL_BASE && code <= HANGUL_LAST) {
      const { cho, jung, jong } = romanizeSyllable(code)
      out += cho + jung + jong
    }
    else {
      out += char
    }
  }
  return out
}

export function slugify(name: string): string {
  return romanize(name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/**
 * 이미 쓰이고 있는 slug 와 겹치면 뒤에 -2, -3 을 붙인다.
 * 400개 원고를 일괄 등록할 때 동음이의 감정명이 있을 수 있다.
 */
export function uniqueSlug(name: string, taken: ReadonlySet<string>): string {
  const base = slugify(name)
  if (!taken.has(base)) return base

  let n = 2
  while (taken.has(`${base}-${n}`)) n += 1
  return `${base}-${n}`
}
