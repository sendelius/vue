<script setup>
import {Comment, Fragment, Text, computed, nextTick, onBeforeUnmount, onMounted, ref, watch, useSlots} from 'vue'
import {isEmpty} from "../../helpers/index.ts"
import TableFilters from "./TableFilters.vue"
import TableFiltersQuick from "./TableFiltersQuick.vue"
import TableFooter from "./TableFooter.vue"
import TableHeader from "./TableHeader.vue"
import TableItems from "./TableItems.vue"

const slots = useSlots()
const props = defineProps({
  id: { type: String, required: true },
  columns: { type: Array, required: true },
  items: { type: Array, required: true },
  allCount: { type: Number, default: 0 },
  pagination: { type: Object, default: {} },
  sort: { type: Object, default: {} },
  bulk: { type: Array, default: () => [] },
  bulkWidth: { type: [Number, String], default: 30 },
  actionsWidth: { type: [Number, String], default: null },
  filters: { type: Object, default: () => ({}) },
})
const tableSettings = ref({
  quickFilters: [],
  defaultQuickFilter: null,
  columns: {
    order: [],
    hidden: [],
  },
})

const settingsColumns = computed(() => {
  const { order, hidden } = tableSettings.value.columns

  const columns = props.columns.map(col => ({
    ...col,
    visible: col.locked || !hidden.includes(col.key),
  }))

  return columns.sort((a, b) => {
    const indexA = order.indexOf(a.key)
    const indexB = order.indexOf(b.key)

    if (indexA === -1 && indexB === -1) return 0
    if (indexA === -1) return 1
    if (indexB === -1) return -1

    return indexA - indexB
  })
})

const visibleColumns = computed(() => {
  return settingsColumns.value.filter(col => col.visible)
})

const emit = defineEmits([
  'update:sort',
  'update:filters',
  'search',
])

/** @type {import('vue').Ref<HTMLElement|null>} */
const tableWrap = ref(null)
/** @type {import('vue').Ref<HTMLElement|null>} */
const table = ref(null)
/** @type {import('vue').Ref<HTMLElement|null>} */
const header = ref(null)
/** @type {import('vue').Ref<HTMLElement|null>} */
const footer = ref(null)

const selected = ref([])
const isBulk = computed(() => {
  return !isEmpty(props.bulk)
})
const isActions = computed(() => {
  return !!slots['actions']
})
const getSlotElements = (nodes = []) => {
  return nodes.reduce((count, node) => {
    if (node.type === Comment || (node.type === Text && !node.children?.trim())) return count
    if (node.type === Fragment) return count + getSlotElements(node.children)
    return count + 1
  }, 0)
}
const actionsWidth = () => {
  if (props.actionsWidth !== null) return Number(props.actionsWidth)
  const nodes = slots.actions?.({ item: {} }) || []
  return getSlotElements(nodes) * 50
}
const wrapStyle = computed(() => ({
  '--table-bulk-width': isBulk.value ? `${props.bulkWidth}px` : null,
  '--table-actions-width': `${actionsWidth()}px`,
}))

const updateFilters = (value) => {
  emit('update:filters', value)
}

const syncScroll = () => {
  if (!tableWrap.value) return
  const scrollLeft = tableWrap.value.scrollLeft
  footer.value?.syncScroll(scrollLeft)
}

const syncComponentScroll = (value) => {
  if (!tableWrap.value) return
  tableWrap.value.scrollLeft = value
}

const updateSort = (value) => {
  emit('update:sort', value)
}

const initTable = async () => {
  await nextTick()
  if (!tableWrap.value) return
  tableWrap.value.removeEventListener('scroll', syncScroll)
  tableWrap.value.addEventListener('scroll', syncScroll)
}

const settingsKey = `snd-table-settings:${props.id}`

const loadSettings = () => {
  try {
    const saved = localStorage.getItem(settingsKey)
    if (!saved) return

    const data = JSON.parse(saved)

    tableSettings.value = {
      quickFilters: Array.isArray(data.quickFilters)
          ? data.quickFilters
          : [],

      defaultQuickFilter: data.defaultQuickFilter || null,

      columns: {
        order: Array.isArray(data.columns?.order)
            ? data.columns.order
            : [],

        hidden: Array.isArray(data.columns?.hidden)
            ? data.columns.hidden
            : [],
      },
    }
  } catch {
    // Игнорируем повреждённые настройки
  }
}

const hasFilterValues = (value) => {
  if (Array.isArray(value)) {
    return value.some(hasFilterValues)
  }

  if (value && typeof value === 'object') {
    return Object.values(value).some(hasFilterValues)
  }

  return value !== '' && value !== null && value !== undefined
}

const applyDefaultQuickFilter = () => {
  const id = tableSettings.value.defaultQuickFilter

  if (!id || hasFilterValues(props.filters)) return

  const filter = tableSettings.value.quickFilters.find(
      item => item.id === id
  )

  if (!filter) {
    tableSettings.value.defaultQuickFilter = null
    return
  }

  updateFilters({ ...filter.values })
}

const saveSettings = () => {
  try {
    localStorage.setItem(settingsKey, JSON.stringify(tableSettings.value))
  } catch {
    // Ошибка хранения не должна ломать таблицу
  }
}

