import { onBeforeUnmount, onMounted, type Ref } from 'vue'

/** Invoke handler on Escape key press while `active` is true. */
export function useEscapeKey(active: Ref<boolean>, handler: (event: KeyboardEvent) => void): void {
  const listener = (event: KeyboardEvent) => {
    if (active.value && event.key === 'Escape') {
      handler(event)
    }
  }

  onMounted(() => {
    document.addEventListener('keydown', listener)
  })

  onBeforeUnmount(() => {
    document.removeEventListener('keydown', listener)
  })
}
