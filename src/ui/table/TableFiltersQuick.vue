<script setup>
import Btn from "../btn/Btn.vue"

const props = defineProps({
  filters: { type: Object, default: () => ({}) },
  quickFilters: { type: Array, default: () => [] },
})

const emit = defineEmits(['update:filters'])

const isActive = (filter) => {
  return JSON.stringify(props.filters) === JSON.stringify(filter.values)
}

const applyQuickFilter = (filter) => {
  if (isActive(filter)) {
    emit('update:filters', {})
    return
  }

  emit('update:filters', { ...filter.values })
}
</script>

<template>
  <div v-if="quickFilters.length" class="table-filters">
    <Btn
        v-for="filter in quickFilters"
        :key="filter.id"
        :variant="isActive(filter) ? '' : 'gray'"
        @click="applyQuickFilter(filter)"
    >
      {{ filter.title }}
    </Btn>
  </div>
</template>

<style scoped lang="scss">
.table-filters {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding-bottom: 10px;

  :deep(.btn) {
    font-weight: normal;
  }
}
</style>
