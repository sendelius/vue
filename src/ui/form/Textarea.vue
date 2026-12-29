<script setup>
import {ref, computed} from "vue"

const props = defineProps({
  modelValue: { type: [String, Number], default: '' },
  type: { type: [String, Boolean], default: 'text' },
  label: { type: [String, Boolean], default: '' },
  required: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  error: { type: String, default: '' },
  autocompleteOff: { type: Boolean, default: false },
  hideError: { type: Boolean, default: false },
  placeholder: { type: String, default: ' ' },
  rows: { type: Number, default: 4 },
  resize: { type: String, default: 'vertical' },
})

const emit = defineEmits(['update:modelValue', 'focus', 'blur'])

/** @type {import('vue').Ref<HTMLElement|null>} */
const textarea = ref(null)

const browserError = ref("")
const classes = computed(() => [{
  'textarea-label': props.label,
  'textarea-error': props.error || browserError.value,
}])
const model = computed({
  get: () => props.modelValue,
  set: value => {
    emit("update:modelValue", value)
    browserError.value = ""
  }
})

const validate = () => {
  browserError.value = textarea.value?.validationMessage ?? ""
}

defineExpose({
  focus: () => textarea.value?.focus(),
  blur: () => textarea.value?.blur(),
  setCustomValidity: (message) => {
    textarea.value?.setCustomValidity(message)
  }
})
</script>

<template>
  <div class="textarea" :class="classes">
    <slot name="before"/>
    <textarea
        ref="textarea"
        :type="type"
        v-model="model"
        :placeholder="placeholder"
        :required="required"
        :disabled="disabled"
        :rows="rows"
        @invalid.prevent="validate"
        @input="validate"
        @focus="emit('focus', $event)"
        @blur="emit('blur', $event)"
        :class="`resize__${resize}`"
        :autocomplete="autocompleteOff ? 'off' : null"/>
    <div v-if="label" class="label">{{ label }}</div>
    <div v-if="!hideError && (error || browserError)" class="error">{{ error || browserError }}</div>
    <slot name="after"/>
  </div>
</template>

<style scoped lang="scss">
.textarea {
  position: relative;
  z-index: 1;
  textarea {
    width: 100%;
    background: var(--snd-input);
    border: 2px solid var(--snd-input-border);
    color: var(--snd-text-primary);
    padding: 5px;
    border-radius: 8px;
    outline: none;
    font-size: 0.9231rem;
    z-index: 3;
    position: relative;
    resize: vertical;
    &.resize__horizontal {
      resize: horizontal;
    }
    &.resize__none {
      resize: none;
    }
    &:focus {
      border-color: var(--snd-accent-primary);
    }
    &:disabled {
      opacity: 0.5;
    }
    &[type="number"] {
      -moz-appearance: textfield;
      appearance: textfield;
      &::-webkit-outer-spin-button,
      &::-webkit-inner-spin-button {
        -webkit-appearance: none;
        margin: 0;
      }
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
  &-error {
    input {
      border-color: var(--snd-input-error);
      &:focus {
        border-color: var(--snd-input-error);
      }
    }
  }
  &-label {
    textarea {
      &:focus ~ .label,
      &:not(:placeholder-shown) ~ .label {
        transform: translate(5px) translateY(-12px);
        background: var(--snd-input-label);
        color: var(--snd-text-primary);
        z-index: 5;
        margin: 0;
      }
      &:disabled ~ .label {
        opacity: 0.5;
      }
    }
    .label {
      color: var(--snd-text-secondary);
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
      margin: 10px 0;
      border-radius: 5px;
      z-index: 3;
    }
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