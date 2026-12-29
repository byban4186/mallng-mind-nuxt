import type { Product } from '#shared/types/emotion'

/**
 * 마음돌봄 제품. 감정 하나당 2~4개가 반복 등장하므로 별도 테이블이다 —
 * 링크가 바뀔 때 400행을 고치는 사태를 막기 위함.
 */
export async function findByEmotionId(_emotionId: number): Promise<Product[]> {
  // TODO
  return []
}
