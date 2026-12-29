<script setup lang="ts">
/**
 * 감정명 검색창. 초성(ㅅㅇㅎ) · 부분일치 · 유사어를 같은 입력창에서 처리한다.
 * 메인에서는 가장 위에 놓되, ②③ 진입 카드와 시각적 무게를 비슷하게 둔다.
 */
const query = ref('')
const { results } = useEmotionSearch(query)

const router = useRouter()

function submit() {
  if (!query.value.trim()) return

  // 정확히 1건이면 후보 리스트를 건너뛰고 상세로 직행한다
  if (results.value.length === 1) {
    router.push(`/emotion/${results.value[0]!.slug}`)
    return
  }
  router.push({ path: '/search', query: { q: query.value } })
}
</script>

<template>
  <form class="relative" @submit.prevent="submit">
    <UInput
      v-model="query"
      size="xl"
      placeholder="감정 이름을 적어보세요 (예: 서운함, ㅅㅇㅎ)"
      icon="i-lucide-search"
      class="w-full"
    />
    <SearchAutocomplete v-if="query" :results="results" />
  </form>
</template>
