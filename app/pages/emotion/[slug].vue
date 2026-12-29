<script setup lang="ts">
/**
 * 감정 상세 — 정본 URL. QR·NFC·SNS 공유·검색엔진이 모두 여기로 들어온다.
 *
 * 9블록의 읽기 순서가 곧 설계다 (docs/정보구조-화면설계.md).
 * 블록 3(몸에서는 이렇게)과 8(비슷한 감정)이 회유 동선이다.
 * 여기가 약하면 사용자가 한 감정만 보고 나간다.
 */
import type { EmotionDetail } from '#shared/types/emotion'

const route = useRoute()

// 경로가 템플릿 문자열이라 Nitro 가 라우트를 추론하지 못한다. 타입을 명시한다
const { data: emotion } = await useFetch<EmotionDetail>(`/api/emotions/${route.params.slug}`)

if (!emotion.value) {
  throw createError({ statusCode: 404, statusMessage: 'Emotion not found', fatal: true })
}

useSeoMeta({
  title: () => `${emotion.value!.name} · 말랑한 마음`,
  description: () => emotion.value!.definition,
  ogTitle: () => emotion.value!.name,
  ogDescription: () => emotion.value!.definition,
})
</script>

<template>
  <article v-if="emotion" class="pb-20 lg:grid lg:grid-cols-[1fr_16rem] lg:gap-10">
    <div>
      <EmotionAnchorNav />

      <!-- 1. 히어로: 한 화면에 감정명과 정의만 -->
      <header class="py-10">
        <h1 class="text-3xl">
          {{ emotion.name }}
        </h1>
        <p class="mt-4 text-lg leading-relaxed text-muted">
          {{ emotion.definition }}
        </p>
      </header>

      <!-- 2. 대표상황 + 관련생각을 한 덩어리로 -->
      <EmotionDetailBlock id="situation" title="이런 상황일 수 있어요">
        <p>{{ emotion.situation }}</p>
        <p class="mt-4 border-l-2 border-accented pl-4 text-muted">
          {{ emotion.thought }}
        </p>
      </EmotionDetailBlock>

      <!-- 3. 신체감각 — /discover/body 로 역링크. 회유 동선 -->
      <EmotionDetailBlock id="body" title="몸에서는 이렇게">
        <p>{{ emotion.bodyFeeling }}</p>
        <UButton to="/discover/body" variant="soft" size="sm" class="mt-4">
          몸의 느낌으로 다른 감정 찾아보기
        </UButton>
      </EmotionDetailBlock>

      <EmotionDetailBlock id="need" title="이 감정이 알려주는 것">
        <p>{{ emotion.need }}</p>
      </EmotionDetailBlock>

      <!-- 5. 질문 — 인용구 스타일로 시각적 쉼표 -->
      <EmotionDetailBlock id="question" title="스스로에게 물어보기">
        <blockquote class="rounded-xl bg-elevated p-5 text-lg leading-relaxed">
          {{ emotion.question }}
        </blockquote>
      </EmotionDetailBlock>

      <EmotionDetailBlock id="expression" title="이렇게 말해볼 수 있어요">
        <div class="flex items-start justify-between gap-3">
          <p>{{ emotion.expression }}</p>
          <CommonCopyButton :text="emotion.expression" />
        </div>
      </EmotionDetailBlock>

      <EmotionDetailBlock id="coping" title="지금 해볼 수 있는 것">
        <p>{{ emotion.coping }}</p>
      </EmotionDetailBlock>

      <!-- 8. 횡이동 지점 -->
      <EmotionDetailBlock id="related" title="비슷한 감정과의 차이">
        <EmotionRelatedCards :related="emotion.related" />
      </EmotionDetailBlock>

      <EmotionDetailBlock id="products" title="더 깊이 들여다보고 싶다면">
        <!-- TODO: 마음돌봄 제품 카드. 기존 홈페이지 상세로 연결 -->
      </EmotionDetailBlock>
    </div>

    <!-- 1025px~ 에서만 우측 스티키 목차 -->
    <aside class="hidden lg:block">
      <div class="sticky top-8" />
    </aside>

    <CommonShareBar :title="emotion.name" />
  </article>
</template>
