import { describe, expect, it } from 'vitest'
import { screenInput } from '../../server/services/safety/screen'

/**
 * 안전 스크리닝은 이 서비스에서 틀리면 가장 위험한 부분이다.
 * 사전을 고칠 때마다 이 테스트가 회귀를 잡아야 한다.
 */
describe('screenInput', () => {
  it('위기 표현을 감지한다', () => {
    expect(screenInput('요즘 너무 힘들어서 죽고 싶다는 생각이 들어요').crisis).toBe(true)
  })

  it('관용 표현을 위기로 오인하지 않는다', () => {
    // 과탐지는 사용자를 차단당했다고 느끼게 한다
    expect(screenInput('일이 너무 많아서 피곤해 죽겠다').crisis).toBe(false)
  })

  it('평범한 상황 서술은 통과시킨다', () => {
    expect(screenInput('열심히 준비했는데 아무도 알아주지 않은 것 같아요').crisis).toBe(false)
  })
})
