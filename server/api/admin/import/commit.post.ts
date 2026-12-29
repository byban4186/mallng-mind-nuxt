/** 드라이런을 통과한 업로드를 실제로 반영한다. upsert 키는 emotion.code. */
export default defineEventHandler(async (_event) => {
  // TODO: 인증 확인
  // TODO: 트랜잭션으로 upsert. 중간 실패 시 전체 롤백 — 400행이 반쯤 반영되면 최악이다
  return { created: 0, updated: 0 }
})
