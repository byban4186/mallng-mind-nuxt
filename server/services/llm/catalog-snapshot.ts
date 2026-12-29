import type { EmotionSummary } from '#shared/types/emotion'

/**
 * 프롬프트 캐시 경계에 들어가는 400개 감정 카탈로그.
 *
 * 카탈로그가 바뀌면 프롬프트 캐시가 깨진다. 원고 수정은 CMS 에서 즉시 반영하되,
 * 프로덕션에서는 캐시 무효화가 **배포 단위로만** 일어나도록 빌드 타임에 스냅샷한다.
 * (매 요청마다 DB 에서 읽어오면 캐시 적중률이 0 이 된다)
 */

export interface CatalogEntry extends EmotionSummary {
  /** 상황 키워드 3~5개. 전수 태깅하지 않는다 */
  keywords: string[]
}

let snapshot: CatalogEntry[] | null = null

/** 빌드 타임에 한 번 채운다. 이후 프로세스 수명 동안 고정이다. */
export function setCatalogSnapshot(entries: CatalogEntry[]) {
  snapshot = entries
}

export function getCatalogSnapshot(): CatalogEntry[] {
  if (!snapshot) {
    throw new Error('카탈로그 스냅샷이 없습니다. 빌드 타임에 setCatalogSnapshot 을 호출하세요.')
  }
  return snapshot
}

/** 구조화 출력의 enum 에 넣을 slug 목록. 환각을 원천 차단하는 유일한 방법이다. */
export function catalogSlugs(): string[] {
  return getCatalogSnapshot().map(entry => entry.slug)
}

/** 시스템 프롬프트에 들어갈 카탈로그 본문. 한 줄에 한 감정. */
export function renderCatalog(): string {
  return getCatalogSnapshot()
    .map(e => `${e.slug} | ${e.name} | ${e.definition} | ${e.category} | ${e.keywords.join(',')}`)
    .join('\n')
}
