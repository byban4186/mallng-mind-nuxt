import type { EmotionSearchEntry } from '#shared/types/emotion'
import { chosungQueryTarget } from '#shared/utils/chosung'
import { normalizeText, searchKeys } from '#shared/utils/normalize'

/**
 * 400개 카탈로그를 한 번 내려받아 인메모리로 검색한다. 서버 왕복 없음.
 * 400행 규모라 이 방식이 가장 빠르고 가장 싸다 (docs/데이터-스키마.md 2).
 */
export function useEmotionSearch(query: Ref<string>) {
  const { data: catalog } = useFetch<EmotionSearchEntry[]>('/api/emotions/catalog', {
    key: 'emotion-catalog',
    // 원고가 수정돼도 세션 중에 바뀔 일이 없다
    getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key] ?? nuxtApp.static.data[key],
  })

  const results = computed<EmotionSearchEntry[]>(() => {
    const raw = query.value.trim()
    if (!raw || !catalog.value) return []

    const { query: q, useChosung } = chosungQueryTarget(raw)

    if (useChosung) {
      return catalog.value.filter(entry => entry.chosung.includes(q))
    }

    const keys = searchKeys(q)

    // 정확일치 → 접두일치 → 부분일치(유사어 포함) 순으로 쌓는다.
    // 정확히 1건이면 상세로 직행하므로 순서가 곧 동작이다.
    const exact: EmotionSearchEntry[] = []
    const prefix: EmotionSearchEntry[] = []
    const partial: EmotionSearchEntry[] = []

    for (const entry of catalog.value) {
      const haystack = [entry.normalized, ...entry.aliases.map(normalizeText)]

      if (keys.some(key => haystack.includes(key))) exact.push(entry)
      else if (keys.some(key => haystack.some(h => h.startsWith(key)))) prefix.push(entry)
      else if (keys.some(key => haystack.some(h => h.includes(key)))) partial.push(entry)
    }

    return [...exact, ...prefix, ...partial]
  })

  return { catalog, results }
}
