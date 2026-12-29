import type { BodySelection } from '#shared/types/body'
import type { Candidate, RecommendResponse } from '#shared/types/candidate'
import { isCrisisResponse } from '#shared/types/candidate'

/**
 * 경로 ②③ 공통 후보 요청. 두 경로가 같은 응답 계약을 쓰므로 한 곳에서 다룬다.
 *
 * 입력은 반드시 POST 본문으로 보낸다 — 쿼리스트링에 담기면 브라우저 히스토리·
 * 서버 로그·리퍼러로 자유 서술이 새어나간다.
 */
export function useCandidates() {
  const candidates = ref<Candidate[]>([])
  const crisis = ref(false)
  const pending = ref(false)
  const failed = ref(false)

  async function request(url: string, body: Record<string, unknown>) {
    pending.value = true
    failed.value = false
    crisis.value = false

    try {
      const res = await $fetch<RecommendResponse>(url, { method: 'POST', body })

      if (isCrisisResponse(res)) {
        crisis.value = true
        candidates.value = []
        return
      }
      candidates.value = res.candidates
    }
    catch {
      // source: 'keyword' 폴백도 서버에서 실패한 경우다. 화면이 비지 않게 안내한다
      failed.value = true
      candidates.value = []
    }
    finally {
      pending.value = false
    }
  }

  const fromFeeling = (text: string) => request('/api/recommend/feeling', { text })
  const fromBody = (selections: BodySelection[]) => request('/api/recommend/body', { selections })

  return { candidates, crisis, pending, failed, fromFeeling, fromBody }
}
