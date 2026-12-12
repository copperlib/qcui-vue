<script setup lang="ts">
import { computed, provide, ref } from 'vue'
import type { QCSize } from '../../utils/types'
import { TABS_KEY, type QCTabPaneMeta, type QCTabValue } from './context'

defineOptions({ name: 'QCTabs' })

const props = withDefaults(
  defineProps<{
    modelValue?: QCTabValue
    variant?: 'line' | 'card' | 'pills'
    size?: QCSize
    stretch?: boolean
  }>(),
  {
    variant: 'line',
    size: 'md',
    stretch: false,
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', name: QCTabValue): void
  (e: 'change', name: QCTabValue): void
}>()

const panes = ref<QCTabPaneMeta[]>([])

const activeName = computed<QCTabValue | undefined>(() => {
  if (props.modelValue !== undefined) return props.modelValue
  return panes.value[0]?.name
})

function registerPane(pane: QCTabPaneMeta) {
  if (!panes.value.some((p) => p.name === pane.name)) {
    panes.value.push(pane)
  }
}

function updatePane(pane: QCTabPaneMeta) {
  const idx = panes.value.findIndex((p) => p.name === pane.name)
  if (idx >= 0) panes.value[idx] = pane
}

function unregisterPane(name: QCTabValue) {
  panes.value = panes.value.filter((p) => p.name !== name)
}

function selectTab(pane: QCTabPaneMeta) {
  if (pane.disabled || pane.name === activeName.value) return
  emit('update:modelValue', pane.name)
  emit('change', pane.name)
}

function handleKeydown(event: KeyboardEvent, currentIdx: number) {
  const enabled = panes.value
  if (enabled.length === 0) return
  let step = 0
  if (event.key === 'ArrowRight') step = 1
  else if (event.key === 'ArrowLeft') step = -1
  else return

  event.preventDefault()
  let nextIdx = currentIdx
  for (let i = 0; i < enabled.length; i += 1) {
    nextIdx = (nextIdx + step + enabled.length) % enabled.length
    if (!enabled[nextIdx].disabled) {
      selectTab(enabled[nextIdx])
      break
    }
  }
}

provide(TABS_KEY, {
  activeName,
  registerPane,
  unregisterPane,
  updatePane,
})
</script>

<template>
  <div class="qc-tabs" :class="[`qc-tabs--${variant}`, `qc-tabs--${size}`, { 'is-stretch': stretch }]">
    <div role="tablist" class="qc-tabs__nav">
      <button
        v-for="(pane, idx) in panes"
        :key="String(pane.name)"
        type="button"
        role="tab"
        :aria-selected="activeName === pane.name"
        :aria-disabled="pane.disabled || undefined"
        :disabled="pane.disabled"
        :tabindex="activeName === pane.name ? 0 : -1"
        class="qc-tabs__tab"
        :class="{ 'is-active': activeName === pane.name, 'is-disabled': pane.disabled }"
        @click="selectTab(pane)"
        @keydown="handleKeydown($event, idx)"
      >
        {{ pane.label }}
      </button>
    </div>

    <div class="qc-tabs__content">
      <slot />
    </div>
  </div>
</template>

<style>
.qc-tabs {
  font-family: var(--qc-font-sans);
  width: 100%;
}

.qc-tabs__nav {
  display: flex;
  align-items: center;
  gap: 4px;
  border-bottom: 1px solid var(--qc-border);
}

.qc-tabs--pills .qc-tabs__nav {
  border-bottom: none;
  background-color: var(--qc-bg-muted);
  padding: 4px;
  border-radius: var(--qc-radius-md);
  width: fit-content;
}

.qc-tabs.is-stretch .qc-tabs__nav {
  width: 100%;
}

.qc-tabs.is-stretch .qc-tabs__tab {
  flex: 1;
  justify-content: center;
}

.qc-tabs__tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 8px 14px;
  border: none;
  background: transparent;
  color: var(--qc-text-secondary);
  font-family: inherit;
  font-size: var(--qc-text-sm);
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: color var(--qc-transition-fast), background-color var(--qc-transition-fast);
}

.qc-tabs--sm .qc-tabs__tab {
  padding: 6px 10px;
  font-size: var(--qc-text-xs);
}

.qc-tabs--lg .qc-tabs__tab {
  padding: 10px 18px;
  font-size: var(--qc-text-md);
}

.qc-tabs__tab:hover:not(.is-disabled) {
  color: var(--qc-text);
}

.qc-tabs__tab.is-disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.qc-tabs--line .qc-tabs__tab.is-active {
  color: var(--qc-primary);
}

.qc-tabs--line .qc-tabs__tab.is-active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  background-color: var(--qc-primary);
}

.qc-tabs--card .qc-tabs__tab {
  border: 1px solid transparent;
  border-bottom: none;
  border-top-left-radius: var(--qc-radius-md);
  border-top-right-radius: var(--qc-radius-md);
  margin-bottom: -1px;
}

.qc-tabs--card .qc-tabs__tab.is-active {
  background-color: var(--qc-bg);
  border-color: var(--qc-border);
  color: var(--qc-primary);
}

.qc-tabs--pills .qc-tabs__tab {
  border-radius: var(--qc-radius-sm);
}

.qc-tabs--pills .qc-tabs__tab.is-active {
  background-color: var(--qc-bg-elevated);
  color: var(--qc-text);
  box-shadow: var(--qc-shadow-sm);
}

.qc-tabs__content {
  padding-top: var(--qc-space-3);
}
</style>
