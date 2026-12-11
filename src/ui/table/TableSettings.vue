
<script setup>
import {computed, ref} from 'vue'

const props = defineProps({
  filters: {
    type: Object,
    default: () => ({})
  },
  quickFilters: {
    type: Array,
    default: () => []
  },
  defaultQuickFilter: {
    type: [String, Boolean],
    default: false
  },
  columns: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits([
  'update:quickFilters',
  'update:defaultQuickFilter',
  'update:columns',
  'apply-filter',
  'reset',
])

const isEditing = ref(false)
const isCreating = ref(false)
const editingId = ref(null)
const filterTitle = ref('')
const draggedFilter = ref(null)

const canSave = computed(() => {
  return Object.values(props.filters).some(value => {
    return value !== '' && value !== null && value !== undefined
  })
})
const editableColumns = computed(() => {
  return props.columns.filter(column => !column.locked)
})

const updateFilters = (filters) => {
  emit('update:quickFilters', filters)
}

const saveFilter = () => {
  const title = filterTitle.value.trim()
  if (!title) return

  const filters = [...props.quickFilters]

  if (editingId.value) {
    const index = filters.findIndex(item => item.id === editingId.value)
    if (index === -1) return

    filters[index] = {
      ...filters[index],
      title,
      values: {...props.filters},
    }
  } else {
    filters.push({
      id: globalThis.crypto?.randomUUID?.() || `${Date.now()}`,
      title,
      values: {...props.filters},
    })
  }

  updateFilters(filters)
  cancelEdit()
}

const editFilter = (filter) => {
  editingId.value = filter.id
  filterTitle.value = filter.title
  isCreating.value = true
}

const cancelEdit = () => {
  editingId.value = null
  filterTitle.value = ''
  isCreating.value = false
}

const deleteFilter = (id) => {
  updateFilters(
      props.quickFilters.filter(item => item.id !== id)
  )

  if (props.defaultQuickFilter === id) {
    emit('update:defaultQuickFilter', null)
  }

  if (editingId.value === id) {
    cancelEdit()
  }
}

const moveItem = (items, index, direction) => {
  const next = index + direction
  if (next < 0 || next >= items.length) return

  const result = [...items]
  const [item] = result.splice(index, 1)
  result.splice(next, 0, item)

  return result
}

const moveFilter = (index, direction) => {
  const result = moveItem(props.quickFilters, index, direction)
  if (result) updateFilters(result)
}

const moveColumn = (index, direction) => {
  const result = [...props.columns]
  const editable = [...editableColumns.value]

  const next = index + direction

  if (next < 0 || next >= editable.length) return

  const [item] = editable.splice(index, 1)
  editable.splice(next, 0, item)

  let editableIndex = 0

  const reordered = result.map(column => {
    if (column.locked) return column

    return editable[editableIndex++]
  })

  emit('update:columns', reordered)
}

const toggleColumn = (key, visible) => {
  const column = props.columns.find(col => col.key === key)
  if (!column || column.locked) return

  emit('update:columns', props.columns.map(column => {
    return column.key === key
        ? {...column, visible}
        : column
  }))
}

const setDefaultFilter = (id) => {
  emit(
      'update:defaultQuickFilter',
      props.defaultQuickFilter === id ? null : id
  )
}

const applyCurrentFilters = (filter) => {
  emit('apply-filter', {...filter.values})
}

const reset = () => {
  cancelEdit()
  emit('reset')
}
</script>

<template>
  <div class="table-settings">

    <!-- Быстрые фильтры -->
    <section class="table-settings-section">
      <div class="table-settings-title">
        Быстрые фильтры
      </div>

      <div v-if="quickFilters.length" class="table-settings-list">
        <div
            v-for="(filter, index) in quickFilters"
            :key="filter.id"
            class="table-settings-item"
        >
          <div class="table-settings-item-info">
            <span class="table-settings-item-name">
              {{ filter.title }}
            </span>

            <span
                v-if="defaultQuickFilter === filter.id"
                class="table-settings-default"
            >
              Стартовый
            </span>
          </div>

          <template v-if="isEditing">
            <div class="table-settings-actions">
              <button
                  type="button"
                  title="Переместить вверх"
                  :disabled="index === 0"
                  @click="moveFilter(index, -1)"
              >↑</button>

              <button
                  type="button"
                  title="Переместить вниз"
                  :disabled="index === quickFilters.length - 1"
                  @click="moveFilter(index, 1)"
              >↓</button>

              <button
                  type="button"
                  title="Редактировать"
                  @click="editFilter(filter)"
              >✎</button>

              <button
                  type="button"
                  title="Удалить"
                  @click="deleteFilter(filter.id)"
              >×</button>
            </div>
          </template>

          <template v-else>
            <button
                type="button"
                title="Сделать стартовым"
                :class="{active: defaultQuickFilter === filter.id}"
                @click="setDefaultFilter(filter.id)"
            >★</button>
          </template>
        </div>
      </div>

      <div v-else class="table-settings-empty">
        Нет сохранённых фильтров
      </div>

      <form
          v-if="isCreating"
          class="table-settings-form"
          @submit.prevent="saveFilter"
      >
        <input
            v-model="filterTitle"
            type="text"
            placeholder="Название фильтра"
            maxlength="60"
            autofocus
        />

        <button type="submit" :disabled="!filterTitle.trim()">
          Сохранить
        </button>

        <button type="button" @click="cancelEdit">
          Отмена
        </button>
      </form>

      <div v-else class="table-settings-footer">
        <button
            type="button"
            :disabled="!canSave"
            @click="isCreating = true"
        >
          + Сохранить текущие фильтры
        </button>

        <button
            type="button"
            @click="isEditing = !isEditing"
        >
          {{ isEditing ? 'Готово' : 'Редактировать' }}
        </button>
      </div>
    </section>

    <!-- Колонки -->
    <section class="table-settings-section">
      <div class="table-settings-title">
        Колонки
      </div>

      <div class="table-settings-list">
        <div
            v-for="(column, index) in editableColumns"
            :key="column.key"
            class="table-settings-item"
        >
          <label class="table-settings-column">
            <input
                type="checkbox"
                :checked="column.visible !== false"
                :disabled="column.locked"
                @change="toggleColumn(column.key, $event.target.checked)"
            />
            {{ column.title }}
          </label>

          <div class="table-settings-actions">
            <button
                type="button"
                :disabled="index === 0"
                title="Переместить вверх"
                @click="moveColumn(index, -1)"
            >↑</button>

            <button
                type="button"
                :disabled="index === editableColumns.length - 1"
                title="Переместить вниз"
                @click="moveColumn(index, 1)"
            >↓</button>
          </div>
        </div>
      </div>
    </section>

    <!-- Сброс -->
    <section class="table-settings-section">
      <div class="table-settings-title">
        Сброс настроек
      </div>

      <button
          type="button"
          class="table-settings-reset"
          @click="reset"
      >
        Сбросить фильтры и сортировку
      </button>
    </section>

  </div>
</template>

<style scoped lang="scss">
.table-settings {
  width: 340px;
  max-width: calc(100vw - 24px);
  padding: 12px;
  color: var(--snd-text-primary);

  &-section {
    & + & {
      margin-top: 16px;
      padding-top: 14px;
      border-top: 1px solid var(--snd-table-border);
    }
  }

  &-title {
    font-weight: 700;
    margin-bottom: 10px;
  }

  &-list {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 32px;
    gap: 8px;

    &:hover {
      background: var(--snd-filters);
    }
  }

  &-item-info {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }

  &-item-name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &-default {
    color: var(--snd-text-secondary);
    font-size: 11px;
    white-space: nowrap;
  }

  &-actions {
    display: flex;
    flex-shrink: 0;
    gap: 2px;

    button {
      width: 25px;
      height: 25px;
    }
  }

  button {
    border: none;
    background: transparent;
    color: var(--snd-text-secondary);
    cursor: pointer;
    border-radius: 4px;

    &:hover:not(:disabled) {
      color: var(--snd-text-primary);
      background: var(--snd-filters);
    }

    &:disabled {
      opacity: .3;
      cursor: default;
    }

    &.active {
      color: var(--snd-links);
    }
  }

  &-column {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    flex: 1;
  }

  &-footer {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    margin-top: 10px;

    button {
      font-size: 12px;
    }
  }

  &-empty {
    padding: 8px 0;
    color: var(--snd-text-secondary);
    font-size: 13px;
  }

  &-form {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 10px;

    input {
      width: 100%;
      height: 34px;
      padding: 0 8px;
    }

    button {
      padding: 5px 8px;
    }
  }

  &-reset {
    font-size: 13px;
  }
}
</style>
