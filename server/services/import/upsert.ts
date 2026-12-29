/**
 * 검증을 통과한 행을 반영한다.
 *
 * ⚠️ 전체를 하나의 트랜잭션으로 묶는다. 400행 중 200행만 반영된 상태가 가장 나쁘다.
 * ⚠️ 이미 발행된 감정의 slug 는 자동으로 바꾸지 않는다. CSV 의 감정명이 바뀌어도
 *    slug 는 유지하고, 변경이 필요하면 CMS 에서 명시적으로 한다
 *    (그때 emotion_slug_history 에 기록한다).
 */
export async function commitRows(_rows: unknown[]): Promise<{ created: number, updated: number }> {
  // TODO
  return { created: 0, updated: 0 }
}
