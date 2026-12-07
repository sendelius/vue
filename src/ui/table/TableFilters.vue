<script setup>
const props = defineProps({
  columns: { type: Array, required: true },
  filters: { type: Object, default: () => ({}) },
  bulk: { type: Boolean, default: false },
  actions: { type: Boolean, default: false },
})

const emit = defineEmits(['update:filters'])

const getFilter = (column) => {
  if (!column.filter) return null
  return typeof column.filter === 'object' ? column.filter : { type: 'text' }
}

const getFilterKey = (column) => {
  return getFilter(column)?.key || column.key
}

const getValue = (column) => {
  return props.filters[getFilterKey(column)] ?? ''
}

const getColumnStyle = (column) => {
  if (column.width == null) return {}
  return {
    width: `${column.width}px`,
    minWidth: `${column.width}px`,
    maxWidth: `${column.width}px`,
  }
}

const updateFilter = (column, value) => {
  emit('update:filters', { ...props.filters, [getFilterKey(column)]: value })
}
</script>

<template>
  <div class="table-column-filters">
    <div class="table-column-filters-inner">
      <div
          v-if="bulk"
          class="table-bulk"
      />

      <div
          v-for="col in columns"
          :key="col.key"
          :class="{'table-row__grow': col.grow}"
          :style="getColumnStyle(col)"
      >
        <template v-if="getFilter(col)">
          <select
              v-if="getFilter(col).type === 'select'"
              :value="getValue(col)"
              @change="updateFilter(col, $event.target.value)"
          >
            <option value="">
              {{ getFilter(col).placeholder || 'Все' }}
            </option>

            <option
                v-for="option in getFilter(col).options || []"
                :key="option.value"
                :value="option.value"
            >
              {{ option.label }}
            </option>
          </select>

          <input
              v-else
              :type="getFilter(col).type || 'text'"
              :value="getValue(col)"
              :placeholder="getFilter(col).placeholder || 'Фильтр...'"
              @input="updateFilter(col, $event.target.value)"
          >
        </template>
      </div>

      <div
          v-if="actions"
          class="table-actions"
      />
    </div>
  </div>
</template>

<style scoped lang="scss">
.table-column-filters {
  display: flex;
  width: 100%;

  &-inner {
    display: flex;
    flex: 1 0 auto;

    & > div {
      width: 200px;
      min-width: 200px;
      max-width: 200px;
      display: flex;
      align-items: center;
      padding: 4px 10px;

      &:first-child {
        border-left: 4px solid transparent;
      }

      &:last-child {
        border-right: 4px solid transparent;
      }

      &.table-row__grow {
        flex-grow: 1;
      }

      &.table-bulk,
      &.table-actions {
        flex-shrink: 0;
        position: sticky;
        z-index: 2;
        background: var(--snd-background);
      }

      &.table-bulk {
        width: var(--table-bulk-width);
        min-width: var(--table-bulk-width);
        max-width: var(--table-bulk-width);
        left: 0;
        padding: 0;
        box-shadow: 4px 0 4px 0 var(--snd-shadow-quaternary);
      }

      &.table-actions {
        width: var(--table-actions-width);
        min-width: var(--table-actions-width);
        max-width: var(--table-actions-width);
        margin-left: auto;
        right: 0;
        box-shadow: -4px 0 4px 0 var(--snd-shadow-quaternary);
      }
    }

    input,
    select {
      width: 100%;
      min-width: 0;
      height: 32px;
      padding: 0 8px;
      border: 1px solid var(--snd-table-border-main);
      border-radius: var(--snd-border-radius);
      background: var(--snd-input-background);
      color: var(--snd-text-primary);
      outline: none;
    }
  }
}
</style>
