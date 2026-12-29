<script setup lang="ts">
/** 상세 하단 고정. SNS 공유 + "가까운 다른 감정" 진입. */
const props = defineProps<{
  title: string
}>()

const toast = useToast()

async function share() {
  const url = window.location.href
  if (navigator.share) {
    await navigator.share({ title: props.title, url }).catch(() => {})
    return
  }
  await navigator.clipboard.writeText(url)
  toast.add({ title: '링크를 복사했어요' })
}
</script>

<template>
  <div class="fixed inset-x-0 bottom-0 border-t border-default bg-default/95 px-4 py-3 backdrop-blur">
    <div class="mx-auto flex max-w-2xl gap-2 lg:max-w-5xl">
      <UButton variant="soft" icon="i-lucide-share-2" @click="share">
        공유하기
      </UButton>
      <UButton to="#related" variant="ghost">
        가까운 다른 감정
      </UButton>
    </div>
  </div>
</template>
