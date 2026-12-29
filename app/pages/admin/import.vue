<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth', ssr: false })

/**
 * CSV 일괄 업로드 — 드라이런 → 확인 → 반영 3단계.
 *
 * 400행을 한 번에 덮어쓰는 작업이므로 바로 반영하지 않는다.
 * 드라이런이 신규 N건 / 수정 N건 / 오류 N건을 먼저 보여주고,
 * 코드표에 없는 부위·감각 코드는 행 번호와 함께 반려한다.
 */
</script>

<template>
  <div>
    <h1 class="mb-6 text-lg">
      CSV 업로드
    </h1>
    <!-- TODO: 파일 선택 → /api/admin/import/dry-run → 결과 표 → /api/admin/import/commit -->
  </div>
</template>
