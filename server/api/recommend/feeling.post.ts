import { recommendFromFeeling } from '~~/server/services/recommend/feeling'

/**
 * 경로 ② 후보 요청.
 *
 * 핸들러는 입력 파싱과 서비스 호출만 한다. 추천 로직은 서비스에 있다 —
 * scripts/eval 이 HTTP 를 거치지 않고 같은 로직을 돌려야 하기 때문이다.
 *
 * ⚠️ 입력 원문은 서버 로그·DB·에러 리포팅 어디에도 남기지 않는다.
 *    POST 본문으로만 받는다 (쿼리스트링이면 액세스 로그에 남는다).
 */
export default defineEventHandler(async (event) => {
  const body = await readBody<{ text?: unknown }>(event)

  if (typeof body?.text !== 'string') {
    throw createError({ statusCode: 400, statusMessage: 'text is required' })
  }

  return recommendFromFeeling(body.text)
})