const updateQuickFilters = (value) => {
  tableSettings.value.quickFilters = value
}

const updateDefaultQuickFilter = (value) => {
  tableSettings.value.defaultQuickFilter = value
}

const updateColumns = (value) => {
  tableSettings.value.columns = {
    order: value.map(col => col.key),
    hidden: value.filter(col => !col.locked && !col.visible).map(col => col.key),
  }
}

const resetFilter = async () => {
  emit('update:filters', {})
  emit('update:sort', {})
  localStorage.removeItem(`snd-table-sort:${props.id}`)
}

const resetQuickFilter = async () => {
  tableSettings.value.quickFilters = []
  tableSettings.value.defaultQuickFilter = null
}

const resetSettings = async () => {
  tableSettings.value.columns = {
    order: [],
    hidden: [],
  }
}

watch(() => props.items.length, async () => {
  if (!props.items.length) {
    selected.value = []
    return
  }
  await initTable()
})

watch(() => [props.sort?.key, props.sort?.type, props.pagination?.page,], () => {
  selected.value = []
})

onMounted(async () => {
  loadSettings()

  await nextTick()

  applyDefaultQuickFilter()

  await initTable()
})

watch(tableSettings, () => {
  saveSettings()
}, { deep: true })

onBeforeUnmount(() => {
  tableWrap.value?.removeEventListener('scroll', syncScroll)
})
</script>

<template>
  <TableFiltersQuick
      v-if="allCount"
      :filters="filters"
      :quick-filters="tableSettings.quickFilters"
      @update:filters="updateFilters"
  />
  <div v-if="allCount" ref="tableWrap" class="table__wrap" :style="wrapStyle">
    <div ref="table" class="table">
      <TableFilters
          :columns="visibleColumns"
          :filters="filters"
          :isBulk="isBulk"
          :isActions="isActions"
          @update:filters="updateFilters"
          @search="(...args) => emit('search', ...args)"/>
      <TableHeader
          ref="header"
          :id="id"
          :columns="visibleColumns"
          :settings-columns="settingsColumns"
          :items="items"
          :table-wrap="tableWrap"
          :table="table"
          :sort="sort"
          :filters="filters"
          :quick-filters="tableSettings.quickFilters"
          :default-quick-filter="tableSettings.defaultQuickFilter"
          :isBulk="isBulk"
          @update:sort="updateSort"
          @update:quickFilters="updateQuickFilters"
          @update:defaultQuickFilter="updateDefaultQuickFilter"
          @update:columns="updateColumns"
          @apply-filter="updateFilters"
          @reset-filter="resetFilter"
          @reset-quick-filter="resetQuickFilter"
          @reset-settings="resetSettings"
          v-model:selected="selected">
        <template #iconHeaderSortDesc>
          <slot name="iconHeaderSortDesc"/>
        </template>
        <template #iconHeaderSortAsc>
          <slot name="iconHeaderSortAsc"/>
        </template>
      </TableHeader>
      <TableItems
          v-if="items.length"
          :columns="visibleColumns"
          :items="items"
          :isBulk="isBulk"
          :isActions="isActions"
          v-model:selected="selected">
        <template v-for="col in columns" :key="col.key" #[`cell-${col.key}`]="slotProps">
          <slot :name="`cell-${col.key}`" v-bind="slotProps"/>
        </template>
        <template #actions="slotProps">
          <slot name="actions" v-bind="slotProps"/>
        </template>
      </TableItems>
      <div v-else class="table__not-found">
        <slot name="notFound">нет записей</slot>
      </div>
      <TableFooter
          ref="footer"
          :pagination="pagination"
          :table-wrap="tableWrap"
          :table="table"
          :bulk="bulk"
          :isBulk="isBulk"
          v-model:selected="selected"
          @update:scroll-left="syncComponentScroll">
        <template #iconPaginationPrev>
          <slot name="iconPaginationPrev"/>
        </template>
        <template #iconPaginationNext>
          <slot name="iconPaginationNext"/>
        </template>
        <template #iconFooterActions>
          <slot name="iconFooterActions"/>
        </template>
      </TableFooter>
    </div>
  </div>
  <div v-else class="table__empty">
    <slot name="empty">нет записей</slot>
  </div>
</template>

<style scoped lang="scss">
.table__wrap {
  overflow-x: auto;
  font-size: 0.933rem;
}
.table {
  width: fit-content;
  min-width: 100%;
  &__not-found {
    background: var(--snd-block);
    border-radius: 8px;
    flex-direction: column;
    align-items: center;
    gap: 30px;
    padding: 20px;
    display: flex;
    margin: 10px 0;
    width: 100%;
  }
  &__empty {
    background: var(--snd-block);
    border-radius: 20px;
    flex-direction: column;
    align-items: flex-start;
    gap: 30px;
    padding: 60px;
    display: flex;
    max-width: 535px;
    h2 {
      margin: 0;
      font-weight: normal;
      font-size: 1.667rem;
    }
    p {
      margin: 0;
      color: var(--snd-text-secondary);
    }
  }
}
</style>