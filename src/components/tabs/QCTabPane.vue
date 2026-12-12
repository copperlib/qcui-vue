<script setup lang="ts">
import { computed, inject, onBeforeUnmount, ref, watch } from 'vue'
import { TABS_KEY, type QCTabValue } from './context'

defineOptions({ name: 'QCTabPane' })

const props = withDefaults(
  defineProps<{
    name: QCTabValue
    label: string
    disabled?: boolean
    lazy?: boolean
  }>(),
  {
    disabled: false,
    lazy: false,
  },
)

const tabs = inject(TABS_KEY, null)
const hasActivated = ref(false)

const isActive = computed(() => tabs?.activeName.value === props.name)

watch(
  isActive,
  (active) => {
    if (active) hasActivated.value = true
  },
  { immediate: true },
)

const shouldRender = computed(() => !props.lazy || hasActivated.value || isActive.value)

tabs?.registerPane({
  name: props.name,
  label: props.label,
  disabled: props.disabled,
})

watch(
  () => [props.label, props.disabled],
  () => {
    tabs?.updatePane({
      name: props.name,
      label: props.label,
      disabled: props.disabled,
    })
  },
)

onBeforeUnmount(() => {
  tabs?.unregisterPane(props.name)
})
</script>

<template>
  <div v-if="shouldRender" v-show="isActive" role="tabpanel" class="qc-tab-pane">
    <slot />
  </div>
</template>
