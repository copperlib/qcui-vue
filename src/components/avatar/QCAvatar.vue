<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useLocale } from '../../locale'
import type { QCSize } from '../../utils/types'
import QCIcon from '../icon/QCIcon.vue'

defineOptions({ name: 'QCAvatar' })

const props = withDefaults(
  defineProps<{
    src?: string
    alt?: string
    name?: string
    size?: QCSize | number
    shape?: 'circle' | 'square'
    color?: string
  }>(),
  {
    size: 'md',
    shape: 'circle',
  },
)

const { t } = useLocale()
const imgError = ref(false)

watch(
  () => props.src,
  () => {
    imgError.value = false
  },
)

const initials = computed(() => {
  if (!props.name) return ''
  const parts = props.name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
})

const customStyle = computed(() => {
  const style: Record<string, string> = {}
  if (typeof props.size === 'number') {
    style.width = `${props.size}px`
    style.height = `${props.size}px`
    style.fontSize = `${Math.max(11, Math.round(props.size * 0.38))}px`
  }
  if (props.color) {
    style.backgroundColor = props.color
    style.color = '#ffffff'
  }
  return style
})
</script>

<template>
  <span
    class="qc-avatar"
    :class="[
      typeof size === 'string' ? `qc-avatar--${size}` : '',
      `qc-avatar--${shape}`,
    ]"
    :style="customStyle"
  >
    <img
      v-if="src && !imgError"
      :src="src"
      :alt="alt || name || t('avatar.alt')"
      class="qc-avatar__img"
      @error="imgError = true"
    />
    <slot v-else>
      <span v-if="initials" class="qc-avatar__initials">{{ initials }}</span>
      <QCIcon v-else name="user" :size="typeof size === 'number' ? Math.round(size * 0.5) : 16" />
    </slot>
  </span>
</template>

<style>
.qc-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
  background-color: var(--qc-primary-soft);
  color: var(--qc-primary);
  font-family: var(--qc-font-sans);
  font-weight: 600;
  user-select: none;
  vertical-align: middle;
}

.qc-avatar--circle {
  border-radius: 50%;
}

.qc-avatar--square {
  border-radius: var(--qc-radius-md);
}

.qc-avatar--sm {
  width: 28px;
  height: 28px;
  font-size: 11px;
}

.qc-avatar--md {
  width: 36px;
  height: 36px;
  font-size: 13px;
}

.qc-avatar--lg {
  width: 48px;
  height: 48px;
  font-size: 16px;
}

.qc-avatar__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
</style>
