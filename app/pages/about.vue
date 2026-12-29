<script setup lang="ts">
/** 이용 안내. 내용이 고정이므로 SSG 로 굽는다 (nuxt.config routeRules). */
useSeoMeta({
  title: '이용 안내 · 말랑한 마음',
  description: '말랑한 마음의 감정 탐색은 어떤 서비스인지, 무엇을 하지 않는지.',
})
</script>

<template>
  <div class="flex flex-col gap-8 py-10">
    <h1 class="text-xl">
      이용 안내
    </h1>

    <!-- TODO: 서비스 소개 원고 수령 후 작성 -->
    <section class="text-sm leading-relaxed text-muted">
      <p>
        감정을 진단하거나 치료하는 서비스가 아니에요. 지금의 마음에 이름을 붙여보는 데
        도움이 될 만한 후보를 함께 살펴보는 도구예요.
      </p>
    </section>

    <SafetyCrisisNotice />
  </div>
</template>
