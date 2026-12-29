<script setup lang="ts">
import type { Candidate } from '#shared/types/candidate'

/** 감정명 + 한 줄 정의 + 근거 한 줄. 점수·퍼센트는 표시하지 않는다 — 정답처럼 보인다. */
defineProps<{
  candidate: Candidate
}>()
</script>

<template>
  <NuxtLink
    :to="`/emotion/${candidate.slug}`"
    class="block rounded-xl border border-default p-4 transition hover:bg-elevated"
  >
    <p class="font-medium">
      {{ candidate.name }}
    </p>
    <p class="mt-1 text-sm text-muted">
      {{ candidate.definition }}
    </p>
    <p class="mt-2 text-xs text-dimmed">
      {{ candidate.reason }}
    </p>
  </NuxtLink>
</template>
