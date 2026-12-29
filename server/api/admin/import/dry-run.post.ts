import type { RowError } from '~~/server/services/import/validate'

/**
 * CSV 드라이런. **아무것도 쓰지 않는다.**
 *
 * 400행을 한 번에 덮어쓰는 작업이라 바로 반영하면 되돌릴 방법이 없다.
 * 신규 N건 / 수정 N건 / 오류 N건을 먼저 보여주고, 확인 후 commit 으로 넘어간다.
 */
export default defineEventHandler(async (_event): Promise<{
  created: number
  updated: number
  errors: RowError[]
}> => {
  // TODO: 인증 확인. 클라이언트 미들웨어만으로는 보호되지 않는다
  // TODO: parse → validate → 결과 요약 반환 (오류는 행 번호 포함)
  return { created: 0, updated: 0, errors: [] }
})
