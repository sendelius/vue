<script setup>
import {computed, onMounted, ref, watch} from 'vue'
import {isEmpty} from "../../helpers/index.ts";
import Btn from "../btn/Btn.vue"

const props = defineProps({
  tableId: { type: String, required: true },
  filters: { type: Object, default: () => ({}) },
  filtersConfig: { type: Array, default: () => [] },
})

const emit = defineEmits(['update:filters'])

const quickFilters = ref([])
const quickFilterName = ref('')
const isSaving = ref(false)

const storageKey = computed(() => {
  return props.tableId ? `snd-table-filters:${props.tableId}` : null
})
const canSave = computed(() => {
  return !!storageKey.value && !isEmpty(props.filters)
})

const loadQuickFilters = () => {
  if (!storageKey.value) {
    quickFilters.value = []
    return
  }
  try {
    const saved = localStorage.getItem(storageKey.value)
    const parsed = saved ? JSON.parse(saved) : []
    quickFilters.value = Array.isArray(parsed) ? parsed : []
  } catch {
    quickFilters.value = []
  }
}

const persistQuickFilters = () => {
  if (!storageKey.value) return
  try {
    localStorage.setItem(storageKey.value, JSON.stringify(quickFilters.value))
  } catch {
    // Ошибка хранения не должна ломать работу таблицы
  }
}

const createId = () => {
  return globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

const saveQuickFilter = () => {
  const title = quickFilterName.value.trim()
  if (!title || !canSave.value) return
  quickFilters.value.push({
    id: createId(),
    title,
    values: JSON.parse(JSON.stringify(props.filters)),
  })
  persistQuickFilters()
  quickFilterName.value = ''
  isSaving.value = false
}

const applyQuickFilter = (filter) => {
  emit('update:filters', { ...filter.values })
}

const deleteQuickFilter = (id) => {
  quickFilters.value = quickFilters.value.filter(
      filter => filter.id !== id
  )
  persistQuickFilters()
}

watch(storageKey, loadQuickFilters)

onMounted(loadQuickFilters)
</script>

<template>
  <div class="table-filters">
    <div v-if="quickFilters.length || canSave" class="table-filters-quick">
      <Btn size="small"
           variant="gray"
           v-for="filter in quickFilters"
           :key="filter.id"
           class="table-filter-quick"
           @click="applyQuickFilter(filter)">
        {{ filter.title }}
        <span v-if="canSave" class="table-filter-delete" title="Удалить подборку" @click.stop="deleteQuickFilter(filter.id)">×</span>
      </Btn>
      <template v-if="canSave">
        <Btn size="small"
             v-if="!isSaving"
             class="table-filter-add"
             @click="isSaving = true">
          Сохранить подборку
        </Btn>
        <form v-else class="table-filter-save" @submit.prevent="saveQuickFilter">
          <input
              v-model="quickFilterName"
              type="text"
              placeholder="Название подборки"
              autofocus
          >

          <button
              type="submit"
              :disabled="!quickFilterName.trim()"
          >
            Сохранить
          </button>

          <button
              type="button"
              @click="isSaving = false"
          >
            Отмена
          </button>
        </form>
      </template>
    </div>
  </div>
</template>

<style scoped lang="scss">
.table-filters {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-bottom: 12px;

  &-toolbar {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &-additional {
    position: relative;

    summary {
      height: 40px;
      display: flex;
      align-items: center;
      padding: 0 14px;
      border: 1px solid var(--snd-border-color);
      border-radius: var(--snd-border-radius);
      cursor: pointer;
      list-style: none;
    }

    summary::-webkit-details-marker {
      display: none;
    }
  }

  &-menu {
    position: absolute;
    z-index: 10;
    top: calc(100% + 6px);
    right: 0;
    width: 280px;
    padding: 14px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    border: 1px solid var(--snd-border-color);
    border-radius: var(--snd-border-radius);
    background: var(--snd-background);
    box-shadow: var(--snd-shadow);
  }

  &-reset,
  .table-filter-add {
    height: 40px;
    padding: 0 12px;
    border: 0;
    background: transparent;
    color: var(--snd-accent);
    cursor: pointer;
  }

  &-quick {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
  }
}

.table-filter-field {
  display: flex;
  flex-direction: column;
  gap: 6px;

  label {
    font-size: 0.85rem;
  }

  input,
  select {
    width: 100%;
    height: 38px;
    padding: 0 10px;
    border: 1px solid var(--snd-border-color);
    border-radius: var(--snd-border-radius);
    background: var(--snd-input-background);
    color: inherit;
  }
}

.table-filter-quick {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 32px;
  padding: 0 10px;
  border: 1px solid var(--snd-border-color);
  border-radius: 6px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}

.table-filter-delete {
  font-size: 18px;
  opacity: 0.6;

  &:hover {
    opacity: 1;
  }
}

.table-filter-save {
  display: flex;
  align-items: center;
  gap: 6px;

  input {
    width: 180px;
    height: 34px;
    padding: 0 8px;
  }
}
</style>
