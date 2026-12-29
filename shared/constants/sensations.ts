/**
 * 감각 유형 고정 코드표 (docs/데이터-스키마.md 4-2)
 *
 * 부위 코드표와 같은 이유로 고정이다. 코드표에 없는 값은 CSV 업로드 단계에서
 * 행 번호와 함께 반려한다.
 */

export interface Sensation {
  code: string
  label: string
}

export const SENSATIONS = [
  { code: 'tight', label: '답답함' },
  { code: 'squeeze', label: '조임' },
  { code: 'heavy', label: '무거움' },
  { code: 'hot', label: '열감·화끈거림' },
  { code: 'cold', label: '차가움' },
  { code: 'tremble', label: '떨림' },
  { code: 'numb', label: '저림' },
  { code: 'nausea', label: '메스꺼움' },
  { code: 'pound', label: '두근거림' },
  { code: 'breathless', label: '숨막힘' },
  { code: 'empty', label: '텅 빈 느낌' },
  { code: 'stiff', label: '뻐근함·뭉침' },
  { code: 'weak', label: '힘빠짐' },
  { code: 'churn', label: '울렁임' },
] as const satisfies readonly Sensation[]

export type SensationCode = (typeof SENSATIONS)[number]['code']

export const SENSATION_MAP = new Map<string, Sensation>(
  SENSATIONS.map(sensation => [sensation.code, sensation]),
)

export function isSensationCode(code: string): code is SensationCode {
  return SENSATION_MAP.has(code)
}
