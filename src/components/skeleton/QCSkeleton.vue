<script setup lang="ts">
defineOptions({ name: 'QCSkeleton' })

withDefaults(
  defineProps<{
    loading?: boolean
    rows?: number
    avatar?: boolean
    title?: boolean
    animated?: boolean
    variant?: 'text' | 'rect' | 'circle'
    width?: string
    height?: string
  }>(),
  {
    loading: true,
    rows: 3,
    avatar: false,
    title: true,
    animated: true,
    variant: 'text',
  },
)
</script>

<template>
  <template v-if="loading">
    <div
      v-if="variant !== 'text'"
      class="qc-skeleton__item"
      :class="[`qc-skeleton--${variant}`, { 'is-animated': animated }]"
      :style="{ width, height }"
    />
    <div v-else class="qc-skeleton" :class="{ 'is-animated': animated }">
      <div v-if="avatar" class="qc-skeleton__item qc-skeleton--circle qc-skeleton__avatar" />
      <div class="qc-skeleton__content">
        <div v-if="title" class="qc-skeleton__item qc-skeleton__title" />
        <div
          v-for="idx in rows"
          :key="idx"
          class="qc-skeleton__item qc-skeleton__row"
          :class="{ 'is-last': idx === rows && rows > 1 }"
        />
      </div>
    </div>
  </template>
  <slot v-else />
</template>

<style>
.qc-skeleton {
  display: flex;
  align-items: flex-start;
  gap: var(--qc-space-3);
  width: 100%;
}

.qc-skeleton__content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.qc-skeleton__item {
  background: var(--qc-bg-muted);
  border-radius: var(--qc-radius-sm);
}

.qc-skeleton.is-animated .qc-skeleton__item,
.qc-skeleton__item.is-animated {
  background: linear-gradient(
    90deg,
    var(--qc-bg-muted) 25%,
    var(--qc-border) 37%,
    var(--qc-bg-muted) 63%
  );
  background-size: 400% 100%;
  animation: qc-shimmer 1.4s ease infinite;
}

.qc-skeleton__avatar,
.qc-skeleton--circle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  flex-shrink: 0;
}

.qc-skeleton--rect {
  width: 100%;
  height: 120px;
  border-radius: var(--qc-radius-md);
}

.qc-skeleton__title {
  width: 40%;
  height: 16px;
}

.qc-skeleton__row {
  width: 100%;
  height: 13px;
}

.qc-skeleton__row.is-last {
  width: 68%;
}
</style>
