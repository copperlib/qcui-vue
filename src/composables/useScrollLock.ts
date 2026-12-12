import { onBeforeUnmount, watch, type Ref } from 'vue'

let lockCount = 0
let previousOverflow = ''

function lockBody(): void {
  if (typeof document === 'undefined') return
  if (lockCount === 0) {
    previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  }
  lockCount += 1
}

function unlockBody(): void {
  if (typeof document === 'undefined' || lockCount === 0) return
  lockCount -= 1
  if (lockCount === 0) {
    document.body.style.overflow = previousOverflow
  }
}

/** Reference-counted body scroll lock tied to a boolean ref. */
export function useScrollLock(locked: Ref<boolean>): void {
  let currentlyLocked = false

  watch(
    locked,
    (isLocked) => {
      if (isLocked && !currentlyLocked) {
        lockBody()
        currentlyLocked = true
      } else if (!isLocked && currentlyLocked) {
        unlockBody()
        currentlyLocked = false
      }
    },
    { immediate: true },
  )

  onBeforeUnmount(() => {
    if (currentlyLocked) {
      unlockBody()
      currentlyLocked = false
    }
  })
}
