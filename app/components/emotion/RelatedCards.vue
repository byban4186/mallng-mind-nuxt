<script setup lang="ts">
import type { RelatedEmotion } from '#shared/types/emotion'

/**
 * 블록 8 — 비슷한 감정과의 차이. 이 서비스의 횡이동 지점이다.
 * 여기가 약하면 사용자가 한 감정만 보고 나간다.
 * 후보 리스트로 되돌아가지 않고 감정 사이를 옆으로 이동시킨다.
 */
defineProps<{
  related: RelatedEmotion[]
}>()
</script>

<template>
  <ul class="flex flex-col gap-3">
    <li v-for="item in related" :key="item.slug">
      <NuxtLink
        :to="`/emotion/${item.slug}`"
        class="block rounded-xl border border-default p-4 hover:bg-elevated"
      >
        <p class="font-medium">
          {{ item.name }}
        </p>
        <p class="mt-1 text-sm text-muted">
          {{ item.difference }}
        </p>
      </NuxtLink>
    </li>
  </ul>
</template>
