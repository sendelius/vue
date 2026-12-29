<script setup>
import Select from "../form/Select.vue"
import Input from "../form/Input.vue"
import InputDate from "../form/InputDate.vue"

const props = defineProps({
  columns: { type: Array, required: true },
  filters: { type: Object, default: () => ({}) },
  isBulk: { type: Boolean, default: false },
  isActions: { type: Boolean, default: false },
})

const emit = defineEmits([
  'update:filters',
  'search',
])

const getFilter = (column) => {
  if (!column.filter) return null
  return typeof column.filter === 'object' ? column.filter : { type: 'text' }
}

const getFilterKey = (column) => {
  return getFilter(column)?.key || column.key
}

const getValue = (column) => {
  const value = props.filters[getFilterKey(column)]

  if (getFilter(column)?.multiple) {
    return Array.isArray(value) ? value : []
  }

  return value ?? ''
}

const getColumnStyle = (column) => {
  if (column.width == null) return {}
  return {
    width: `${column.width}px`,
    minWidth: `${column.width}px`,
    maxWidth: `${column.width}px`,
  }
}

const getRangeValue = (column, key) => {
  return props.filters[getFilterKey(column)]?.[key] ?? ''
}

const updateRangeFilter = (column, key, value) => {
  const filterKey = getFilterKey(column)
  updateFilter(column, {
    ...props.filters[filterKey],
    [key]: value,
  })
}

const updateFilter = (column, value) => {
  emit('update:filters', { ...props.filters, [getFilterKey(column)]: value })
}
</script>

<template>
  <div class="table-column-filters">
    <div class="table-column-filters-inner">
      <div v-if="isBulk" class="table-bulk"/>
      <div v-for="col in columns" :key="col.key" :class="{'table-row__grow': col.grow}" :style="getColumnStyle(col)">
        <template v-if="getFilter(col)">
          <Select
              v-if="getFilter(col).type === 'select'"
              :model-value="getValue(col)"
              :placeholder="getFilter(col).placeholder || 'фильтр...'"
              :options="getFilter(col).options || []"
              :multiple="getFilter(col).multiple || false"
              :searchable="getFilter(col).searchable || false"
              :search-placeholder="getFilter(col).searchPlaceholder || 'Поиск...'"
              :remote="getFilter(col).remote || false"
              @search="$emit('search', getFilterKey(col), $event)"
              @update:model-value="updateFilter(col, $event)">
          </Select>
          <div v-else-if="getFilter(col).type === 'range'" class="table-filter-range">
            <Input
                type="number"
                :model-value="getRangeValue(col, 'from')"
                placeholder="от"
                @update:model-value="updateRangeFilter(col, 'from', $event)"/>
            <Input
                type="number"
                :model-value="getRangeValue(col, 'to')"
                placeholder="до"
                @update:model-value="updateRangeFilter(col, 'to', $event)"/>
          </div>
          <InputDate v-else-if="getFilter(col).type === 'date'"
                     :type="getFilter(col).type || 'text'"
                     :model-value="getValue(col)"
                     :placeholder="getFilter(col).placeholder || 'фильтр...'"
                     range
                     @update:model-value="updateFilter(col, $event)"/>
          <Input v-else
                 :type="getFilter(col).type || 'text'"
                 :model-value="getValue(col)"
                 :placeholder="getFilter(col).placeholder || 'фильтр...'"
                 @update:model-value="updateFilter(col, $event)"/>
        </template>
      </div>
      <div v-if="isActions" class="table-actions"/>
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
      & > div {
        width: 100%;
      }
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
        box-shadow: 4px 0 4px 0 var(--snd-table-shadow-header);
        width: var(--table-bulk-width);
        min-width: var(--table-bulk-width);
        max-width: var(--table-bulk-width);
        left: 0;
        padding: 0;
      }
      &.table-actions {
        box-shadow: -4px 0 4px 0 var(--snd-table-shadow-header);
        width: var(--table-actions-width);
        min-width: var(--table-actions-width);
        max-width: var(--table-actions-width);
        margin-left: auto;
        right: 0;
      }
      .table-filter-range {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 5px;
        width: 100%;
        min-width: 0;
        :deep(.input) {
          min-width: 0;
        }
        :deep(input) {
          padding: 0 5px;
          font-size: 0.8rem;
        }
      }
    }
    :deep(.select) {
      --snd-select-height: 30px;
    }
    :deep(.select__trigger) {
      color: var(--snd-text-secondary);
      background: var(--snd-filters);
      font-size: 0.867rem;
      width: 100%;
      border: none;
    }
    :deep(.select__placeholder) {
      color: var(--snd-text-secondary);
      opacity: 1;
    }
    :deep(input) {
      width: 100%;
      border: none;
      font-size: 0.867rem;
      height: 30px;
      color: var(--snd-text-secondary);
      background: var(--snd-filters);
      &::placeholder {
        opacity: 1;
        color: var(--snd-text-secondary);
      }
    }
  }
}
</style>
