<script setup lang="ts">
import { computed, provide } from 'vue'
import { COLLAPSE_KEY, type QCCollapseKey } from './context'

defineOptions({ name: 'QCCollapse' })

const props = withDefaults(
  defineProps<{
    modelValue?: QCCollapseKey | QCCollapseKey[]
    accordion?: boolean
    bordered?: boolean
  }>(),
  {
    modelValue: () => [],
    accordion: false,
    bordered: true,
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: QCCollapseKey | QCCollapseKey[]): void
  (e: 'change', value: QCCollapseKey | QCCollapseKey[]): void
}>()

const activeNames = computed<QCCollapseKey[]>(() => {
  if (Array.isArray(props.modelValue)) return props.modelValue
  if (props.modelValue === undefined || props.modelValue === '') return []
  return [props.modelValue]
})

function toggleItem(name: QCCollapseKey) {
  if (props.accordion) {
    const isOpen = activeNames.value.includes(name)
    const next: QCCollapseKey | QCCollapseKey[] = isOpen ? '' : name
    emit('update:modelValue', next)
    emit('change', next)
  } else {
    const next = [...activeNames.value]
    const idx = next.indexOf(name)
    if (idx >= 0) next.splice(idx, 1)
    else next.push(name)
    emit('update:modelValue', next)
    emit('change', next)
  }
}

provide(COLLAPSE_KEY, {
  activeNames,
  toggleItem,
})
</script>

<template>
  <div class="qc-collapse" :class="{ 'is-bordered': bordered }">
    <slot />
  </div>
</template>

<style>
.qc-collapse {
  width: 100%;
  font-family: var(--qc-font-sans);
  background-color: var(--qc-bg);
}

.qc-collapse.is-bordered {
  border: 1px solid var(--qc-border);
  border-radius: var(--qc-radius-lg);
  overflow: hidden;
}
</style>
