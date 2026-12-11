<script setup>
import {nextTick, onBeforeUnmount, onMounted, ref} from 'vue'
import Checkbox from "../form/Checkbox.vue"
import Btn from "../btn/Btn.vue"
import Dropdown from "../dropdown/Dropdown.vue"
import TableSettings from "./TableSettings.vue"

const props = defineProps({
  id: { type: String, required: true },
  columns: { type: Array, required: true },
  items: { type: Array, required: true },
  selected: { type: Array, required: true },
  tableWrap: { type: Object, required: true },
  table: { type: Object, required: true },
  sort: { type: Object, default: {} },
  isBulk: { type: Boolean, default: false },
  settingsColumns: { type: Array, default: () => [] },
  filters: { type: Object, default: () => ({}) },
  quickFilters: { type: Array, default: () => [] },
  defaultQuickFilter: { type: [String, null], default: null },
})

const emit = defineEmits([
  'update:selected',
  'update:sort',
  'update:quickFilters',
  'update:defaultQuickFilter',
  'update:columns',
  'apply-filter',
  'reset-filter',
  'reset-quick-filter',
  'reset-settings',
])

/** @type {import('vue').Ref<HTMLElement|null>} */
const header = ref(null)

const isFixed = ref(false)
const style = ref({})
const placeholderStyle = ref({})
const innerStyle = ref({})
const actionsStyle = ref({})
const bulkStyle = ref({})
const placeholder = ref(null)

const storageKey = `snd-table-sort:${props.id}`

const bulkCheckAll = (event) => {
  if (!event.target) return
  emit('update:selected', event.target.checked ? props.items.map(item => item.id) : [])
}

const getSortableColumn = (key) => {
  return props.columns.find(
      col => col.key === key && col.sortable
  )
}

const loadSort = () => {
  try {
    const saved = localStorage.getItem(storageKey)
    if (!saved) return
    const sort = JSON.parse(saved)
    if (!sort?.key || !['asc', 'desc'].includes(sort.type)) {
      return
    }
    if (!getSortableColumn(sort.key)) {
      return
    }
    emit('update:sort', sort)
  } catch {
  }
}

const sort = (columnKey) => {
  if (!getSortableColumn(columnKey)) return
  const sort = {
    key: columnKey,
    type: props.sort?.key === columnKey && props.sort?.type === 'asc' ? 'desc' : 'asc',
  }
  localStorage.setItem(storageKey, JSON.stringify(sort))
  emit('update:sort', sort)
}

const fixed = () => {
  if (!header.value || !placeholder.value) return
  const headerTop = isFixed.value ? placeholder.value.getBoundingClientRect().top : header.value.getBoundingClientRect().top
  if (headerTop <= 0) {
    if (!isFixed.value) {
      isFixed.value = true
      placeholderStyle.value = {
        height: `${header.value.offsetHeight}px`,
        display: 'block',
      }
    }
  } else {
    if (isFixed.value) {
      isFixed.value = false
      style.value = {}
      placeholderStyle.value = { display: 'none' }
      innerStyle.value = { transform: 'none' }
      actionsStyle.value = {}
      bulkStyle.value = {}
    }
  }
}

const position = () => {
  if (!props.tableWrap || !props.table || !isFixed.value) return
  const wrap = props.tableWrap
  const table = props.table
  const rect = wrap.getBoundingClientRect()
  style.value = {
    width: `${wrap.clientWidth}px`,
    left: `${rect.left}px`,
    overflow: 'hidden',
  }
  const bulkWidth = table.querySelector('.table-bulk')?.offsetWidth || 0
  innerStyle.value = {
    width: `${table.offsetWidth}px`,
    transform: `translate3d(${bulkWidth - wrap.scrollLeft}px, 0, 0)`,
  }
  const firstBulk = table.querySelector('.table-item .table-bulk')
  const firstActions = table.querySelector('.table-item .table-actions')
  if (firstBulk) {
    const bulkRect = firstBulk.getBoundingClientRect()
    bulkStyle.value = {
      position: 'fixed',
      left: `${bulkRect.left - rect.left + wrap.scrollLeft - bulkWidth}px`,
    }
  }
  if (firstActions) {
    const actionsRect = firstActions.getBoundingClientRect()
    actionsStyle.value = {
      position: 'fixed',
      right: 'auto',
      left: `${actionsRect.left - rect.left + wrap.scrollLeft - bulkWidth}px`,
    }
  }
}

