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
      <div v-if="isBulk" class="table-bulk"/>
      <div v-for="col in columns" :key="col.key" :class="{'table-row__grow': col.grow}" :style="getColumnStyle(col)">
        <template v-if="getFilter(col)">
          <Select v-if="getFilter(col).type === 'select'"
                  :model-value="getValue(col)"
                  :placeholder="getFilter(col).placeholder || 'фильтр...'"
                  @update:model-value="updateFilter(col, $event)">
            <template #options>
              <option value="">
                {{ getFilter(col).placeholder || 'Все' }}
              </option>
              <option v-for="option in getFilter(col).options || []" :key="option.value" :value="option.value">
                {{ option.label }}
              </option>
            </template>
          </Select>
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
    }
    :deep(input),
    :deep(select) {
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
