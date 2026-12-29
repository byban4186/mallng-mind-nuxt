import type { BodyPartCode } from '../constants/body-parts'
import type { SensationCode } from '../constants/sensations'

/** 감정 상세 9블록의 본문. docs/데이터-스키마.md 1의 emotion 테이블과 1:1. */
export interface Emotion {
  id: number
  /** 원고 관리용 코드 (예: E0142). CSV upsert 키 */
  code: string
  /** 정본 URL 경로. 발행 후에는 바꾸지 않는다 — 인쇄물 QR이 물고 나간다 */
  slug: string
  name: string
  category: string
  /** 1~5 */
  intensity: number
  definition: string
  situation: string
  thought: string
  bodyFeeling: string
  need: string
  question: string
  expression: string
  coping: string
  isPublished: boolean
  createdAt: string
  updatedAt: string
}

/** 목록·검색·후보 리스트에서 쓰는 축약형. 상세 본문을 내려보내지 않는다. */
export interface EmotionSummary {
  slug: string
  name: string
  category: string
  intensity: number
  /** 한 줄 정의 */
  definition: string
}

/** 상세 블록 8: 비슷한 감정과의 차이. 방향별로 문장이 다르므로 양방향 각각 저장한다. */
export interface RelatedEmotion {
  slug: string
  name: string
  definition: string
  difference: string
}

export interface EmotionBodyTag {
  partCode: BodyPartCode
  sensationCode: SensationCode
  weight: number
}

export const PRODUCT_TYPES = ['workbook', 'card', 'worksheet', 'nfc', 'product'] as const
export type ProductType = (typeof PRODUCT_TYPES)[number]

export interface Product {
  id: number
  name: string
  type: ProductType
  url: string
  thumbnail: string | null
}

/** `/emotion/[slug]` 한 페이지를 그리는 데 필요한 전부. */
export interface EmotionDetail extends Emotion {
  aliases: string[]
  bodyTags: EmotionBodyTag[]
  related: RelatedEmotion[]
  products: Product[]
}

/** 자동완성용. 400개 전량을 클라이언트에 내려 인메모리로 검색한다. */
export interface EmotionSearchEntry extends EmotionSummary {
  aliases: string[]
  /** 서버에서 미리 계산해 내려준다. 클라이언트가 매번 분해하지 않게 */
  chosung: string
  normalized: string
}
