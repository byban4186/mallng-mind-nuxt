/**
 * 스키마 정의. docs/데이터-스키마.md 를 코드로 옮기는 자리다.
 *
 * 테이블 목록:
 *   emotion, emotion_slug_history, emotion_alias, emotion_keyword,
 *   body_part, sensation, emotion_body, emotion_related,
 *   product, emotion_product, recommend_log
 *
 * body_part / sensation 은 DB 테이블이면서 동시에 고정 코드표다.
 * 정본은 shared/constants/{body-parts,sensations}.ts 이고,
 * 마이그레이션에서 그 배열을 시드로 넣는다. 두 벌로 갈라지면 매칭이 깨진다.
 *
 * recommend_log 는 사용자 입력 원문을 담지 않는다 —
 * recommended_ids / selected_id / input_length 만 남긴다 (docs/데이터-스키마.md 7).
 */
export {}
