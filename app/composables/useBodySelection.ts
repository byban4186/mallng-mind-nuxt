import type { BodyPartCode } from '#shared/constants/body-parts'
import type { SensationCode } from '#shared/constants/sensations'
import type { BodySelection } from '#shared/types/body'
import { selectionKey } from '#shared/types/body'

/**
 * 경로 ③ 선택 상태. 다중 부위 × 다중 감각 (요청서 85줄).
 *
 * 부위만 고른 상태(sensation: null)도 유효한 선택이다 —
 * 서버가 해당 부위의 모든 감각을 OR 로 조회한다.
 */
export function useBodySelection() {
  const selections = ref<BodySelection[]>([])
  const activePart = ref<BodyPartCode | null>(null)

  const has = (selection: BodySelection) =>
    selections.value.some(s => selectionKey(s) === selectionKey(selection))

  function selectPart(part: BodyPartCode) {
    activePart.value = part
    // 부위만 선택한 상태를 일단 담아둔다. 감각을 고르면 교체된다
    const bare: BodySelection = { part, sensation: null }
    if (!selections.value.some(s => s.part === part)) selections.value.push(bare)
  }

  function toggleSensation(part: BodyPartCode, sensation: SensationCode) {
    const target: BodySelection = { part, sensation }

    if (has(target)) {
      selections.value = selections.value.filter(s => selectionKey(s) !== selectionKey(target))
      return
    }
    // 같은 부위의 'sensation: null' 자리표시자는 치운다
    selections.value = selections.value
      .filter(s => !(s.part === part && s.sensation === null))
      .concat(target)
  }

  function remove(selection: BodySelection) {
    selections.value = selections.value.filter(s => selectionKey(s) !== selectionKey(selection))
    if (activePart.value === selection.part) activePart.value = null
  }

  function reset() {
    selections.value = []
    activePart.value = null
  }

  const selectedParts = computed(() => [...new Set(selections.value.map(s => s.part))])
  const canSubmit = computed(() => selections.value.length > 0)

  return { selections, activePart, selectedParts, canSubmit, selectPart, toggleSensation, remove, reset }
}
