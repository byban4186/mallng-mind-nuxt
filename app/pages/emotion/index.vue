<script setup lang="ts">
/** 감정 목록. 범주·강도 필터 + 가나다/초성 인덱스. SSR. */
useSeoMeta({
  title: '감정 목록 · 말랑한 마음',
  description: '400개의 감정을 범주와 강도로 둘러보세요.',
})

const category = ref<string | null>(null)
const intensity = ref<number | null>(null)

const { data: emotions } = await useFetch('/api/emotions', {
  query: { category, intensity },
})
</script>

<template>
  <div class="flex flex-col gap-6 py-8">
    <h1 class="text-xl">
      감정 둘러보기
    </h1>

    <EmotionFilterBar v-model:category="category" v-model:intensity="intensity" />

    <!-- TODO: 가나다·초성 인덱스. 400개를 한 번에 나열하면 스크롤이 감당이 안 된다 -->
    <ul class="grid gap-3 sm:grid-cols-2">
      <li v-for="emotion in emotions" :key="emotion.slug">
        <NuxtLink :to="`/emotion/${emotion.slug}`" class="block rounded-xl border border-default p-4 hover:bg-elevated">
          <p class="font-medium">
            {{ emotion.name }}
          </p>
          <p class="mt-1 text-sm text-muted">
            {{ emotion.definition }}
          </p>
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>
