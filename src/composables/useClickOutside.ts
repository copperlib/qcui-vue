import { onBeforeUnmount, onMounted, type Ref } from 'vue'

type TargetRef = Ref<HTMLElement | null | undefined>

/** Invoke handler when a mousedown event occurs outside all provided element refs. */
export function useClickOutside(
  targets: TargetRef | TargetRef[],
  handler: (event: MouseEvent) => void,
): void {
  const list = Array.isArray(targets) ? targets : [targets]

  const listener = (event: MouseEvent) => {
    const targetNode = event.target as Node | null
    if (!targetNode) return
    const clickedInside = list.some((refItem) => {
      const el = refItem.value
      return el ? el.contains(targetNode) : false
    })
    if (!clickedInside) {
      handler(event)
    }
  }

  onMounted(() => {
    document.addEventListener('mousedown', listener)
  })

  onBeforeUnmount(() => {
    document.removeEventListener('mousedown', listener)
  })
}
