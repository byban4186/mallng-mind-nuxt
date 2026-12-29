/**
 * 신체 부위 고정 코드표 (docs/데이터-스키마.md 4-1)
 *
 * 이 코드표는 고정이다. 원고에서 자유 서술로 들어오면 emotion_body 매칭이 깨지므로
 * CSV 템플릿·CMS 폼은 반드시 여기서 파생된 드롭다운만 제공한다.
 * `side`는 앞면/뒷면 SVG 중 어디에 렌더링할지 결정한다.
 */

export const BODY_SIDES = ['front', 'back', 'both'] as const
export type BodySide = (typeof BODY_SIDES)[number]

export interface BodyPart {
  code: string
  label: string
  side: BodySide
}

export const BODY_PARTS = [
  { code: 'head', label: '머리', side: 'front' },
  { code: 'eye', label: '눈', side: 'front' },
  { code: 'face', label: '얼굴', side: 'front' },
  { code: 'throat', label: '목·목구멍', side: 'front' },
  { code: 'chest', label: '가슴', side: 'front' },
  { code: 'heart', label: '심장 부근', side: 'front' },
  { code: 'stomach', label: '명치·위', side: 'front' },
  { code: 'belly', label: '배', side: 'front' },
  { code: 'arm', label: '팔', side: 'both' },
  { code: 'hand', label: '손', side: 'both' },
  { code: 'leg', label: '다리', side: 'both' },
  { code: 'foot', label: '발', side: 'both' },
  { code: 'skin', label: '피부 전체', side: 'both' },
  { code: 'whole', label: '온몸', side: 'both' },
  { code: 'neck_back', label: '뒷목', side: 'back' },
  { code: 'shoulder', label: '어깨', side: 'back' },
  { code: 'back', label: '등', side: 'back' },
  { code: 'waist', label: '허리', side: 'back' },
] as const satisfies readonly BodyPart[]

export type BodyPartCode = (typeof BODY_PARTS)[number]['code']

export const BODY_PART_MAP = new Map<string, BodyPart>(
  BODY_PARTS.map(part => [part.code, part]),
)

export function isBodyPartCode(code: string): code is BodyPartCode {
  return BODY_PART_MAP.has(code)
}

/** 앞면/뒷면 SVG에 그릴 부위 목록. `both`는 양쪽 모두 포함된다. */
export function bodyPartsBySide(side: Exclude<BodySide, 'both'>): BodyPart[] {
  return BODY_PARTS.filter(part => part.side === side || part.side === 'both')
}
