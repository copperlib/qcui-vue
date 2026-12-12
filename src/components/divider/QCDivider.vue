<script setup lang="ts">
import { useSlots } from 'vue'

defineOptions({ name: 'QCDivider' })

withDefaults(
  defineProps<{
    direction?: 'horizontal' | 'vertical'
    dashed?: boolean
    align?: 'left' | 'center' | 'right'
  }>(),
  {
    direction: 'horizontal',
    dashed: false,
    align: 'center',
  },
)

const slots = useSlots()
</script>

<template>
  <div
    role="separator"
    :aria-orientation="direction"
    class="qc-divider"
    :class="[
      `qc-divider--${direction}`,
      `qc-divider--${align}`,
      {
        'is-dashed': dashed,
        'has-text': direction === 'horizontal' && Boolean(slots.default),
      },
    ]"
  >
    <span v-if="direction === 'horizontal' && slots.default" class="qc-divider__text">
      <slot />
    </span>
  </div>
</template>

<style>
.qc-divider {
  font-family: var(--qc-font-sans);
  color: var(--qc-text-muted);
  font-size: var(--qc-text-xs);
}

.qc-divider--horizontal {
  display: flex;
  align-items: center;
  width: 100%;
  margin: var(--qc-space-4) 0;
  border-top: 1px solid var(--qc-border);
}

.qc-divider--horizontal.has-text {
  border-top: none;
}

.qc-divider--horizontal.has-text::before,
.qc-divider--horizontal.has-text::after {
  content: '';
  flex: 1;
  border-top: 1px solid var(--qc-border);
}

.qc-divider--horizontal.is-dashed {
  border-top-style: dashed;
}

.qc-divider--horizontal.has-text.is-dashed::before,
.qc-divider--horizontal.has-text.is-dashed::after {
  border-top-style: dashed;
}

.qc-divider--horizontal.qc-divider--left::before {
  flex: 0 0 24px;
}

.qc-divider--horizontal.qc-divider--right::after {
  flex: 0 0 24px;
}

.qc-divider__text {
  padding: 0 var(--qc-space-3);
  font-weight: 500;
  white-space: nowrap;
}

.qc-divider--vertical {
  display: inline-block;
  width: 1px;
  height: 1em;
  margin: 0 var(--qc-space-2);
  vertical-align: middle;
  border-left: 1px solid var(--qc-border);
}

.qc-divider--vertical.is-dashed {
  border-left-style: dashed;
}
</style>
