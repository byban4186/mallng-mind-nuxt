import { describe, expect, it } from 'vitest'
import { isChosungOnly, toChosung } from '../../shared/utils/chosung'

describe('toChosung', () => {
  it('완성형 음절을 초성으로 바꾼다', () => {
    expect(toChosung('서운함')).toBe('ㅅㅇㅎ')
    expect(toChosung('외로움')).toBe('ㅇㄹㅇ')
  })

  it('쌍자음 초성을 유지한다', () => {
    expect(toChosung('깜짝')).toBe('ㄲㅉ')
  })

  it('한글이 아닌 문자는 그대로 둔다', () => {
    expect(toChosung('서운함 2')).toBe('ㅅㅇㅎ 2')
  })
})

describe('isChosungOnly', () => {
  it('초성 질의와 완성형 질의를 구분한다', () => {
    expect(isChosungOnly('ㅅㅇㅎ')).toBe(true)
    expect(isChosungOnly('서운')).toBe(false)
    expect(isChosungOnly('')).toBe(false)
  })
})
