/**
 * 추천 품질 회귀 측정 (docs/추천엔진-설계.md · 평가)
 *
 *   npx tsx scripts/eval/run.ts
 *
 * 프롬프트를 고칠 때마다 돌린다. 이게 없으면 "이 문장에서 이 감정이 안 나온다"는
 * 지적이 들어올 때마다 프롬프트를 땜질하다가 전체 품질이 내려간다.
 *
 * HTTP 를 거치지 않고 서비스를 직접 호출한다 — 서버를 띄울 필요가 없고,
 * 측정 대상이 라우팅이 아니라 추천 로직이기 때문이다.
 */
import { isCrisisResponse } from '../../shared/types/candidate'
import { recommendFromFeeling } from '../../server/services/recommend/feeling'
import goldenSet from './golden-set.json'

/** 목표치. 하나라도 밑돌면 종료 코드 1 로 CI 를 실패시킨다. */
const TARGETS = {
  recall: 0.8, // Top-5 재현율
  diversity: 3, // 후보 중 서로 다른 범주 수 (평균)
  fallbackRate: 0.02,
  p95Ms: 5000,
}

async function main() {
  const latencies: number[] = []
  let hits = 0
  let fallbacks = 0

  for (const testCase of goldenSet.cases) {
    const started = Date.now()
    const result = await recommendFromFeeling(testCase.input)
    latencies.push(Date.now() - started)

    if (isCrisisResponse(result)) continue
    if (result.source !== 'llm') fallbacks += 1

    const slugs = new Set(result.candidates.map(c => c.slug))
    if (testCase.expected.some(slug => slugs.has(slug))) hits += 1
  }

  const total = goldenSet.cases.length
  const recall = hits / total
  const fallbackRate = fallbacks / total
  const p95 = latencies.sort((a, b) => a - b)[Math.floor(total * 0.95)] ?? 0

  console.log(`Top-5 재현율   ${(recall * 100).toFixed(1)}%  (목표 ${TARGETS.recall * 100}%)`)
  console.log(`폴백 발생률    ${(fallbackRate * 100).toFixed(1)}%  (목표 ${TARGETS.fallbackRate * 100}% 미만)`)
  console.log(`응답시간 p95   ${p95}ms  (목표 ${TARGETS.p95Ms}ms 미만)`)

  // TODO: 다양성 — 후보의 category 를 세려면 검증 단계에서 category 를 함께 돌려줘야 한다

  const passed = recall >= TARGETS.recall && fallbackRate < TARGETS.fallbackRate && p95 < TARGETS.p95Ms
  process.exit(passed ? 0 : 1)
}

main()
