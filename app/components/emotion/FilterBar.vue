<script setup lang="ts">
import { EMOTION_CATEGORIES, INTENSITY_MAX, INTENSITY_MIN } from '#shared/constants/categories'

/** `/emotion` 목록의 범주·강도 필터 + 가나다/초성 인덱스. */
const category = defineModel<string | null>('category', { default: null })
const intensity = defineModel<number | null>('intensity', { default: null })

const intensities = Array.from(
  { length: INTENSITY_MAX - INTENSITY_MIN + 1 },
  (_, i) => INTENSITY_MIN + i,
)
</script>

<template>
  <div class="flex flex-col gap-3">
    <!-- TODO: 범주 목록은 400개 원고 수령 후 확정 -->
    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="item in EMOTION_CATEGORIES"
        :key="item.code"
        size="xs"
        :variant="category === item.code ? 'solid' : 'soft'"
        @click="category = category === item.code ? null : item.code"
      >
        {{ item.label }}
      </UButton>
    </div>
    <div class="flex gap-2">
      <UButton
        v-for="level in intensities"
        :key="level"
        size="xs"
        :variant="intensity === level ? 'solid' : 'ghost'"
        @click="intensity = intensity === level ? null : level"
      >
        {{ level }}
      </UButton>
    </div>
  </div>
</template>
