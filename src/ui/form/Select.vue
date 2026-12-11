<script setup>
import {computed, nextTick, ref, watch} from 'vue'

import Dropdown from '../dropdown/Dropdown.vue'

const props = defineProps({
  modelValue: { type: [String, Array], default: '' },
  label: { type: String, default: '' },
  placeholder: { type: String, default: 'Выберите значение' },
  required: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  error: { type: String, default: '' },
  options: { type: Array, default: () => [] },
  searchable: { type: Boolean, default: false },
  searchPlaceholder: { type: String, default: 'Поиск...' },
  multiple: { type: Boolean, default: false },
  maxHeight: { type: Number, default: 320 },
  clearable: { type: Boolean, default: false },
  remote: { type: Boolean, default: false },
})

const emit = defineEmits([
  'update:modelValue',
  'search',
])

const dropdown = ref(null)
const trigger = ref(null)
const searchInput = ref(null)
const nativeSelect = ref(null)

const search = ref('')
const browserError = ref('')
const isOpen = ref(false)

const model = computed({
  get: () => props.modelValue,
  set: value => {
    emit('update:modelValue', value)
    browserError.value = ''
  }
})

// Значение для нативного select и HTML-формы.
const nativeModel = computed({
  get: () => {
    if (props.multiple) {
      return Array.isArray(model.value) ? model.value : []
    }

    return model.value
  },
  set: value => {
    model.value = value
  }
})

const selectedOptions = computed(() => {
  if (props.multiple) {
    const values = Array.isArray(model.value) ? model.value : []

    return props.options.filter(option => values.includes(option.value))
  }

  const option = props.options.find(option => option.value === model.value)

  return option ? [option] : []
})

const selectedValue = computed(() => {
  return selectedOptions.value.map(option => option.title).join(', ')
})

const filteredOptions = computed(() => {
  if (props.remote) return props.options

  const query = search.value.trim().toLocaleLowerCase()

  if (!query) return props.options

  return props.options.filter(option =>
      String(option.title).toLocaleLowerCase().includes(query)
  )
})

const classes = computed(() => [{
  'select-label': props.label,
  'select-error': props.error || browserError.value,
  'select-disabled': props.disabled,
  'select-multiple': props.multiple,
}])

function isSelected(option) {
  if (props.multiple) {
    return Array.isArray(model.value) &&
        model.value.includes(option.value)
  }

  return model.value === option.value
}

function selectOption(option, close) {
  if (option.disabled) return

  if (props.multiple) {
    const values = Array.isArray(model.value)
        ? [...model.value]
        : []

    const index = values.indexOf(option.value)

    if (index === -1) {
      values.push(option.value)
    } else {
      values.splice(index, 1)
    }

    model.value = values
    return
  }

  model.value = option.value
  search.value = ''
  close?.()
}

async function handleOpen(value) {
  isOpen.value = value

  if (value && props.searchable) {
    await nextTick()
    searchInput.value?.focus()
  } else if (!value) {
    search.value = ''
  }
}

function validate() {
  const empty = props.multiple
      ? !Array.isArray(model.value) || model.value.length === 0
      : model.value === '' || model.value === null || model.value === undefined

  browserError.value = props.required && empty
      ? 'Выберите значение'
      : ''
}

function handleInvalid() {
  validate()
  trigger.value?.focus()
}

function handleKeydown(event, option, close) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    selectOption(option, close)
  }
}

function clearSelection(close) {
  model.value = props.multiple ? [] : ''
  search.value = ''
  close?.()
}

watch(search, value => {
  emit('search', value)
})

defineExpose({
  focus: () => trigger.value?.focus(),
  blur: () => trigger.value?.blur(),
  open: () => dropdown.value?.open(),
  close: () => dropdown.value?.close(),
  validate,
})
</script>

