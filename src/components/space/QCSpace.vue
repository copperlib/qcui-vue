<script setup lang="ts">
import { computed } from 'vue'

defineOptions({ name: 'QCSpace' })

const props = withDefaults(
  defineProps<{
    direction?: 'horizontal' | 'vertical'
    size?: 'xs' | 'sm' | 'md' | 'lg' | number
    wrap?: boolean
    align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline'
    justify?: 'start' | 'center' | 'end' | 'between' | 'around'
    fill?: boolean
  }>(),
  {
    direction: 'horizontal',
    size: 'md',
    wrap: false,
    align: 'center',
    justify: 'start',
    fill: false,
  },
)

const SIZE_MAP: Record<string, string> = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '20px',
}

const JUSTIFY_MAP: Record<string, string> = {
  start: 'flex-start',
  center: 'center',
  end: 'flex-end',
  between: 'space-between',
  around: 'space-around',
}

const ALIGN_MAP: Record<string, string> = {
  start: 'flex-start',
  center: 'center',
  end: 'flex-end',
  stretch: 'stretch',
  baseline: 'baseline',
}

const spaceStyle = computed(() => {
  const gap = typeof props.size === 'number' ? `${props.size}px` : (SIZE_MAP[props.size] ?? '12px')
  return {
    gap,
    flexDirection: props.direction === 'vertical' ? ('column' as const) : ('row' as const),
    flexWrap: props.wrap ? ('wrap' as const) : ('nowrap' as const),
    alignItems: ALIGN_MAP[props.align] ?? 'center',
    justifyContent: JUSTIFY_MAP[props.justify] ?? 'flex-start',
  }
})
</script>

<template>
  <div class="qc-space" :class="{ 'is-fill': fill }" :style="spaceStyle">
    <slot />
  </div>
</template>

<style>
.qc-space {
  display: inline-flex;
}

.qc-space.is-fill {
  display: flex;
  width: 100%;
}
</style>
