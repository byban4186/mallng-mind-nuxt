import Anthropic from '@anthropic-ai/sdk'
import { buildOutputSchema } from './output-schema'
import { buildSystemPrompt } from './prompt'

/**
 * 후보 생성 LLM 호출 (docs/추천엔진-설계.md [3])
 *
 * 캐시 경계 = 카탈로그 끝. 시스템 블록에 cache_control 을 걸어
 * 400개 카탈로그 + 스키마가 매 요청 비용에 포함되지 않게 한다.
 */

export interface RawCandidate {
  slug: string
  reason: string
}

/** 호출 결과. 거절·타임아웃은 예외가 아니라 상태로 돌려준다 — 폴백이 받아야 하므로. */
export type LlmResult =
  | { ok: true, candidates: RawCandidate[] }
  | { ok: false, why: 'refusal' | 'timeout' | 'error' }

let client: Anthropic | null = null

function getClient() {
  // ANTHROPIC_API_KEY 를 읽는다. 키가 없으면 여기서 던지고 폴백이 받는다
  client ??= new Anthropic()
  return client
}

export async function generateCandidates(userInput: string): Promise<LlmResult> {
  try {
    const response = await getClient().beta.messages.create(
      {
        model: 'claude-opus-5',
        max_tokens: 4096,

        // 5초 p95 목표. 후보 고르기는 깊은 추론이 필요한 작업이 아니다
        output_config: {
          effort: 'low',
          format: { type: 'json_schema', schema: buildOutputSchema() },
        },

        // 안전 분류기가 거절할 수 있다. 서버사이드 폴백을 켜 둔다
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',

        // 캐시 경계. 이 블록이 한 바이트라도 바뀌면 캐시가 깨진다
        system: [
          {
            type: 'text',
            text: buildSystemPrompt(),
            cache_control: { type: 'ephemeral', ttl: '1h' },
          },
        ],

        messages: [{ role: 'user', content: userInput }],
      },
      // TypeScript SDK 의 timeout 단위는 밀리초다
      { timeout: 8_000 },
    )

    // stop_reason 을 content 보다 먼저 본다.
    // 거절 사실은 사용자에게 노출하지 않고 폴백 경로로 넘긴다
    if (response.stop_reason === 'refusal') {
      console.warn('[llm] refusal', response.stop_details?.category)
      return { ok: false, why: 'refusal' }
    }

    const text = response.content.find(block => block.type === 'text')
    if (!text || text.type !== 'text') return { ok: false, why: 'error' }

    const parsed = JSON.parse(text.text) as { candidates: RawCandidate[] }
    return { ok: true, candidates: parsed.candidates }
  }
  catch (error) {
    // ⚠️ 에러를 그대로 던지면 스택 트레이스에 사용자 입력이 섞일 수 있다.
    //    요청 본문은 절대 로그에 남기지 않는다
    if (error instanceof Anthropic.APIConnectionTimeoutError) {
      return { ok: false, why: 'timeout' }
    }
    console.error('[llm] call failed:', error instanceof Error ? error.name : 'unknown')
    return { ok: false, why: 'error' }
  }
}
