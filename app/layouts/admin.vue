<script setup lang="ts">
// CMS 는 검색엔진에 절대 노출되면 안 된다
useHead({ meta: [{ name: 'robots', content: 'noindex, nofollow' }] })
</script>

<template>
  <div class="flex min-h-screen">
    <aside class="w-56 shrink-0 border-r border-default p-4">
      <p class="mb-4 text-sm font-medium">
        감정 관리
      </p>
      <nav class="flex flex-col gap-1 text-sm">
        <NuxtLink to="/admin">
          감정 목록
        </NuxtLink>
        <NuxtLink to="/admin/import">
          CSV 업로드
        </NuxtLink>
      </nav>
    </aside>
    <main class="flex-1 p-6">
      <slot />
    </main>
  </div>
</template>
