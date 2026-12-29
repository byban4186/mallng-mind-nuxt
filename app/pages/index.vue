<script setup lang="ts">
/**
 * 메인. 세로 순서가 곧 설계다 (docs/정보구조-화면설계.md).
 * 세 진입점의 시각적 무게를 비슷하게 둔다 — 검색창만 크면 경로 ②③ 이 죽는다.
 */
useSeoMeta({
  title: '말랑한 마음 · 감정 탐색',
  description: '감정의 이름을 몰라도 괜찮아요. 지금의 상황이나 몸의 느낌에서 출발해 내 마음과 가까운 감정을 찾아보세요.',
})

// 하루 단위 고정. 무작위가 아니어야 SSR 캐시가 유효하다
const { data: today } = await useFetch('/api/emotions/today')
</script>

<template>
  <div class="flex flex-col gap-12 py-8">
    <section>
      <h1 class="text-2xl leading-snug">
        지금 내 마음에,<br>어떤 이름을 붙일 수 있을까요
      </h1>
    </section>

    <SearchBox />

    <section>
      <h2 class="mb-3 text-sm text-muted">
        이름을 모르겠다면
      </h2>
      <div class="grid gap-3 sm:grid-cols-2">
        <NuxtLink to="/discover/feeling" class="rounded-2xl border border-default p-6 hover:bg-elevated">
          <p class="font-medium">
            지금 상황을 적어보기
          </p>
          <p class="mt-1 text-sm text-muted">
            있었던 일을 적으면 가까운 감정을 함께 찾아봐요
          </p>
        </NuxtLink>
        <NuxtLink to="/discover/body" class="rounded-2xl border border-default p-6 hover:bg-elevated">
          <p class="font-medium">
            몸의 느낌에서 찾아보기
          </p>
          <p class="mt-1 text-sm text-muted">
            가슴이 답답하거나 목이 메는 것처럼, 몸이 먼저 말할 때
          </p>
        </NuxtLink>
      </div>
    </section>

    <section v-if="today">
      <h2 class="mb-3 text-sm text-muted">
        오늘의 감정
      </h2>
      <EmotionCandidateCard
        :candidate="{ slug: today.slug, name: today.name, definition: today.definition, reason: '' }"
      />
    </section>

    <section>
      <h2 class="mb-3 text-sm text-muted">
        감정 둘러보기
      </h2>
      <UButton to="/emotion" variant="soft" size="lg" block>
        전체 감정 보기
      </UButton>
    </section>
  </div>
</template>
