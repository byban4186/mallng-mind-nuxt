<script setup lang="ts">
/**
 * 경로 ② 상황 입력 → 후보.
 * 사용자 입력이 개입하므로 색인하지 않는다. 결과도 URL 에 담지 않는다.
 */
definePageMeta({ ssr: false })

useHead({ meta: [{ name: 'robots', content: 'noindex' }] })
useSeoMeta({ title: '지금 상황을 적어보기 · 말랑한 마음' })

const { candidates, crisis, pending, failed, fromFeeling } = useCandidates()

const submitted = ref(false)

async function onSubmit(text: string) {
  submitted.value = true
  await fromFeeling(text)
}
</script>

<template>
  <div class="py-8">
    <SafetyCrisisNotice v-if="crisis" />

    <template v-else-if="submitted && candidates.length">
      <EmotionCandidateList :candidates="candidates">
        <template #retry>
          <UButton variant="ghost" size="sm" @click="submitted = false">
            다시 적어보기
          </UButton>
        </template>
      </EmotionCandidateList>
    </template>

    <template v-else>
      <h1 class="mb-2 text-xl">
        지금 어떤 일이 있었나요
      </h1>
      <p class="mb-6 text-sm text-muted">
        적어주신 내용은 저장하지 않아요.
      </p>

      <DiscoverFeelingForm :pending="pending" @submit="onSubmit" />

      <p v-if="failed" class="mt-4 text-sm text-muted">
        지금은 감정을 찾아드리기 어려워요. 전체 목록에서 둘러보시겠어요?
      </p>
    </template>
  </div>
</template>
