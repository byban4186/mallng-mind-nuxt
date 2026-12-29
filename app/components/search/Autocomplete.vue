<script setup lang="ts">
import type { EmotionSearchEntry } from '#shared/types/emotion'

/** 서버 왕복 없음. useEmotionSearch 가 인메모리로 계산한 결과만 그린다. */
defineProps<{
  results: EmotionSearchEntry[]
}>()
</script>

<template>
  <ul
    v-if="results.length"
    class="absolute inset-x-0 top-full z-20 mt-1 max-h-72 overflow-y-auto rounded-xl border border-default bg-default shadow-lg"
  >
    <li v-for="entry in results.slice(0, 8)" :key="entry.slug">
      <NuxtLink :to="`/emotion/${entry.slug}`" class="block px-4 py-2 hover:bg-elevated">
        <span class="font-medium">{{ entry.name }}</span>
        <span class="ml-2 text-xs text-muted">{{ entry.definition }}</span>
      </NuxtLink>
    </li>
  </ul>
</template>
