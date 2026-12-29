<script setup lang="ts">
/** 경로 ③ 신체감각 → 후보. 다중 부위 × 다중 감각. */
definePageMeta({ ssr: false })

useHead({ meta: [{ name: 'robots', content: 'noindex' }] })
useSeoMeta({ title: '몸의 느낌에서 찾아보기 · 말랑한 마음' })

const { selections, activePart, selectedParts, canSubmit, selectPart, toggleSensation, remove, reset }
  = useBodySelection()

const { candidates, pending, fromBody } = useCandidates()

const submitted = ref(false)

/** 부위별로 실제 등록된 감각만 칩으로 보여주기 위한 조합표 */
const { data: available } = await useFetch('/api/emotions/body-tags')

const activeSensations = computed(() =>
  activePart.value ? available.value?.[activePart.value] ?? [] : [],
)

const selectedSensations = computed(() =>
  selections.value
    .filter(s => s.part === activePart.value && s.sensation)
    .map(s => s.sensation!),
)

async function submit() {
  submitted.value = true
  await fromBody(selections.value)
}

function restart() {
  submitted.value = false
  reset()
}
</script>

<template>
  <div class="flex flex-col gap-6 py-8">
    <template v-if="submitted && candidates.length">
      <EmotionCandidateList :candidates="candidates">
        <!-- 주의 문구는 리스트 '위'. 아래면 안 읽힌다 -->
        <template #notice>
          <SafetyMedicalDisclaimer placement="top" class="mb-6" />
        </template>
        <template #retry>
          <UButton variant="ghost" size="sm" @click="restart">
            다시 선택하기
          </UButton>
        </template>
      </EmotionCandidateList>
      <SafetyMedicalDisclaimer placement="bottom" />
    </template>

    <template v-else>
      <h1 class="text-xl">
        어디에서 느껴지나요
      </h1>
      <SafetyMedicalDisclaimer placement="top" />

      <DiscoverSelectionChips :selections="selections" @remove="remove" />

      <DiscoverBodyMap :selected="selectedParts" @select="selectPart" />

      <DiscoverSensationChips
        v-if="activePart"
        :part="activePart"
        :available="activeSensations"
        :selected="selectedSensations"
        @toggle="s => toggleSensation(activePart!, s)"
      />

      <UButton size="lg" block :disabled="!canSubmit" :loading="pending" @click="submit">
        가까운 감정 찾아보기
      </UButton>

      <SafetyMedicalDisclaimer placement="bottom" />
    </template>
  </div>
</template>
