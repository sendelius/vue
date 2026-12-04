<script setup>
defineProps({
  items: {
    type: Array,
    default: () => [],
  },
})
</script>

<template>
  <div class="badges">
    <span v-for="(item, index) in items" :key="item.id || index" class="badge" :class="`badge--${item.color || 'secondary'}`">
      {{ item.label }}
    </span>
  </div>
</template>

<style lang="scss" scoped>
.badges {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}
.badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 8px;
  border-radius: 5px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.4;
  white-space: nowrap;
  &--success {
    color: var(--snd-notice-green);
    background: color-mix(in srgb, var(--snd-notice-green) 12%, transparent);
  }
  &--warning {
    color: var(--snd-warning);
    background: color-mix(in srgb, var(--snd-warning) 12%, transparent);
  }
  &--danger {
    color: var(--snd-notice-red);
    background: color-mix(in srgb, var(--snd-notice-red) 12%, transparent);
  }
  &--info {
    color: var(--snd-links);
    background: color-mix(in srgb, var(--snd-accent-primary) 12%, transparent);
  }
  &--secondary {
    color: var(--snd-text-secondary);
    background: var(--snd-notice-bg);
  }
}
</style>