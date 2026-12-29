<script setup lang="ts">
import type { BodyPartCode } from '#shared/constants/body-parts'
import type { SensationCode } from '#shared/constants/sensations'
import { BODY_PART_MAP } from '#shared/constants/body-parts'
import { SENSATIONS } from '#shared/constants/sensations'

/**
 * 부위를 고른 뒤 감각을 고르는 칩 목록.
 *
 * 전체 14개를 다 보여주지 않는다 — 해당 부위에서 실제로 등록된 감각만 노출한다.
 * (`available` 은 emotion_body 에 존재하는 조합을 서버에서 받아온 것)
 */
const props = defineProps<{
  part: BodyPartCode
  available: SensationCode[]
  selected: SensationCode[]
}>()

defineEmits<{ toggle: [sensation: SensationCode] }>()

const options = computed(() =>
  SENSATIONS.filter(sensation => props.available.includes(sensation.code)),
)

const partLabel = computed(() => BODY_PART_MAP.get(props.part)?.label ?? props.part)
</script>

<template>
  <div>
    <p class="mb-2 text-sm text-muted">
      {{ partLabel }}에서 어떤 느낌인가요?
    </p>
    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="option in options"
        :key="option.code"
        size="sm"
        :variant="selected.includes(option.code) ? 'solid' : 'soft'"
        @click="$emit('toggle', option.code)"
      >
        {{ option.label }}
      </UButton>
    </div>
  </div>
</template>
