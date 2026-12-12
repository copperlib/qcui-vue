<script setup lang="ts">
import { computed } from 'vue'
import type { QCSize } from '../../utils/types'

defineOptions({ name: 'QCProgress' })

const props = withDefaults(
  defineProps<{
    percentage?: number
    type?: 'line' | 'circle'
    status?: 'default' | 'success' | 'warning' | 'danger'
    strokeWidth?: number
    showText?: boolean
    striped?: boolean
    indeterminate?: boolean
    size?: QCSize | number
    format?: (percentage: number) => string
  }>(),
  {
    percentage: 0,
    type: 'line',
    status: 'default',
    showText: true,
    striped: false,
    indeterminate: false,
    size: 'md',
  },
)

const clamped = computed(() => Math.min(100, Math.max(0, props.percentage)))
const formattedText = computed(() =>
  props.format ? props.format(clamped.value) : `${Math.round(clamped.value)}%`,
)

const lineHeight = computed(() => {
  if (props.strokeWidth) return props.strokeWidth
  if (props.size === 'sm') return 6
  if (props.size === 'lg') return 12
  return 8
})

const circleSize = computed(() => {
  if (typeof props.size === 'number') return props.size
  if (props.size === 'sm') return 64
  if (props.size === 'lg') return 120
  return 90
})

const circleStroke = computed(() => props.strokeWidth ?? 6)
const radius = computed(() => (circleSize.value - circleStroke.value) / 2)
const circumference = computed(() => 2 * Math.PI * radius.value)
const dashOffset = computed(() => circumference.value * (1 - clamped.value / 100))
</script>

<template>
  <div
    role="progressbar"
    :aria-valuenow="indeterminate ? undefined : clamped"
    aria-valuemin="0"
    aria-valuemax="100"
    class="qc-progress"
    :class="[`qc-progress--${type}`, `qc-progress--${status}`]"
  >
    <template v-if="type === 'line'">
      <div class="qc-progress__track" :style="{ height: `${lineHeight}px` }">
        <div
          class="qc-progress__fill"
          :class="{ 'is-striped': striped, 'is-indeterminate': indeterminate }"
          :style="indeterminate ? undefined : { width: `${clamped}%` }"
        />
      </div>
      <span v-if="showText && !indeterminate" class="qc-progress__text">
        <slot :percentage="clamped">{{ formattedText }}</slot>
      </span>
    </template>

    <div
      v-else
      class="qc-progress__circle"
      :style="{ width: `${circleSize}px`, height: `${circleSize}px` }"
    >
      <svg :viewBox="`0 0 ${circleSize} ${circleSize}`">
        <circle
          class="qc-progress__circle-track"
          :cx="circleSize / 2"
          :cy="circleSize / 2"
          :r="radius"
          :stroke-width="circleStroke"
          fill="none"
        />
        <circle
          class="qc-progress__circle-fill"
          :cx="circleSize / 2"
          :cy="circleSize / 2"
          :r="radius"
          :stroke-width="circleStroke"
          :stroke-dasharray="circumference"
          :stroke-dashoffset="dashOffset"
          fill="none"
        />
      </svg>
      <span v-if="showText" class="qc-progress__circle-text">
        <slot :percentage="clamped">{{ formattedText }}</slot>
      </span>
    </div>
  </div>
</template>

<style>
.qc-progress {
  font-family: var(--qc-font-sans);
  --qc-progress-color: var(--qc-primary);
}

.qc-progress--success {
  --qc-progress-color: var(--qc-success);
}
.qc-progress--warning {
  --qc-progress-color: var(--qc-warning);
}
.qc-progress--danger {
  --qc-progress-color: var(--qc-danger);
}

.qc-progress--line {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
}

.qc-progress__track {
  flex: 1;
  background-color: var(--qc-bg-muted);
  border-radius: var(--qc-radius-full);
  overflow: hidden;
}

.qc-progress__fill {
  height: 100%;
  background-color: var(--qc-progress-color);
  border-radius: var(--qc-radius-full);
  transition: width 260ms ease;
}

.qc-progress__fill.is-striped {
  background-image: linear-gradient(
    45deg,
    rgba(255, 255, 255, 0.2) 25%,
    transparent 25%,
    transparent 50%,
    rgba(255, 255, 255, 0.2) 50%,
    rgba(255, 255, 255, 0.2) 75%,
    transparent 75%,
    transparent
  );
  background-size: 28px 28px;
  animation: qc-stripe 1s linear infinite;
}

.qc-progress__fill.is-indeterminate {
  width: 45%;
  animation: qc-indeterminate 1.4s ease-in-out infinite;
}

.qc-progress__text {
  min-width: 38px;
  font-size: var(--qc-text-xs);
  color: var(--qc-text-secondary);
  font-variant-numeric: tabular-nums;
  text-align: right;
}

.qc-progress__circle {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.qc-progress__circle svg {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.qc-progress__circle-track {
  stroke: var(--qc-bg-muted);
}

.qc-progress__circle-fill {
  stroke: var(--qc-progress-color);
  stroke-linecap: round;
  transition: stroke-dashoffset 260ms ease;
}

.qc-progress__circle-text {
  position: absolute;
  font-size: var(--qc-text-sm);
  font-weight: 600;
  color: var(--qc-text);
  font-variant-numeric: tabular-nums;
}
</style>
