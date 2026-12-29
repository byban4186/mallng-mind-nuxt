<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
</script>

<template>
  <div class="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 px-6 text-center">
    <p class="text-lg">
      {{ error.statusCode === 404 ? '찾으시는 감정이 없어요' : '잠시 문제가 생겼어요' }}
    </p>
    <p class="text-sm text-muted">
      {{ error.statusCode === 404 ? '다른 이름으로 불리고 있을지도 몰라요.' : '조금 뒤에 다시 시도해 주세요.' }}
    </p>
    <UButton to="/emotion" variant="soft">
      감정 목록 보기
    </UButton>
  </div>
</template>
