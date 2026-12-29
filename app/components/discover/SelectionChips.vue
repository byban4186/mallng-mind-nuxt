<script setup lang="ts">
import type { BodySelection } from '#shared/types/body'
import { BODY_PART_MAP } from '#shared/constants/body-parts'
import { SENSATION_MAP } from '#shared/constants/sensations'
import { selectionKey } from '#shared/types/body'

/** 선택한 (부위 × 감각) 조합을 상단에 누적 표시한다. 다중 선택이므로 지울 수 있어야 한다. */
defineProps<{ selections: BodySelection[] }>()
defineEmits<{ remove: [selection: BodySelection] }>()

function label(selection: BodySelection) {
  const part = BODY_PART_MAP.get(selection.part)?.label ?? selection.part
  if (!selection.sensation) return part
  return `${part} · ${SENSATION_MAP.get(selection.sensation)?.label ?? selection.sensation}`
}
</script>

<template>
  <div v-if="selections.length" class="flex flex-wrap gap-2">
    <UButton
      v-for="selection in selections"
      :key="selectionKey(selection)"
      size="xs"
      variant="soft"
      trailing-icon="i-lucide-x"
      @click="$emit('remove', selection)"
    >
      {{ label(selection) }}
    </UButton>
  </div>
</template>
