<script setup>
import {computed, onMounted, ref, watch} from 'vue'
import {isEmpty} from "../../helpers/index.ts"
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

const storageKey = `snd-table-filters:${props.tableId}`
const canSave = computed(() => {
  return !isEmpty(props.filters)
})

const loadQuickFilters = () => {
  try {
    const saved = localStorage.getItem(storageKey)
    const parsed = saved ? JSON.parse(saved) : []
    quickFilters.value = Array.isArray(parsed) ? parsed : []
  } catch {
    quickFilters.value = []
  }
}

const persistQuickFilters = () => {
  try {
    localStorage.setItem(storageKey, JSON.stringify(quickFilters.value))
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

onMounted(loadQuickFilters)
</script>

<template>
  <div v-if="quickFilters.length || canSave" class="table-filters">
    <Btn variant="gray"
         v-for="filter in quickFilters"
         :key="filter.id"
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
</template>

<style scoped lang="scss">
.table-filters {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding-bottom: 10px;
  :deep(.btn){
    font-weight: normal;
  }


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
