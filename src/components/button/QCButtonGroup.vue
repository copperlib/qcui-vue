<script setup lang="ts">
import { computed, provide } from 'vue'
import type { QCSize } from '../../utils/types'
import { BUTTON_GROUP_KEY } from './context'

defineOptions({ name: 'QCButtonGroup' })

const props = withDefaults(
  defineProps<{
    size?: QCSize
    vertical?: boolean
    attached?: boolean
  }>(),
  {
    vertical: false,
    attached: true,
  },
)

provide(BUTTON_GROUP_KEY, {
  size: computed(() => props.size),
})
</script>

<template>
  <div
    role="group"
    class="qc-btn-group"
    :class="{
      'is-vertical': vertical,
      'is-attached': attached,
    }"
  >
    <slot />
  </div>
</template>

<style>
.qc-btn-group {
  display: inline-flex;
  align-items: stretch;
}

.qc-btn-group:not(.is-attached) {
  gap: var(--qc-space-2);
}

.qc-btn-group.is-vertical {
  flex-direction: column;
}

.qc-btn-group.is-attached:not(.is-vertical) > .qc-btn:not(:first-child) {
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  margin-left: -1px;
}

.qc-btn-group.is-attached:not(.is-vertical) > .qc-btn:not(:last-child) {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}

.qc-btn-group.is-attached.is-vertical > .qc-btn:not(:first-child) {
  border-top-left-radius: 0;
  border-top-right-radius: 0;
  margin-top: -1px;
}

.qc-btn-group.is-attached.is-vertical > .qc-btn:not(:last-child) {
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
}

.qc-btn-group.is-attached > .qc-btn:hover,
.qc-btn-group.is-attached > .qc-btn:focus-visible {
  position: relative;
  z-index: 1;
}
</style>
