<script setup>
import {nextTick, onBeforeUnmount, onMounted, ref, computed, watch} from 'vue'

import Select from "../form/Select.vue"
import TablePagination from "./TablePagination.vue"

const props = defineProps({
  columns: { type: Array, required: true },
  items: { type: Array, required: true },
  pagination: { type: Object, default: {} },
  bulk: { type: Boolean, default: false },
  actions: { type: Boolean, default: false },
  selected: { type: Array, required: true },
  tableWrap: { type: Object, required: true },
  table: { type: Object, required: true },
  navigate: { type: Function, default: null },
  bulkActions: { type: Array, default: [] },
})

const emit = defineEmits(['update:scroll-left', 'update:selected'])

/** @type {import('vue').Ref<HTMLElement|null>} */
const footer = ref(null)
/** @type {import('vue').Ref<HTMLElement|null>} */
const footerScroll = ref(null)

const isFixed = ref(false)
const style = ref({})
const placeholderStyle = ref({})
const scrollContentStyle = ref({})
const selectedBulkOption = ref(null)
const bulkOptions = computed(() => [
  { title: 'Действие с выбранными', value: null },
  ...props.bulkActions,
])
const pageRange = computed(() => {
  const { total, page, per_page, last } = props.pagination
  if (!total || !last || !per_page) {
    return { from: 0, to: 0 }
  }
  const currentPage = Math.min(
      Math.max(Math.trunc(Number(page) || 1), 1),
      last
  )
  return {
    from: (currentPage - 1) * per_page + 1,
    to: Math.min(currentPage * per_page, total),
  }
})
const from = computed(() => pageRange.value.from)
const to = computed(() => pageRange.value.to)

const fixed = () => {
  if (!footer.value || !props.tableWrap) return

  const rect = props.tableWrap.getBoundingClientRect()
  const footerHeight = footer.value.offsetHeight
  const viewportHeight = window.innerHeight
  const tableBottom = rect.bottom
  const tableTop = rect.top

  if (tableBottom > viewportHeight && tableTop < viewportHeight - footerHeight) {
    if (!isFixed.value) {
      isFixed.value = true
      placeholderStyle.value = {
        height: `${footerHeight}px`,
        display: 'block',
      }
    }
  } else {
    isFixed.value = false
    style.value = {}
    placeholderStyle.value = {
      display: 'none',
    }
  }
}

const position = () => {
  if (!isFixed.value || !props.tableWrap || !props.table) return
  const rect = props.tableWrap.getBoundingClientRect()
  style.value = {
    width: `${props.tableWrap.clientWidth}px`,
    left: `${rect.left}px`,
    overflow: 'hidden',
  }
  scrollContentStyle.value = {
    width: `${props.table.offsetWidth}px`,
  }
}

const sync = () => {
  fixed()
  position()
}

const syncComponentScroll = () => {
  if (!footerScroll.value) return

  emit('update:scroll-left', footerScroll.value.scrollLeft)
}

const syncScroll = (scrollLeft) => {
  if (!footerScroll.value) return

  if (footerScroll.value.scrollLeft !== scrollLeft) {
    footerScroll.value.scrollLeft = scrollLeft
  }
}

defineExpose({
  syncScroll,
})

watch(selectedBulkOption, async (value) => {
  if (!value) return

  const option = props.bulkActions.find(item => item.value === value)

  try {
    if (typeof option?.action === 'function') {
      await option.action([...props.selected])
      emit('update:selected', [])
    }
  } finally {
    selectedBulkOption.value = null
  }
})

let resizeObserver = null

onMounted(async () => {
  window.addEventListener('scroll', sync)
  window.addEventListener('resize', sync)
  footerScroll.value?.addEventListener('scroll', syncComponentScroll)

  await nextTick()
  sync()

  requestAnimationFrame(() => {
    sync()
  })

  // синхронизации при ресайзе таблицы
  resizeObserver = new ResizeObserver(() => {
    sync()
  })
  if (props.tableWrap) {
    resizeObserver.observe(props.tableWrap)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', sync)
  window.removeEventListener('resize', sync)
  footerScroll.value?.removeEventListener('scroll', syncComponentScroll)
  resizeObserver?.disconnect()
})
</script>

<template>
  <div ref="footer" class="table-footer" :class="{ fixed: isFixed }" :style="style">
    <div v-if="bulk && selected.length" class="table-footer-actions__left">
      <slot name="iconFooterActions">
        <svg xmlns="http://www.w3.org/2000/svg"
             width="24"
             height="24"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="2"
             stroke-linecap="round"
             stroke-linejoin="round"
             class="table-footer-icon">
          <path d="M6 6v6a3 3 0 0 0 3 3h10l-4 -4m0 8l4 -4"/>
        </svg>
      </slot>
      <Select v-model="selectedBulkOption" :options="bulkOptions"/>
    </div>
    <div v-if="(pagination && pagination.last>1) || pagination.total" class="table-footer-actions__right">
      <div class="table-footer-info" v-if="pagination.total">
        {{ from }}–{{ to }} из <strong>{{ pagination.total }}</strong>
      </div>
      <TablePagination v-if="pagination && pagination.last>1" :pagination="pagination" :navigate="navigate">
        <template #iconPaginationPrev>
          <slot name="iconPaginationPrev"/>
        </template>
        <template #iconPaginationNext>
          <slot name="iconPaginationNext"/>
        </template>
      </TablePagination>
    </div>
    <div ref="footerScroll" class="table-footer-scroll">
      <div class="table-footer-scroll-content" :style="scrollContentStyle"/>
    </div>
  </div>
  <div class="table-footer-placeholder" :style="placeholderStyle"/>
</template>

<style scoped lang="scss">
.table-footer {
  background: var(--snd-background);
  position: relative;
  display: flex;
  flex-wrap: wrap;
  width: 100%;
  border-left: 4px solid transparent;
  border-right: 4px solid transparent;
  border-top: 4px solid transparent;
  :deep(.input) {
    --snd-input-height: 30px;
  }
  :deep(.select) {
    --snd-select-height: 30px;
  }
  .table-footer-icon {
    display: block;
    color: var(--snd-text-primary);
  }
  .table-footer-actions__left,
  .table-footer-actions__right {
    height: 42px;
    position: sticky;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .table-footer-actions__left {
    left: 4px;
    .table-footer-icon {
      margin-left: 9px;
    }
  }
  .table-footer-actions__right {
    right: 4px;
    margin-left: auto;
    justify-content: flex-end;
    color: var(--snd-text-secondary);
    gap: 20px;
    strong {
      color: var(--snd-text-primary);
    }
  }
  .table-footer-scroll {
    width: calc(100% + 8px);
    margin: 0 -4px;
    height: 10px;
    overflow-x: auto;
    overflow-y: hidden;
    display: block;
    visibility: hidden;
    .table-footer-scroll-content {
      height: 1px;
    }
  }
  &.fixed {
    z-index: 3;
    position: fixed;
    bottom: 0;
    border-top: 4px solid var(--snd-table-border-main);
    .table-footer-scroll {
      visibility: visible;
    }
    .table-footer-actions__left {
      left: 0;
    }
    .table-footer-actions__right {
      right: 0;
    }
  }
}
.table-footer-placeholder {
  height: 35px;
  display: none;
}
</style>