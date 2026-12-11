<script setup>
import {ref, onMounted, onBeforeUnmount} from "vue"
import Checkbox from "../form/Checkbox.vue"

const props = defineProps({
  columns: { type: Array, required: true },
  items: { type: Array, required: true },
  selected: { type: Array, required: true },
  isBulk: { type: Boolean, default: false },
  isActions: { type: Boolean, default: false },
})

const emit = defineEmits(['update:selected'])

const selecting = ref(false)
const selectValue = ref(false)
const dragged = ref(false)
const startItem = ref(null)

const cellValue = (col, item) => {
  if (typeof col.format === 'function') return col.format(item[col.key], item)
  return item[col.key]
}

const startSelection = (item) => {
  selecting.value = true
  dragged.value = false
  startItem.value = item
  selectValue.value = !props.selected.includes(item.id)
}

const updateSelection = (item) => {
  if (!selecting.value) return
  dragged.value = true
  const selected = new Set(props.selected)
  if (startItem.value) {
    if (selectValue.value) {
      selected.add(startItem.value.id)
    } else {
      selected.delete(startItem.value.id)
    }
  }
  if (selectValue.value) {
    selected.add(item.id)
  } else {
    selected.delete(item.id)
  }
  emit('update:selected', [...selected])
  startItem.value = null
}

const stopSelection = () => {
  selecting.value = false
  startItem.value = null
}

const handleMouseEnter = (item) => {
  if (!selecting.value) return
  updateSelection(item)
}

const handleClick = (event) => {
  if (dragged.value) {
    event.preventDefault()
    event.stopPropagation()
  }
}

onMounted(() => {
  window.addEventListener('mouseup', stopSelection)
})

onBeforeUnmount(() => {
  window.removeEventListener('mouseup', stopSelection)
})
</script>

<template>
  <div class="table-items">
    <div v-for="(item, index) in items" :key="index" class="table-item" :class="{'table-item__selected': selected.includes(item.id)}">
      <div v-if="isBulk" class="table-bulk" @mousedown="startSelection(item)" @mouseenter="handleMouseEnter(item)" @click="handleClick">
        <Checkbox :model-value="selected" :value="item.id" @update:model-value="emit('update:selected', $event)"/>
      </div>
      <div v-for="col in columns" :key="col.key" :class="{'table-row__grow': col.grow}" :style="{ width: col.width + 'px', minWidth: col.width + 'px', maxWidth: col.width + 'px' }">
        <slot :name="`cell-${col.key}`" :item="item" :value="item[col.key]">
          {{ cellValue(col, item) }}
        </slot>
      </div>
      <div v-if="isActions" class="table-actions">
        <slot name="actions" :item="item"/>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.table-items {
  border-top: 4px solid var(--snd-table-border-main);
  border-bottom: 4px solid var(--snd-table-border-main);
  border-radius: 10px;
  background: var(--snd-block);
}
.table-item {
  min-height: 35px;
  display: flex;
  border-bottom: 1px solid var(--snd-table-border);
  align-items: stretch;
  & > div {
    width: 200px;
    min-width: 200px;
    max-width: 200px;
    display: flex;
    align-items: center;
    padding: 4px 10px;
    line-height: 1.0769rem;
    word-break: break-word;
    height: auto;
    min-height: 35px;
    &:first-child {
      border-left: 4px solid var(--snd-table-border-main);
    }
    &:last-child {
      border-right: 4px solid var(--snd-table-border-main);
    }
    &.table-row__grow {
      flex-grow: 1;
    }
    &.table-bulk,
    &.table-actions {
      position: sticky;
      top: 0;
      z-index: 2;
      background: var(--snd-block);
      flex-shrink: 0;
      * {
        visibility: hidden;
      }
    }
    &.table-actions {
      box-shadow: -10px 0 10px -6px var(--snd-table-shadow-items);
      width: var(--table-actions-width);
      min-width: var(--table-actions-width);
      max-width: var(--table-actions-width);
      gap: 6px;
      margin-left: auto;
      right: 0;
    }
    &.table-bulk {
      box-shadow: 10px 0 10px -6px var(--snd-table-shadow-items);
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
    }
  }
  &:first-child {
    border-radius: 10px 10px 0 0;
    margin-top: -4px;
    & > div {
      border-top: 4px solid var(--snd-table-border-main);
      &:first-child {
        border-top-left-radius: 10px;
        overflow: hidden;
      }
      &:last-child {
        border-top-right-radius: 10px;
        overflow: hidden;
      }
    }
  }
  &:last-child {
    border-radius: 0 0 10px 10px;
    margin-bottom: -4px;
    border-bottom: none;
    & > div {
      border-bottom: 4px solid var(--snd-table-border-main);
      &:first-child {
        border-bottom-left-radius: 10px;
        overflow: hidden;
      }
      &:last-child {
        border-bottom-right-radius: 10px;
        overflow: hidden;
      }
    }
  }
  &:hover {
    background: var(--snd-table-items-hover);
    .table-actions {
      box-shadow: -4px 0 4px 0 var(--snd-shadow-primary);
      background: var(--snd-table-items-hover);
      * {
        visibility: visible;
      }
    }
    .table-bulk {
      box-shadow: 4px 0 4px 0 var(--snd-shadow-primary);
      background: var(--snd-table-items-hover);
      * {
        visibility: visible;
      }
    }
  }
  &.table-item__selected {
    background: var(--snd-table-items-hover);
    .table-actions {
      box-shadow: -4px 0 4px 0 var(--snd-shadow-primary);
      background: var(--snd-table-items-hover);
    }
    .table-bulk {
      box-shadow: 4px 0 4px 0 var(--snd-shadow-primary);
      background: var(--snd-table-items-hover);
      * {
        visibility: visible;
      }
    }
  }
}
</style>