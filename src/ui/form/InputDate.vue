<script setup>
import {ref, computed, watch, onMounted} from "vue"

import {VueDatePicker} from '@vuepic/vue-datepicker'
import '@vuepic/vue-datepicker/dist/main.css'
import {ru} from "date-fns/locale"
import Btn from "../btn/Btn.vue"

const props = defineProps({
  modelValue: { type: String, default: '' },
  label: { type: String, default: '' },
  required: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  error: { type: String, default: '' },
  timePicker: { type: Boolean, default: false },
  range: { type: Boolean, default: false },
  classMenu: { type: String, default: '' },
  placeholder: { type: String, default: ' ' },
})

const emit = defineEmits(['update:modelValue', 'focus', 'blur'])

/** @type {import('vue').Ref<HTMLElement|null>} */
const input = ref(null)

const classes = computed(() => [{
  'input-label': props.label,
  'input-error': props.error,
  'input-required': props.required,
  'input-disabled': props.disabled,
}])
const textEmpty = ref(false)
const textChanged = ref(false)
const theme = ref('light')

const toLocalISOString = date => {
  const offset = date.getTimezoneOffset()
  const local = new Date(date.getTime() - offset * 60000)

  return local.toISOString().slice(0, 19)
}

const parseDate = value => {
  if (!value) return null
  return new Date(value)
}

const model = computed({
  get: () => {
    if (!props.modelValue) return null
    if (props.range) {
      return props.modelValue.split(' - ').map(parseDate)
    }
    return parseDate(props.modelValue)
  },
  set: value => {
    textEmpty.value = false
    if (props.range) {
      emit('update:modelValue', Array.isArray(value) && value.length === 2 && value.every(Boolean) ? value.map(toLocalISOString).join(' - ') : '')
      return
    }
    emit('update:modelValue', value ? toLocalISOString(value) : '')
  }
})

const selectDate = () => {
  input.value?.selectDate();
}

const closeMenu = () => {
  input.value?.closeMenu();
}

const handleTextInput = event => {
  textChanged.value = true
  textEmpty.value = !event.text?.trim()
}

const handleModelUpdate = value => {
  textChanged.value = false
  textEmpty.value = !value
}

const handleBlur = (event) => {
  if (props.required && textEmpty.value) {
    console.log('handleBlur', model.value, new Date())
    model.value = new Date()
  }
  emit('blur', event)
}

defineExpose({
  focus: () => input.value?.focus(),
  blur: () => input.value?.blur(),
})

const initialized = ref(false)

watch(() => props.modelValue, value => {
  textEmpty.value = !value
  if (!initialized.value) {
    initialized.value = true
    if (props.required && !value) {
      model.value = new Date()
    }
  }
}, { immediate: true })

onMounted(() => {
  const documentTheme = document.documentElement.getAttribute('data-theme')
  if (documentTheme === 'light' || documentTheme === 'dark') {
    theme.value = document.documentElement.getAttribute('data-theme') || 'light'
  }
})
</script>

<template>
  <div class="input-date" :class="classes">
    <slot name="before"/>
    <VueDatePicker
        ref="input"
        v-model="model"
        :placeholder="placeholder"
        :required="required"
        :disabled="disabled"
        :formats="{ input: (timePicker) ? 'dd.MM.yyyy HH:mm' : 'dd.MM.yyyy' }"
        :time-config="{ enableTimePicker: timePicker }"
        :ui="{ menu: classMenu }"
        :locale="ru"
        :teleport="true"
        :range="range"
        text-input
        :dark="theme==='dark'"
        @update:model-value="handleModelUpdate"
        @text-input="handleTextInput"
        @focus="emit('focus', $event)"
        @blur="handleBlur">
      <template #action-buttons>
        <Btn size="small" @click="selectDate()">Выбрать</Btn>
      </template>
    </VueDatePicker>
    <div v-if="label" class="label">{{ label }}</div>
    <div v-if="error" class="error">{{ error }}</div>
    <slot name="after"/>
  </div>
</template>

<style scoped lang="scss">
.input-date {
  position: relative;
  z-index: 1;
  :deep(.dp--input-icons) {
    padding: 0 6px;
  }
  :deep(input) {
    background: var(--snd-input);
    border: 2px solid var(--snd-input-border);
    width: 100%;
    height: var(--snd-input-height);
    color: var(--snd-text-primary);
    border-radius: 8px;
    outline: none;
    font-size: .8rem;
    padding: 0 26px;
    &:focus {
      border-color: var(--snd-accent-primary);
    }
    &:disabled {
      opacity: 0.5;
    }
    &:-webkit-autofill,
    &:-webkit-autofill:hover,
    &:-webkit-autofill:focus,
    &:-webkit-autofill:active {
      -webkit-box-shadow: 0 0 0 1000px var(--snd-input) inset;
      -webkit-text-fill-color: var(--snd-text-primary);
      transition: background-color 9999s ease-in-out 0s;
    }
  }
  &.input-error {
    :deep(input) {
      border-color: var(--snd-input-error);
      &:focus {
        border-color: var(--snd-input-error);
      }
    }
  }
  &.input-label {
    .label {
      pointer-events: none;
      align-items: center;
      padding: 0 5px;
      font-size: .8rem;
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
      z-index: 3;
      margin: 0;
    }
    &.input-disabled .label {
      opacity: 0.5;
    }
  }
  &.input-required {
    :deep(input) {
      padding: 0 5px 0 26px;
    }
    :deep(.dp--clear-btn) {
      display: none;
    }
  }
  .error {
    color: var(--snd-input-error);
    text-align: left;
    padding: 0 7px;
    font-size: 0.8rem;
    line-height: 0.933rem;
  }
  :global(.dp--input) {
    --dp-border-color-hover: var(--snd-input-border);
  }
  :global(.dp--theme-light),
  :global(.dp--theme-dark) {
    --dp-font-family: var(--snd-font-family), sans-serif;
    --dp-font-size: 0.933rem;
    --dp-preview-font-size: 0.933rem;
    --dp-cell-size: 25px;
    --dp-cell-padding: 2px;
    --dp-menu-min-width: 240px;
    --dp-common-padding: 5px;
    --dp-primary-color: var(--snd-accent-primary);
    --dp-text-color: var(--snd-text-primary);
    --dp-secondary-color: var(--snd-text-secondary);
    --dp-background-color: var(--snd-date-bg);
    --dp-hover-color: var(--snd-date-hover);
    --dp-hover-text-color: var(--snd-text-primary);
    --dp-menu-border-color: var(--snd-date-bg);
  }
  :global(.dp--menu-wrapper) {
    z-index: 100600;
  }
  :global(.dp--action-buttons) {
    gap: 5px;
  }
  :global(.dp--action-buttons .btn) {
    font-size: 0.933rem;
    font-weight: 500;
  }
  :global(.dp--menu) {
    border-radius: 8px;
    border-color: transparent;
    filter: drop-shadow(0 0 3px var(--snd-dropdown-shadow));
  }
  :global(.dp--menu:focus){
    border-color: transparent;
  }
  :global(.dp--arrow-top){
    width: 10px;
    height: 10px;
  }
}
</style>