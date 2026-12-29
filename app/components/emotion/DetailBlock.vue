<script setup lang="ts">
/**
 * 감정 상세 9블록의 공통 래퍼. 앵커 네비(2·3·5·7·8)가 여기 `id` 로 점프한다.
 * 블록마다 카드 경계를 뚜렷이 해서 긴 페이지를 스캔할 수 있게 한다.
 */
defineProps<{
  id: string
  title: string
}>()
</script>

<template>
  <section :id="id" class="scroll-mt-16 border-t border-default py-8">
    <h2 class="mb-3 text-sm font-medium text-muted">
      {{ title }}
    </h2>
    <slot />
  </section>
</template>
