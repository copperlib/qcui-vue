<script setup lang="ts">
import { computed, inject, onBeforeUnmount, ref } from 'vue'
import { FORM_ITEM_KEY } from '../form/context'

defineOptions({ name: 'QCSlider' })

const props = withDefaults(
  defineProps<{
    modelValue?: number
    min?: number
    max?: number
    step?: number
    disabled?: boolean
    showTooltip?: boolean
    showStops?: boolean
    marks?: Record<number, string>
  }>(),
  {
    modelValue: 0,
    min: 0,
    max: 100,
    step: 1,
    disabled: false,
    showTooltip: true,
    showStops: false,
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: number): void
  (e: 'change', value: number): void
}>()

const formItem = inject(FORM_ITEM_KEY, null)
const resolvedDisabled = computed(() => props.disabled || Boolean(formItem?.value.disabled))

const trackRef = ref<HTMLElement | null>(null)
const isDragging = ref(false)
const isHovering = ref(false)

const clampedValue = computed(() => Math.min(props.max, Math.max(props.min, props.modelValue)))
const percentage = computed(() => {
  const span = props.max - props.min
  if (span <= 0) return 0
  return ((clampedValue.value - props.min) / span) * 100
})

const stops = computed(() => {
  if (!props.showStops || props.step <= 0) return []
  const span = props.max - props.min
  const count = Math.floor(span / props.step)
  if (count <= 1 || count > 50) return []
  const list: number[] = []
  for (let i = 1; i < count; i += 1) {
    list.push((i * props.step * 100) / span)
  }
  return list
})

const markEntries = computed(() => {
  if (!props.marks) return []
  const span = props.max - props.min
  if (span <= 0) return []
  return Object.entries(props.marks).map(([k, label]) => {
    const num = Number(k)
    return {
      value: num,
      label,
      left: `${((num - props.min) / span) * 100}%`,
    }
  })
})

function quantize(raw: number): number {
  const clamped = Math.min(props.max, Math.max(props.min, raw))
  if (props.step <= 0) return clamped
  const stepped = Math.round((clamped - props.min) / props.step) * props.step + props.min
  const stepStr = String(props.step)
  const decimals = stepStr.includes('.') ? stepStr.split('.')[1].length : 0
  return Math.min(props.max, Math.max(props.min, Number(stepped.toFixed(decimals))))
}

function updateFromClientX(clientX: number, commit = false) {
  if (resolvedDisabled.value || !trackRef.value) return
  const rect = trackRef.value.getBoundingClientRect()
  const width = rect.width || 1
  const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / width))
  const nextVal = quantize(props.min + ratio * (props.max - props.min))
  if (nextVal !== props.modelValue) {
    emit('update:modelValue', nextVal)
    formItem?.value.onChange()
  }
  if (commit) {
    emit('change', nextVal)
  }
}

function onMouseMove(event: MouseEvent) {
  if (!isDragging.value) return
  updateFromClientX(event.clientX, false)
}

function onMouseUp(event: MouseEvent) {
  if (!isDragging.value) return
  isDragging.value = false
  updateFromClientX(event.clientX, true)
  window.removeEventListener('mousemove', onMouseMove)
  window.removeEventListener('mouseup', onMouseUp)
}

function onTrackMouseDown(event: MouseEvent) {
  if (resolvedDisabled.value) return
  isDragging.value = true
  updateFromClientX(event.clientX, false)
  window.addEventListener('mousemove', onMouseMove)
  window.addEventListener('mouseup', onMouseUp)
}

function handleKeydown(event: KeyboardEvent) {
  if (resolvedDisabled.value) return
  let next: number | null = null
  if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
    next = quantize(clampedValue.value + props.step)
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
    next = quantize(clampedValue.value - props.step)
  } else if (event.key === 'Home') {
    next = props.min
  } else if (event.key === 'End') {
    next = props.max
  }
  if (next !== null) {
    event.preventDefault()
    emit('update:modelValue', next)
    emit('change', next)
    formItem?.value.onChange()
  }
}

onBeforeUnmount(() => {
  window.removeEventListener('mousemove', onMouseMove)
  window.removeEventListener('mouseup', onMouseUp)
})
</script>

<template>
  <div
    class="qc-slider"
    :class="{ 'is-disabled': resolvedDisabled, 'has-marks': markEntries.length > 0 }"
  >
    <div ref="trackRef" class="qc-slider__runway" @mousedown="onTrackMouseDown">
      <div class="qc-slider__bar" :style="{ width: `${percentage}%` }" />
      <span
        v-for="(stop, idx) in stops"
        :key="idx"
        class="qc-slider__stop"
        :style="{ left: `${stop}%` }"
      />
      <div
        role="slider"
        :tabindex="resolvedDisabled ? -1 : 0"
        :aria-valuemin="min"
        :aria-valuemax="max"
        :aria-valuenow="clampedValue"
        :aria-disabled="resolvedDisabled || undefined"
        class="qc-slider__thumb-wrap"
        :style="{ left: `${percentage}%` }"
        @mouseenter="isHovering = true"
        @mouseleave="isHovering = false"
        @keydown="handleKeydown"
      >
        <div class="qc-slider__thumb" />
        <div v-if="showTooltip && (isDragging || isHovering)" class="qc-slider__tooltip">
          {{ clampedValue }}
        </div>
      </div>
    </div>

    <div v-if="markEntries.length > 0" class="qc-slider__marks">
      <span
        v-for="mark in markEntries"
        :key="mark.value"
        class="qc-slider__mark"
        :style="{ left: mark.left }"
      >
        {{ mark.label }}
      </span>
    </div>
  </div>
</template>

<style>
.qc-slider {
  width: 100%;
  padding: 8px 0;
  font-family: var(--qc-font-sans);
}

.qc-slider.has-marks {
  padding-bottom: 24px;
}

.qc-slider__runway {
  position: relative;
  height: 6px;
  border-radius: var(--qc-radius-full);
  background-color: var(--qc-bg-muted);
  cursor: pointer;
}

.qc-slider.is-disabled .qc-slider__runway {
  cursor: not-allowed;
  opacity: 0.6;
}

.qc-slider__bar {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  border-radius: var(--qc-radius-full);
  background-color: var(--qc-primary);
}

.qc-slider__stop {
  position: absolute;
  top: 50%;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background-color: var(--qc-bg);
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.qc-slider__thumb-wrap {
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  outline: none;
}

.qc-slider__thumb {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background-color: var(--qc-bg);
  border: 2px solid var(--qc-primary);
  box-shadow: var(--qc-shadow-sm);
  transition: transform var(--qc-transition-fast), box-shadow var(--qc-transition-fast);
}

.qc-slider:not(.is-disabled) .qc-slider__thumb-wrap:hover .qc-slider__thumb,
.qc-slider:not(.is-disabled) .qc-slider__thumb-wrap:focus-visible .qc-slider__thumb {
  transform: scale(1.15);
  box-shadow: var(--qc-focus-ring);
}

.qc-slider__tooltip {
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  padding: 2px 7px;
  border-radius: var(--qc-radius-sm);
  background-color: var(--qc-gray-900);
  color: #ffffff;
  font-size: var(--qc-text-xs);
  white-space: nowrap;
  pointer-events: none;
}

.qc-slider__marks {
  position: relative;
  margin-top: 8px;
}

.qc-slider__mark {
  position: absolute;
  transform: translateX(-50%);
  font-size: var(--qc-text-xs);
  color: var(--qc-text-muted);
  white-space: nowrap;
}
</style>