<template>
  <div class="select" :class="classes">
    <slot name="before"/>

    <Dropdown
        ref="dropdown"
        class="select__dropdown"
        :disabled="disabled"
        :max-height="maxHeight"
        :match-width="true"
        @open="handleOpen(true)"
        @close="handleOpen(false)"
    >
      <template #trigger>
        <button
            ref="trigger"
            type="button"
            class="select__trigger"
            :disabled="disabled"
            role="combobox"
            :aria-expanded="isOpen"
            aria-haspopup="listbox"
            :aria-required="required"
            :aria-invalid="!!(error || browserError)"
        >
          <span
              class="select__value"
              :class="{ 'select__placeholder': !selectedOptions.length }"
          >
            {{ selectedValue || placeholder }}
          </span>

          <svg
              class="select__arrow"
              :class="{ 'select__arrow--open': isOpen }"
              viewBox="0 0 24 24"
              fill="none"
          >
            <path
                d="M6 9L12 15L18 9"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
            />
          </svg>
        </button>
      </template>

      <template #default="{ close }">
        <div class="select__content" @click.stop>
          <div v-if="searchable" class="select__search">
            <input
                ref="searchInput"
                v-model="search"
                type="text"
                :placeholder="searchPlaceholder"
                @keydown.esc="close"
            />
          </div>

          <div
              class="select__options"
              role="listbox"
              :aria-multiselectable="multiple"
          >
            <div
                v-if="clearable"
                class="select__option select__option--clear"
                @click="clearSelection(close)"
            >
              Все
            </div>
            <div
                v-for="option in filteredOptions"
                :key="option.value"
                class="select__option"
                :class="{
                'select__option--selected': isSelected(option),
                'select__option--disabled': option.disabled
              }"
                role="option"
                :aria-selected="isSelected(option)"
                :aria-disabled="!!option.disabled"
                tabindex="0"
                @click="selectOption(option, close)"
                @keydown="handleKeydown($event, option, close)"
            >
              <input
                  v-if="multiple"
                  class="select__checkbox"
                  type="checkbox"
                  :checked="isSelected(option)"
                  :disabled="option.disabled"
                  :aria-label="option.title"
                  tabindex="-1"
                  @click.stop="selectOption(option, close)"
              />

              <span class="select__option-title">
                <slot
                    name="option"
                    :option="option"
                    :selected="isSelected(option)"
                >
                  {{ option.title }}
                </slot>
              </span>
            </div>

            <div
                v-if="search.trim() && !filteredOptions.length"
                class="select__empty"
            >
              Ничего не найдено
            </div>
          </div>
        </div>
      </template>
    </Dropdown>

    <!-- Нативный select для HTML-форм и required -->
    <select
        ref="nativeSelect"
        v-model="nativeModel"
        class="select__native"
        :multiple="multiple"
        :required="required"
        :disabled="disabled"
        :name="$attrs.name"
        tabindex="-1"
        aria-hidden="true"
        @invalid.prevent="handleInvalid"
        @change="validate"
    >
      <option v-if="!multiple" value="">
        Выберите значение
      </option>

      <option
          v-for="option in options"
          :key="option.value"
          :value="option.value"
          :disabled="option.disabled"
      >
        {{ option.title }}
      </option>
    </select>

    <div v-if="label" class="label">
      {{ label }}
    </div>

    <div v-if="error || browserError" class="error">
      {{ error || browserError }}
    </div>

    <slot name="after"/>
  </div>
</template>

<style scoped lang="scss">
.select {
  --snd-select-height: var(--snd-input-height);
  position: relative;
  &__dropdown {
    display: block;
    width: 100%;
  }

  &__trigger {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    width: 100%;
    height: var(--snd-select-height);
    padding: 0 10px;
    cursor: pointer;
    background: var(--snd-input);
    border: 2px solid var(--snd-input-border);
    border-radius: 8px;
    color: var(--snd-text-primary);
    font: inherit;
    font-size: 0.9231rem;
    text-align: left;
    outline: none;

    &:focus-visible {
      border-color: var(--snd-accent-primary);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  &__value {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  &__placeholder {
    opacity: 0.6;
  }

  &__arrow {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    transition: transform .15s ease;

    &--open {
      transform: rotate(180deg);
    }
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  &__search {
    position: sticky;
    top: 0;
    padding-bottom: 6px;
    background: var(--snd-dropdown);
    z-index: 1;

    input {
      width: 100%;
      height: 36px;
      padding: 0 9px;
      border: 1px solid var(--snd-input-border);
      border-radius: 6px;
      outline: none;
      background: var(--snd-input);
      color: var(--snd-text-primary);
      font: inherit;
      font-size: 0.9231rem;

      &:focus {
        border-color: var(--snd-accent-primary);
      }
    }
  }

  &__options {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  &__option {
    display: flex;
    align-items: center;
    gap: 9px;
    width: 100%;
    padding: 8px 10px;
    border-radius: 5px;
    color: var(--snd-text-primary);
    font-size: 0.9231rem;
    cursor: pointer;
    outline: none;

    &:hover:not(.select__option--disabled),
    &:focus-visible {
      background: var(--snd-input);
    }

    &--selected {
      background: var(--snd-input);
    }

    &--disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
  }

  &__checkbox {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    margin: 0;
    accent-color: var(--snd-accent-primary);
    cursor: inherit;
  }

  &__option-title {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &__empty {
    color: var(--snd-text-secondary);
    text-align: left;
    font-size: 0.8rem;
    padding: 8px 10px;
  }
  &__native {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  &-error {
    .select__trigger {
      border-color: var(--snd-input-error);

      &:focus-visible {
        border-color: var(--snd-input-error);
      }
    }
  }

  &-label {
    .label {
      pointer-events: none;
      align-items: center;
      padding: 0 5px;
      font-size: 0.9231rem;
      transition: all .5s;
      display: flex;
      position: absolute;
      top: 0;
      left: 2px;
      height: 21px;
      border-radius: 5px;
      transform: translate(5px) translateY(-12px);
      background: var(--snd-input-label);
      color: var(--snd-text-primary);
      z-index: 2;
      margin: 0;
    }
  }

  &-disabled .label {
    opacity: 0.5;
  }

  &__option--clear {
    color: var(--snd-text-secondary);
    border-bottom: 1px solid var(--snd-input-border);
    border-radius: 0;
    margin-bottom: 4px;
  }

  .error {
    color: var(--snd-input-error);
    text-align: left;
    padding: 0 7px;
    font-size: 0.8461rem;
    line-height: 1rem;
  }
}
</style>