const sync = () => {
  fixed()
  position()
}

defineExpose({
  position,
})

let resizeObserver = null

onMounted(async () => {
  loadSort()
  window.addEventListener('scroll', sync)
  window.addEventListener('resize', sync)
  await nextTick()
  sync()
  requestAnimationFrame(sync)
  resizeObserver = new ResizeObserver(sync)
  if (props.tableWrap) {
    resizeObserver.observe(props.tableWrap)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', sync)
  window.removeEventListener('resize', sync)
  resizeObserver?.disconnect()
})
</script>

<template>
  <div ref="header" class="table-header" :class="{ fixed: isFixed }" :style="style">
    <div class="table-header-inner" :style="innerStyle">
      <div v-if="isBulk" class="table-bulk" :style="bulkStyle">
        <Checkbox :model-value="selected.length === items.length && items.length > 0" @change="bulkCheckAll"/>
      </div>
      <div v-for="col in columns" :key="col.key" :class="{'table-row__grow': col.grow}" :style="{ width: col.width + 'px', minWidth: col.width + 'px', maxWidth: col.width + 'px', sortable: col.sortable }" v-bind="col.label ? { title: col.label } : {}">
        <div class="table-row__sortable" v-if="col.sortable" @click="sort(col.key)">
          <div class="table-row__sortable-title">{{ col.title }}</div>
          <template v-if="props.sort?.key === col.key && props.sort?.type === 'desc'">
            <slot name="iconHeaderSortDesc">
              <svg xmlns="http://www.w3.org/2000/svg"
                   width="16"
                   height="16"
                   viewBox="0 0 24 24"
                   fill="none"
                   stroke="currentColor"
                   stroke-width="2"
                   stroke-linecap="round"
                   stroke-linejoin="round"
                   class="table-header-icon">
                <path d="M4 6l9 0"/>
                <path d="M4 12l7 0"/>
                <path d="M4 18l7 0"/>
                <path d="M15 15l3 3l3 -3"/>
                <path d="M18 6l0 12"/>
              </svg>
            </slot>
          </template>
          <template v-if="props.sort?.key === col.key && props.sort?.type === 'asc'">
            <slot name="iconHeaderSortAsc">
              <svg xmlns="http://www.w3.org/2000/svg"
                   width="16"
                   height="16"
                   viewBox="0 0 24 24"
                   fill="none"
                   stroke="currentColor"
                   stroke-width="2"
                   stroke-linecap="round"
                   stroke-linejoin="round"
                   class="table-header-icon">
                <path d="M4 6l7 0"/>
                <path d="M4 12l7 0"/>
                <path d="M4 18l9 0"/>
                <path d="M15 9l3 -3l3 3"/>
                <path d="M18 6l0 12"/>
              </svg>
            </slot>
          </template>
        </div>
        <template v-else>{{ col.title }}</template>
      </div>
      <div class="table-actions" :style="actionsStyle">
        <Dropdown position="right" max-height="600">
          <template #trigger="slotProps">
            <Btn class="btn-settings" :variant="(slotProps.isOpen) ? 'gray' : 'transparent'" size="small" hover="gray" title="Настройка таблицы" :class="{'isOpen': slotProps.isOpen}">
              <svg v-if="!slotProps.isOpen"
                   xmlns="http://www.w3.org/2000/svg"
                   width="18"
                   height="18"
                   viewBox="0 0 24 24"
                   fill="none"
                   stroke="currentColor"
                   stroke-width="2"
                   stroke-linecap="round"
                   stroke-linejoin="round"
                   class="icon icon-setings icon-stroke">
                <path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065"/>
                <path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/>
              </svg>
              <svg v-else
                   xmlns="http://www.w3.org/2000/svg"
                   width="18"
                   height="18"
                   viewBox="0 0 24 24"
                   fill="none"
                   stroke="currentColor"
                   stroke-width="2"
                   stroke-linecap="round"
                   stroke-linejoin="round"
                   class="icon icon-close icon-stroke">
                <path d="M18 6l-12 12"/>
                <path d="M6 6l12 12"/>
              </svg>
            </Btn>
          </template>
          <TableSettings
              :filters="filters"
              :quick-filters="quickFilters"
              :default-quick-filter="defaultQuickFilter"
              :columns="settingsColumns"
              @update:quick-filters="emit('update:quickFilters', $event)"
              @update:default-quick-filter="emit('update:defaultQuickFilter', $event)"
              @update:columns="emit('update:columns', $event)"
              @apply-filter="emit('apply-filter', $event)"
              @reset-filter="emit('reset-filter')"
              @reset-quick-filter="emit('reset-quick-filter')"
              @reset-settings="emit('reset-settings')"
          />
        </Dropdown>
      </div>
    </div>
  </div>
  <div ref="placeholder" class="table-header-placeholder" :style="placeholderStyle"/>
</template>

<style scoped lang="scss">
.table-header {
  height: 35px;
  min-height: 35px;
  display: flex;
  border-bottom: 4px solid transparent;
  .table-header-icon {
    display: block;
    color: var(--snd-text-secondary);
  }
  .btn-settings {
    color: var(--snd-text-secondary);
    &:hover {
      color: var(--snd-text-primary);
    }
  }
  &.fixed {
    position: fixed;
    top: 0;
    z-index: 3;
    background: var(--snd-background);
    border-bottom: 4px solid var(--snd-table-border-main);
  }
  .table-header-inner {
    height: 35px;
    min-height: 35px;
    display: flex;
    flex: 1 0 auto;
    will-change: transform;
    & > div {
      width: 200px;
      min-width: 200px;
      max-width: 200px;
      display: flex;
      align-items: center;
      font-weight: bold;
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
        height: 35px;
        min-height: 35px;
        position: sticky;
        top: 0;
        z-index: 2;
        background: var(--snd-background);
        flex-shrink: 0;
      }
      &.table-actions {
        box-shadow: -4px 0 4px 0 var(--snd-table-shadow-header);
        width: var(--table-actions-width);
        min-width: var(--table-actions-width);
        max-width: var(--table-actions-width);
        gap: 6px;
        margin-left: auto;
        right: 0;
        .btn-settings:not(.isOpen) {
          visibility: hidden;
        }
      }
      &.table-bulk {
        box-shadow: 4px 0 4px 0 var(--snd-table-shadow-header);
        width: var(--table-bulk-width);
        min-width: var(--table-bulk-width);
        max-width: var(--table-bulk-width);
        padding: 0;
        left: 0;
        .checkbox {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
        }
        * {
          visibility: hidden;
        }
      }
      .table-row__sortable {
        display: flex;
        align-items: center;
        width: 100%;
        .table-row__sortable-title {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: calc(100% - 21px);
        }
        .table-header-icon {
          margin-left: 5px;
        }
        &:hover {
          cursor: pointer;
          color: var(--snd-links-hover);
          .table-header-icon {
            display: block;
          }
        }
      }
    }
  }
  &:hover {
    .table-header-inner {
      & > div {
        &.table-bulk {
          * {
            visibility: visible;
          }
        }
        &.table-actions {
          .btn-settings {
            visibility: visible;
          }
        }
      }
    }
  }
}
.table-header-placeholder {
  height: 35px;
  min-height: 35px;
  display: none;
}
</style>