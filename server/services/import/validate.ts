import { isBodyPartCode } from '#shared/constants/body-parts'
import { isSensationCode } from '#shared/constants/sensations'
import { parseBodyPairs } from './parse'

/**
 * 업로드 검증. 코드표에 없는 부위·감각 코드는 **오류로 반려**하고 행 번호를 표시한다.
 * 조용히 건너뛰면 원고 담당자가 왜 태그가 안 붙었는지 알 수 없다.
 */

export interface RowError {
  row: number
  message: string
}

export function validateBodyColumn(cell: string, row: number): RowError[] {
  const errors: RowError[] = []

  for (const { part, sensation } of parseBodyPairs(cell)) {
    if (!isBodyPartCode(part)) {
      errors.push({ row, message: `알 수 없는 신체 부위 코드: ${part}` })
    }
    if (!isSensationCode(sensation)) {
      errors.push({ row, message: `알 수 없는 감각 코드: ${sensation}` })
    }
  }
  return errors
}
