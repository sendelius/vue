<script setup>
const props = defineProps({
  modelValue: { type: [String, Number], default: null },
  items: { type: Array, default: () => [] },
})

const emit = defineEmits(['update:modelValue', 'change'])

function selectTab(item) {
  if (item.disabled || item.value === props.modelValue) return
  emit('update:modelValue', item.value)
  emit('change', item.value, item)
}
</script>

<template>
  <div class="tabs" role="tablist">
    <button
        v-for="item in items"
        :key="item.value"
        type="button"
        class="tabs__item"
        :class="{ 'is-active': item.value === modelValue, 'is-disabled': item.disabled }"
        :disabled="item.disabled"
        :aria-selected="item.value === modelValue"
        role="tab"
        @click="selectTab(item)">
      <span>{{ item.label }}</span>
      <span v-if="item.badge !== undefined && item.badge" class="tabs__badge" :class="{
        'tabs__badge-green': item.badgeType !== undefined && item.badgeType==='green',
        'tabs__badge-red': item.badgeType !== undefined && item.badgeType==='red',
        'tabs__badge-blue': item.badgeType !== undefined && item.badgeType==='blue',
      }">{{ item.badge }}</span>
    </button>
  </div>
</template>

<style scoped lang="scss">
.tabs {
  display: flex;
  align-items: center;
  gap: 4px;
  border-bottom: 3px solid var(--snd-input-border);
  margin-bottom: 20px;
  &__item {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 6px 10px;
    border: 0;
    border-bottom: 3px solid transparent;
    margin-bottom: -3px;
    background: transparent;
    color: var(--snd-text-secondary);
    font: inherit;
    cursor: pointer;
    white-space: nowrap;
    transition: color .2s, border-color .2s;
    &:hover:not(:disabled) {
      color: var(--snd-text-primary);
    }
    &.is-active {
      color: var(--snd-text-primary);
      border-bottom-color: var(--snd-accent-primary);
    }
    &.is-disabled {
      opacity: .45;
      cursor: not-allowed;
    }
  }
  &__icon {
    width: 16px;
    height: 16px;
  }
  &__badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 18px;
    height: 18px;
    padding: 0 5px;
    border-radius: 5px;
    font-size: 0.733rem;
    font-weight: 600;
    background: var(--snd-notice-bg);
    &-green {
      background: var(--snd-notice-green);
      color: var(--snd-text-white);
    }
    &-red {
      background: var(--snd-notice-red);
      color: var(--snd-text-white);
    }
    &-blue {
      background: var(--snd-accent-primary);
      color: var(--snd-text-white);
    }
  }
}
</style>