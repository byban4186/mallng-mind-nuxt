/**
 * DB 클라이언트.
 *
 * TODO: Drizzle + node-postgres 로 확정 예정.
 *   npm i drizzle-orm pg && npm i -D drizzle-kit @types/pg
 *
 * Postgres 를 쓰는 이유는 pg_trgm 이다 (docs/데이터-스키마.md 2) —
 * name·alias·chosung 에 GIN 인덱스를 걸어 부분일치·유사어 검색을 한 쿼리로 끝낸다.
 */
export function useDb() {
  throw new Error('DB 클라이언트가 아직 설정되지 않았습니다.')
}
