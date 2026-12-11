<script setup>
import {computed, ref} from 'vue'
import draggable from 'vuedraggable'

const props = defineProps({
  filters: { type: Object, default: () => ({}) },
  quickFilters: { type: Array, default: () => [] },
  defaultQuickFilter: { type: [String, Boolean], default: false },
  columns: { type: Array, required: true },
})

const emit = defineEmits([
  'update:quickFilters',
  'update:defaultQuickFilter',
  'update:columns',
  'apply-filter',
  'reset-filter',
  'reset-quick-filter',
  'reset-settings',
])

const isCreating = ref(false)
const editingId = ref(null)
const filterTitle = ref('')

const canSave = computed(() => {
  return Object.values(props.filters).some(value => {
    return value !== '' && value !== null && value !== undefined
  })
})
const editableColumns = computed(() => {
  return props.columns.filter(column => !column.locked)
})
const draggableColumns = computed({
  get: () => editableColumns.value,
  set: (columns) => {
    let index = 0

    const result = props.columns.map(column => {
      if (column.locked) return column

      return columns[index++]
    })

    emit('update:columns', result)
  },
})

const updateFilters = (filters) => {
  emit('update:quickFilters', filters)
}

const draggableQuickFilters = computed({
  get: () => props.quickFilters,
  set: updateFilters,
})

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
      values: { ...props.filters },
    }
  } else {
    filters.push({
      id: globalThis.crypto?.randomUUID?.() || `${Date.now()}`,
      title,
      values: { ...props.filters },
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
        ? { ...column, visible }
        : column
  }))
}

const setDefaultFilter = (id) => {
  emit(
      'update:defaultQuickFilter',
      props.defaultQuickFilter === id ? null : id
  )
}

const resetFilter = () => {
  cancelEdit()
  emit('reset-filter')
}

const resetQuickFilter = () => {
  cancelEdit()
  emit('reset-quick-filter')
}

const resetSettings = () => {
  cancelEdit()
  emit('reset-settings')
}
</script>

<template>
  <div class="table-settings">

    <!-- Быстрые фильтры -->
    <section class="table-settings-section">
      <div class="table-settings-title">
        Быстрые фильтры
      </div>

      <draggable
          v-if="quickFilters.length"
          v-model="draggableQuickFilters"
          item-key="id"
          tag="div"
          class="table-settings-list"
          handle=".table-settings-drag"
          :animation="150"
          ghost-class="table-settings-ghost"
          chosen-class="table-settings-chosen"
      >
        <template #item="{element: filter, index}">
          <div class="table-settings-item">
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

            <div class="table-settings-actions">
          <span
              class="table-settings-drag"
              title="Перетащить"
          >⠿</span>

              <button
                  type="button"
                  title="Переместить вверх"
                  :disabled="index === 0"
                  @click="moveFilter(index, -1)"
              >↑
              </button>

              <button
                  type="button"
                  title="Переместить вниз"
                  :disabled="index === quickFilters.length - 1"
                  @click="moveFilter(index, 1)"
              >↓
              </button>

              <button
                  type="button"
                  title="Сделать стартовым"
                  :class="{active: defaultQuickFilter === filter.id}"
                  @click="setDefaultFilter(filter.id)"
              >★
              </button>

              <button
                  type="button"
                  title="Редактировать"
                  @click="editFilter(filter)"
              >✎
              </button>

              <button
                  type="button"
                  title="Удалить"
                  @click="deleteFilter(filter.id)"
              >×
              </button>
            </div>
          </div>
        </template>
      </draggable>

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
      </div>
      <button
          type="button"
          class="table-settings-reset"
          @click="resetQuickFilter"
      >
        Сбросить настройки быстрых фильтров
      </button>
    </section>

    <!-- Колонки -->
    <section class="table-settings-section">
      <div class="table-settings-title">
        Колонки
      </div>

      <draggable
          v-model="draggableColumns"
          item-key="key"
          tag="div"
          class="table-settings-list"
          handle=".table-settings-drag"
          :animation="150"
          ghost-class="table-settings-ghost"
          chosen-class="table-settings-chosen"
      >
        <template #item="{element: column, index}">
          <div class="table-settings-item">
            <label class="table-settings-column">
              <input
                  type="checkbox"
                  :checked="column.visible !== false"
                  @change="toggleColumn(column.key, $event.target.checked)"
              />
              {{ column.title }}
            </label>

            <div class="table-settings-actions">
        <span
            class="table-settings-drag"
            title="Перетащить"
        >⠿</span>

              <button
                  type="button"
                  :disabled="index === 0"
                  title="Переместить вверх"
                  @click="moveColumn(index, -1)"
              >↑
              </button>

              <button
                  type="button"
                  :disabled="index === editableColumns.length - 1"
                  title="Переместить вниз"
                  @click="moveColumn(index, 1)"
              >↓
              </button>
            </div>
          </div>
        </template>
      </draggable>
      <button
          type="button"
          class="table-settings-reset"
          @click="resetSettings"
      >
        Сбросить настройки колонок
      </button>
    </section>

    <!-- Сброс -->
    <section class="table-settings-section">
      <button
          type="button"
          class="table-settings-reset"
          @click="resetFilter"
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

  &-drag {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 25px;
    height: 25px;
    flex-shrink: 0;
    color: var(--snd-text-secondary);
    cursor: grab;
    user-select: none;

    &:active {
      cursor: grabbing;
    }
  }

  &-ghost {
    opacity: .35;
  }

  &-chosen {
    background: var(--snd-filters);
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
