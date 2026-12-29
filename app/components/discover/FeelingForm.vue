<script setup lang="ts">
import { FEELING_INPUT_MAX, FEELING_INPUT_MIN } from '#shared/types/candidate'

/**
 * 경로 ② 상황 입력 폼.
 *
 * 입력값은 전송 후 클라이언트 메모리에만 유지한다.
 * URL·localStorage·서버 로그 어디에도 남기지 않는다 (민감정보).
 */
const emit = defineEmits<{ submit: [text: string] }>()

defineProps<{ pending: boolean }>()

const text = ref('')

/** 뭘 써야 할지 모르는 사용자가 대부분이다. 길이 기대치를 예시로 준다 */
const examples = [
  '열심히 준비했는데 아무도 알아주지 않은 것 같아요',
  '친구가 내 연락에는 답하지 않으면서 다른 사람과 노는 사진을 올렸어요',
  '별일 아닌데 자꾸 눈물이 나요',
]

const tooShort = computed(() => text.value.trim().length < FEELING_INPUT_MIN)
</script>

<template>
  <form class="flex flex-col gap-4" @submit.prevent="emit('submit', text)">
    <UTextarea
      v-model="text"
      :rows="6"
      :maxlength="FEELING_INPUT_MAX"
      placeholder="지금 어떤 일이 있었는지, 어떤 느낌인지 편하게 적어주세요. 두세 문장이면 충분해요."
      autocomplete="off"
    />

    <div class="flex flex-wrap gap-2">
      <UButton
        v-for="example in examples"
        :key="example"
        size="xs"
        variant="soft"
        @click="text = example"
      >
        {{ example.slice(0, 16) }}…
      </UButton>
    </div>

    <p v-if="text && tooShort" class="text-xs text-muted">
      조금만 더 적어주시면 더 가까운 감정을 찾을 수 있어요.
    </p>

    <UButton type="submit" size="lg" block :disabled="tooShort" :loading="pending">
      가까운 감정 찾아보기
    </UButton>

    <!-- 응답까지 수 초 걸린다. 스켈레톤이 아니라 진행 문구를 보여준다 -->
    <p v-if="pending" class="text-center text-sm text-muted">
      적어주신 이야기를 천천히 읽고 있어요…
    </p>
  </form>
</template>
