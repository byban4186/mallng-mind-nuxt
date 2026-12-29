/**
 * 후보 응답 계약 (docs/추천엔진-설계.md · 응답 계약)
 *
 * 경로 ②(상황 입력)와 ③(신체감각)이 같은 형태를 반환한다.
 * EmotionCandidateList 컴포넌트가 두 경로에서 공유되기 때문이다.
 */

export interface Candidate {
  slug: string
  name: string
  /** 한 줄 정의 */
  definition: string
  /** 왜 이 감정이 나왔는지. 최대 60자 */
  reason: string
}

/** 'llm' | 'keyword'(폴백) | 'body'. UI에 그리지 않는다 — 폴백 발생률 측정용. */
export type CandidateSource = 'llm' | 'keyword' | 'body'

export interface CandidateResponse {
  candidates: Candidate[]
  source: CandidateSource
}

/**
 * 안전 스크리닝에 걸린 경우. 후보를 반환하지 않고 전용 안내 화면으로 전환한다.
 * 경고나 차단처럼 보이지 않아야 한다.
 */
export interface CrisisResponse {
  crisis: true
}

export type RecommendResponse = CandidateResponse | CrisisResponse

export function isCrisisResponse(res: RecommendResponse): res is CrisisResponse {
  return 'crisis' in res
}

/** 경로 ② 요청. 입력 원문은 POST 본문으로만 전달한다 — 쿼리스트링에 남기지 않는다. */
export interface FeelingRecommendRequest {
  text: string
}

export const FEELING_INPUT_MIN = 10
export const FEELING_INPUT_MAX = 500
