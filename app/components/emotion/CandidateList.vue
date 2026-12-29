<script setup lang="ts">
import type { Candidate } from '#shared/types/candidate'

/**
 * 감정 후보 리스트 — 경로 ②(상황 입력) · ③(신체감각) · 검색 0건 폴백이 공유한다.
 * 화면이 아니라 컴포넌트다. 경로마다 다르게 만들지 않는다.
 *
 * 경로별로 달라지는 것은 두 가지뿐이다.
 *  - 각 후보의 `reason` (서버가 만들어 내려준다)
 *  - 상단 안내문 (`notice` 슬롯) — 경로 ③의 의료 주의 문구는 리스트 '위'에 온다
 */
defineProps<{
  candidates: Candidate[]
}>()
</script>

<template>
  <section>
    <!-- 경로 ③ 주의 문구는 여기. 아래에 두면 읽히지 않는다 -->
    <slot name="notice" />

    <!-- 단정 표현 금지. 문구를 경로별로 바꾸지 않는다 -->
    <h2 class="mb-4 text-lg font-medium">
      이런 감정들이 가까울 수 있어요
    </h2>

    <ul class="flex flex-col gap-3">
      <li v-for="candidate in candidates" :key="candidate.slug">
        <EmotionCandidateCard :candidate="candidate" />
      </li>
    </ul>

    <!-- 고르지 못한 사용자를 막다른 길에 두지 않는다 -->
    <div class="mt-8 rounded-lg bg-elevated p-4 text-sm">
      <p class="text-muted">
        여기 없더라도 괜찮아요. 내 마음과 꼭 맞는 이름은 천천히 찾아도 돼요.
      </p>
      <div class="mt-3 flex gap-2">
        <UButton to="/emotion" variant="soft" size="sm">
          전체 감정 보기
        </UButton>
        <slot name="retry" />
      </div>
    </div>
  </section>
</template>
