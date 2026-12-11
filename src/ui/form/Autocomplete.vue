
<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'

import Input from './Input.vue'
import Progress from '../progress/Progress.vue'
import Dropdown from '../dropdown/Dropdown.vue'

const props = defineProps({
  modelValue: { type: [String, Number], default: '' },
  autocomplete: { type: Function, default: null },
  label: { type: [String, Boolean], default: '' },
  error: { type: String, default: '' },
  required: { type: Boolean, default: false },
  minLength: { type: Number, default: 2 },
  delay: { type: Number, default: 300 },
  disabled: { type: Boolean, default: false },
  maxHeight: { type: Number, default: 320 },
})

const emit = defineEmits([
  'update:modelValue',
  'select',
  'focus',
  'blur',
])

const dropdown = ref(null)
const input = ref(null)

const model = ref(props.modelValue)
const items = ref([])
const activeIndex = ref(-1)
const empty = ref(false)
const progress = ref(false)
const loadError = ref(false)

let timer = null
let requestId = 0

const query = () => String(model.value ?? '')

function hide() {
  dropdown.value?.close()

  items.value = []
  empty.value = false
  loadError.value = false
  activeIndex.value = -1
}

async function load() {
  const value = query()

  if (!props.autocomplete || value.length < props.minLength) {
    hide()
    return
  }

  const id = ++requestId

  progress.value = true
  empty.value = false
  loadError.value = false
  activeIndex.value = -1

  dropdown.value?.open()

  try {
    const response = await props.autocomplete(value)

    if (id !== requestId) return

    items.value = response ?? []
    empty.value = items.value.length === 0
    activeIndex.value = items.value.length ? 0 : -1
  } catch {
    if (id !== requestId) return

    items.value = []
    empty.value = false
    loadError.value = true
    activeIndex.value = -1
  } finally {
    if (id === requestId) {
      progress.value = false
    }
  }

  await nextTick()
  dropdown.value?.updatePosition()
}

function schedule() {
  clearTimeout(timer)
  requestId++

  const value = query()

  if (value.length < props.minLength) {
    progress.value = false
    hide()
    return
  }

  timer = setTimeout(load, props.delay)
}

function change(value) {
  model.value = value
  emit('update:modelValue', value)
  schedule()
}

function select(item) {
  requestId++
  clearTimeout(timer)

  hide()
  emit('select', item)
}

function keydown(event) {
  if (!items.value.length) {
    if (event.key === 'Escape') hide()
    return
  }

  switch (event.key) {
    case 'ArrowDown':
      event.preventDefault()
      activeIndex.value = (activeIndex.value + 1) % items.value.length
      break

    case 'ArrowUp':
      event.preventDefault()
      activeIndex.value = activeIndex.value <= 0
          ? items.value.length - 1
          : activeIndex.value - 1
      break

    case 'Enter':
      if (activeIndex.value >= 0) {
        event.preventDefault()
        select(items.value[activeIndex.value])
      }
      break

    case 'Escape':
      event.preventDefault()
      hide()
      break
  }
}

async function focus(event) {
  emit('focus', event)

  if (query().length >= props.minLength) {
    if (!items.value.length) {
      schedule()
    } else {
      dropdown.value?.open()
    }
  }
}

function blur(event) {
  emit('blur', event)
}

watch(() => props.modelValue, value => {
  model.value = value
})

watch(() => props.disabled, value => {
  if (value) {
    requestId++
    clearTimeout(timer)
    progress.value = false
    hide()
  }
})

onBeforeUnmount(() => {
  clearTimeout(timer)
  requestId++
})

defineExpose({
  focus: () => input.value?.focus(),
  blur: () => input.value?.blur(),
  open: () => dropdown.value?.open(),
  close: hide,
})
</script>

<template>
  <Dropdown
      ref="dropdown"
      class="autocomplete"
      manual
      :disabled="disabled"
      :max-height="maxHeight"
      :match-width="true"
  >
    <template #trigger>
      <Input
          ref="input"
          :model-value="model"
          :label="label"
          :error="error"
          :required="required"
          :disabled="disabled"
          autocompleteOff
          @update:model-value="change"
          @focus="focus"
          @blur="blur"
          @keydown="keydown"
      >
        <template #before>
          <slot name="before" />
        </template>

        <template #after>
          <Progress :show="progress" />
        </template>
      </Input>
    </template>

    <template #default>
      <div class="autocomplete__content">
        <div
            v-for="(item, index) in items"
            :key="item.id ?? index"
            class="autocomplete__option"
            :class="{ 'autocomplete__option--active': index === activeIndex }"
            @mousedown.prevent="select(item)"
        >
          <slot :item="item" :index="index" />
        </div>

        <div v-if="empty" class="autocomplete__empty">
          <slot name="empty">
            Ничего не найдено
          </slot>
        </div>

        <div v-if="loadError" class="autocomplete__empty">
          <slot name="error">
            Не удалось загрузить данные
          </slot>
        </div>

        <div v-if="progress && !items.length" class="autocomplete__loading">
          Загрузка...
        </div>
      </div>
    </template>
  </Dropdown>
</template>

<style scoped lang="scss">
.autocomplete {
  display: block;
  width: 100%;

  :deep(.dropdown__trigger) {
    display: block;
    width: 100%;
  }

  :deep(.input) {
    input {
      padding-right: 30px;
    }
  }

  :deep(.progress) {
    position: absolute;
    top: 13px;
    right: 10px;
    z-index: 3;
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  &__option {
    padding: 3px 5px;
    display: flex;
    flex-direction: column;
    line-height: 1.1538rem;
    font-weight: 600;
    color: var(--snd-text-primary);
    border-radius: 5px;
    cursor: pointer;

    :deep(small) {
      font-size: 0.8461rem;
      font-weight: normal;
      color: var(--autocomplete-small-color);
    }

    &--active,
    &:hover {
      background: var(--snd-accent-primary);
      color: var(--snd-text-white);

      :deep(small) {
        color: var(--autocomplete-small-hover-color);
      }
    }
  }

  &__empty,
  &__loading {
    padding: 8px 5px;
    color: var(--snd-text-secondary);
    font-weight: normal;
  }
}
</style>
