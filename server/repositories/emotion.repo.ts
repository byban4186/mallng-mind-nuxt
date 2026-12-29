import type { EmotionDetail, EmotionSearchEntry, EmotionSummary } from '#shared/types/emotion'

/**
 * 감정 조회의 단일 창구.
 *
 * ⚠️ `is_published = true` 필터가 여기 한 곳에만 있어야 한다.
 *    검색·상세·추천검증·카탈로그 스냅샷·사이트맵 5곳에서 조회가 일어나는데,
 *    한 군데만 빠뜨려도 미완성 원고가 공개된다.
 */

export interface ListFilter {
  category?: string | null
  intensity?: number | null
}

export async function list(_filter: ListFilter): Promise<EmotionSummary[]> {
  // TODO
  return []
}

export async function findDetailBySlug(_slug: string): Promise<EmotionDetail | null> {
  // TODO
  return null
}

/** 폐기된 slug → 현재 slug. 인쇄물 QR 이 옛 URL 을 물고 나간 경우 301 로 넘긴다. */
export async function findRedirect(_oldSlug: string): Promise<string | null> {
  // TODO
  return null
}

/** 자동완성용 전량. chosung·normalized 포함 */
export async function searchCatalog(): Promise<EmotionSearchEntry[]> {
  // TODO
  return []
}

/** 추천 검증용. 발행된 것만 돌려준다 */
export async function findPublishedBySlugs(_slugs: string[]): Promise<EmotionSummary[]> {
  // TODO
  return []
}

export async function listPublishedSlugs(): Promise<string[]> {
  // TODO
  return []
}

/** 오늘의 감정. 날짜를 시드로 고정 선택한다 — 무작위면 SSR 캐시가 무효가 된다. */
export async function pickDeterministic(_dateKey: string): Promise<EmotionSummary | null> {
  // TODO
  return null
}

/** 검색 0건일 때 이름이 비슷한 감정. pg_trgm 유사도 정렬. */
export async function findSimilarByName(_query: string): Promise<EmotionSummary[]> {
  // TODO
  return []
}
