/**
 * CSV 파싱 규칙 (docs/데이터-스키마.md 8)
 *
 * - upsert 키는 `code`
 * - 다중값 컬럼은 세미콜론(`;`) 구분
 * - 신체감각은 `부위코드:감각코드` 쌍을 `;` 로 나열 (예: chest:tight;throat:squeeze)
 * - 비슷한 감정은 `감정코드|차이설명` 형태를 `;` 로 나열
 */

export function splitMulti(cell: string): string[] {
  return cell.split(';').map(v => v.trim()).filter(Boolean)
}

export function parseBodyPairs(cell: string): { part: string, sensation: string }[] {
  return splitMulti(cell).map((pair) => {
    const [part = '', sensation = ''] = pair.split(':')
    return { part: part.trim(), sensation: sensation.trim() }
  })
}

export function parseRelated(cell: string): { code: string, difference: string }[] {
  return splitMulti(cell).map((entry) => {
    const [code = '', difference = ''] = entry.split('|')
    return { code: code.trim(), difference: difference.trim() }
  })
}
