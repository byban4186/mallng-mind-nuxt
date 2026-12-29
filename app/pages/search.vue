<script setup lang="ts">
/**
 * 검색 결과. 0건이면 후보 리스트 컴포넌트를 재사용해 유사 감정을 제안한다
 * (요청서 59줄) — 새 컴포넌트를 만들지 않는다.
 */
const route = useRoute()

const query = ref(String(route.query.q ?? ''))
const { results } = useEmotionSearch(query)

useSeoMeta({ title: () => `'${query.value}' 검색 결과 · 말랑한 마음` })

const { data: suggestions } = await useFetch('/api/search/suggest', {
  query: { q: query },
  immediate: false,
})

watch(results, async (list) => {
  // TODO: 0건일 때만 서버에 유사 감정을 물어본다
  if (list.length === 0 && query.value) await refreshNuxtData()
})
</script>

<template>
  <div class="flex flex-col gap-6 py-8">
    <SearchBox />

    <template v-if="results.length">
      <ul class="flex flex-col gap-3">
        <li v-for="entry in results" :key="entry.slug">
          <EmotionCandidateCard
            :candidate="{ slug: entry.slug, name: entry.name, definition: entry.definition, reason: '' }"
          />
        </li>
      </ul>
    </template>

    <!-- 0건 → 후보 리스트 재사용 -->
    <EmotionCandidateList v-else-if="suggestions?.candidates?.length" :candidates="suggestions.candidates" />

    <p v-else class="text-sm text-muted">
      찾으시는 이름이 없네요. 지금 상황을 적어보시면 가까운 감정을 함께 찾아볼게요.
    </p>
  </div>
</template>
