import type { EmotionDetail } from '#shared/types/emotion'
import * as emotionRepo from '~~/server/repositories/emotion.repo'

/**
 * 감정 상세. 정본 URL 의 데이터 소스.
 *
 * slug 가 emotion_slug_history 에 있으면 301 로 현재 slug 로 넘긴다 —
 * 인쇄물 QR 이 옛 URL 을 물고 나간 경우를 위해서다.
 */
export default defineEventHandler(async (event): Promise<EmotionDetail> => {
  const slug = getRouterParam(event, 'slug')!

  const emotion = await emotionRepo.findDetailBySlug(slug)
  if (emotion) return emotion

  const current = await emotionRepo.findRedirect(slug)
  if (current) {
    await sendRedirect(event, `/emotion/${current}`, 301)
  }

  throw createError({ statusCode: 404, statusMessage: 'Emotion not found' })
})
