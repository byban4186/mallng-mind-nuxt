<script setup lang="ts">
/** 블록 6 — 감정 표현 문장을 그대로 복사해 쓸 수 있게 한다. */
const props = defineProps<{ text: string }>()

const toast = useToast()

async function copy() {
  await navigator.clipboard.writeText(props.text)
  toast.add({ title: '문장을 복사했어요' })
}
</script>

<template>
  <UButton size="xs" variant="ghost" icon="i-lucide-copy" @click="copy">
    복사
  </UButton>
</template>
