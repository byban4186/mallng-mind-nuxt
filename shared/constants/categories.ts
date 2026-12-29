/**
 * 감정 범주 · 강도 (docs/데이터-스키마.md 1)
 *
 * TODO: 범주 목록은 말랑한 마음에서 제공할 400개 원고를 받은 뒤 확정한다.
 * 아래는 필터 UI와 추천 다양성 보정(ranking.ts)을 먼저 짜기 위한 잠정값이다.
 */

export interface EmotionCategory {
  code: string
  label: string
}

export const EMOTION_CATEGORIES = [
  { code: 'sad', label: '슬픔' },
  { code: 'angry', label: '분노' },
  { code: 'fear', label: '불안·두려움' },
  { code: 'lonely', label: '외로움' },
  { code: 'shame', label: '부끄러움·수치' },
  { code: 'joy', label: '기쁨' },
  { code: 'calm', label: '평온' },
  { code: 'confused', label: '혼란' },
] as const satisfies readonly EmotionCategory[]

export type EmotionCategoryCode = (typeof EMOTION_CATEGORIES)[number]['code']

/** 강도 1~5. 필터링과 추천 랭킹의 다양성 보정에 쓴다. */
export const INTENSITY_MIN = 1
export const INTENSITY_MAX = 5

/** 후보 리스트는 4~6개. 3개 이하면 단정처럼 보이고 7개 이상이면 고르지 못한다. */
export const CANDIDATE_MIN = 4
export const CANDIDATE_MAX = 6
