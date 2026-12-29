import type { BodySelection } from '#shared/types/body'
import { isBodyPartCode } from '#shared/constants/body-parts'
import { isSensationCode } from '#shared/constants/sensations'
import { recommendFromBody } from '~~/server/services/recommend/body'

/** 경로 ③ 후보 요청. 코드표에 없는 값은 받지 않는다. */
export default defineEventHandler(async (event) => {
  const body = await readBody<{ selections?: unknown }>(event)

  if (!Array.isArray(body?.selections)) {
    throw createError({ statusCode: 400, statusMessage: 'selections is required' })
  }

  const selections: BodySelection[] = body.selections.filter(
    (s): s is BodySelection =>
      !!s
      && typeof s === 'object'
      && isBodyPartCode((s as BodySelection).part)
      && ((s as BodySelection).sensation === null || isSensationCode((s as BodySelection).sensation!)),
  )

  return recommendFromBody(selections)
})
