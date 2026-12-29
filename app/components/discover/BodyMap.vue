<script setup lang="ts">
import type { BodyPartCode } from '#shared/constants/body-parts'

/**
 * 앞면/뒷면 신체 그림. SVG `<path>` 에 `data-part` 를 부여하고 클릭을 위임받는다.
 *
 * ⚠️ 터치 타겟이 작으면 모바일에서 못 쓴다. 눈(eye)·손(hand) 처럼 작은 부위는
 * 그림과 별개로 히트 영역 path 를 크게 잡아 assets/body/*.svg 에 넣는다.
 */
const side = defineModel<'front' | 'back'>('side', { default: 'front' })

const emit = defineEmits<{ select: [part: BodyPartCode] }>()

defineProps<{ selected: BodyPartCode[] }>()

function onClick(event: MouseEvent) {
  const target = (event.target as Element).closest('[data-part]')
  const part = target?.getAttribute('data-part')
  if (part) emit('select', part as BodyPartCode)
}
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <div class="flex gap-1 rounded-full bg-elevated p-1 text-sm">
      <button type="button" :class="side === 'front' && 'bg-default rounded-full'" class="px-4 py-1" @click="side = 'front'">
        앞
      </button>
      <button type="button" :class="side === 'back' && 'bg-default rounded-full'" class="px-4 py-1" @click="side = 'back'">
        뒤
      </button>
    </div>

    <!-- TODO: assets/body/front.svg · back.svg 를 인라인으로 불러온다 -->
    <div class="w-full max-w-xs" @click="onClick">
      <slot :side="side" :selected="selected" />
    </div>
  </div>
</template>
