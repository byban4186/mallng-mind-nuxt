import * as bodyRepo from '~~/server/repositories/body.repo'

/**
 * 부위별로 실제 등록된 감각 코드 목록.
 *
 * 감각 칩은 전체 14개를 다 보여주지 않는다 — 고르고 나서 결과가 0건이면
 * 사용자가 헛수고를 한 셈이 된다.
 */
export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'public, max-age=3600')

  return bodyRepo.availableSensationsByPart()
})
