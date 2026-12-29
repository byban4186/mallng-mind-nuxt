<script setup lang="ts">
/**
 * 상세 페이지 상단 고정 네비. 모바일에서 9블록은 매우 길다.
 * 전부 나열하지 않고 2·3·5·7·8 블록만 노출한다 (docs/정보구조-화면설계.md).
 */
const anchors = [
  { id: 'situation', label: '이런 상황' },
  { id: 'body', label: '몸의 느낌' },
  { id: 'question', label: '물어보기' },
  { id: 'coping', label: '해볼 것' },
  { id: 'related', label: '비슷한 감정' },
]
</script>

<template>
  <nav class="sticky top-0 z-10 -mx-4 overflow-x-auto bg-default/90 px-4 py-2 backdrop-blur lg:hidden">
    <ul class="flex gap-2 whitespace-nowrap text-xs">
      <li v-for="anchor in anchors" :key="anchor.id">
        <a :href="`#${anchor.id}`" class="rounded-full bg-elevated px-3 py-1">
          {{ anchor.label }}
        </a>
      </li>
    </ul>
  </nav>
</template>
