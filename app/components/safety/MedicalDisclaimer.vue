<script setup lang="ts">
/**
 * 경로 ③ 주의 문구. 요청서 88~89줄.
 * `top` 은 탐색 화면 상단(감각이 곧 감정이 아니라는 안내),
 * `bottom` 은 결과 하단(지속 증상은 의료기관 확인 권유).
 */
defineProps<{
  placement: 'top' | 'bottom'
}>()
</script>

<template>
  <p class="rounded-lg bg-elevated px-4 py-3 text-xs text-muted">
    <template v-if="placement === 'top'">
      몸의 감각이 곧 특정 감정을 뜻하지는 않아요. 가까울 수 있는 감정을 함께 살펴보는 거예요.
    </template>
    <template v-else>
      통증이나 불편한 증상이 계속된다면 의료기관에서 확인해 보시길 권해요.
    </template>
  </p>
</template>
