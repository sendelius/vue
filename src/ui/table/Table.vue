<script setup>
import {nextTick, onBeforeUnmount, onMounted, ref, watch} from 'vue'

import TableFilters from "./TableFilters.vue"
import TableFiltersQuick from "./TableFiltersQuick.vue"
import TableFooter from "./TableFooter.vue"
import TableHeader from "./TableHeader.vue"
import TableItems from "./TableItems.vue"

const props = defineProps({
  tableId: { type: String, required: true },
  columns: { type: Array, required: true },
  items: { type: Array, required: true },
  allCount: { type: Number, default: 0 },
  pagination: { type: Object, default: {} },
  bulk: { type: Boolean, default: false },
  actions: { type: Boolean, default: false },
  bulkActions: { type: Array, default: () => [] },
  sort: { type: Object, default: {} },
  textEmpty: { type: String, default: 'нет записей' },
  navigate: { type: Function, default: null },
  bulkWidth: { type: [Number, String], default: 30 },
  actionsWidth: { type: [Number, String], default: 100 },
  filters: { type: Object, default: () => ({}) },
  filtersConfig: { type: Array, default: () => [] },
})

const emit = defineEmits(['update:sort', 'update:filters'])

/** @type {import('vue').Ref<HTMLElement|null>} */
const tableWrap = ref(null)
/** @type {import('vue').Ref<HTMLElement|null>} */
const table = ref(null)
/** @type {import('vue').Ref<HTMLElement|null>} */
const header = ref(null)
/** @type {import('vue').Ref<HTMLElement|null>} */
const footer = ref(null)

const selected = ref([])

const updateFilters = (value) => {
  emit('update:filters', value)
}

const syncScroll = () => {
  if (!tableWrap.value) return
  const scrollLeft = tableWrap.value.scrollLeft
  header.value?.syncScroll(scrollLeft)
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
  await initTable()
})

onBeforeUnmount(() => {
  tableWrap.value?.removeEventListener('scroll', syncScroll)
})
</script>

<template>
  <TableFiltersQuick
      :table-id="tableId"
      :filters="filters"
      :filters-config="filtersConfig"
      @update:filters="updateFilters"
  />
  <div v-if="allCount" ref="tableWrap" class="table-wrap" :style="{ '--table-bulk-width': `${bulkWidth}px`, '--table-actions-width': `${actionsWidth}px` }">
    <div ref="table" class="table">
      <TableFilters
          :columns="columns"
          :bulk="bulk"
          :actions="actions"
          :filters="filters"
          @update:filters="updateFilters"
      />
      <TableHeader
          ref="header"
          :table-id="tableId"
          :columns="columns"
          :items="items"
          :bulk="bulk"
          :actions="actions"
          :table-wrap="tableWrap"
          :table="table"
          :sort="sort"
          @update:sort="updateSort"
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
          :columns="columns"
          :items="items"
          :bulk="bulk"
          :actions="actions"
          v-model:selected="selected">
        <template v-for="col in columns" :key="col.key" #[`cell-${col.key}`]="slotProps">
          <slot :name="`cell-${col.key}`" v-bind="slotProps"/>
        </template>
        <template #actions="slotProps">
          <slot name="actions" v-bind="slotProps"/>
        </template>
      </TableItems>
      <div v-else class="table-empty">{{ textEmpty }}</div>
      <TableFooter
          ref="footer"
          :columns="columns"
          :items="items"
          :pagination="pagination"
          :bulk="bulk"
          :actions="actions"
          :bulk-actions="bulkActions"
          :table-wrap="tableWrap"
          :table="table"
          :navigate="navigate"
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
  <div v-else class="table-empty">{{ textEmpty }}</div>
</template>

<style scoped lang="scss">
.table-wrap {
  overflow-x: auto;
  font-size: 0.933rem;
  .table {
    width: fit-content;
    min-width: 100%;
  }
}
</style>