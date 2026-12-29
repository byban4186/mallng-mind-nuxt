<template>
  <!--
    안전 스크리닝에 걸렸을 때 후보 추천 대신 보여주는 화면.
    경고나 차단처럼 보이면 안 된다. 사용자는 거절당했다고 느끼지 않아야 한다.
  -->
  <section class="rounded-xl bg-elevated p-6">
    <p class="text-lg">
      지금 이야기를 들어줄 사람이 필요할 수 있어요
    </p>
    <p class="mt-2 text-sm text-muted">
      혼자 견디지 않아도 괜찮아요. 아래로 연락하면 지금 바로 이야기를 들어줄 사람이 있어요.
    </p>
    <div class="mt-4 flex flex-col gap-2">
      <UButton to="tel:109" size="lg" block>
        자살예방상담전화 109
      </UButton>
      <UButton to="tel:15770199" size="lg" variant="soft" block>
        정신건강위기상담전화 1577-0199
      </UButton>
    </div>
  </section>
</template>
