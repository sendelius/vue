<script setup>
import {onBeforeUnmount, onMounted, useSlots} from 'vue'
import Btn from "../btn/Btn.vue"

const slots = useSlots()
const props = defineProps({
  content: { type: String, default: '' },
  cancelAction: { type: Boolean, default: false },
  cancelText: { type: String, default: 'Отменить' },
  cancelVariant: { type: String, default: 'gray', validator: value => ['outline', 'gray', 'red', 'green'].includes(value) },
})

const emit = defineEmits(['confirm', 'cancel'])

const onKeydown = (event) => {
  if (event.key === 'Enter') {
    event.preventDefault()
    event.stopPropagation()
    event.stopImmediatePropagation()
    emit('confirm')
  }
}

onMounted(() => {
  if (props.cancelAction) document.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  if (props.cancelAction) document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div class="notice">
    <div class="notice-item">
      <div class="notice-icon">
        <slot name="icon">
          <svg xmlns="http://www.w3.org/2000/svg"
               width="24"
               height="24"
               viewBox="0 0 24 24"
               fill="none"
               stroke="currentColor"
               stroke-width="2"
               stroke-linecap="round"
               stroke-linejoin="round"
               class="icon icon-notice icon-stroke">
            <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />
            <path d="M12 8v4" />
            <path d="M12 16h.01" />
          </svg>
        </slot>
      </div>
      <div class="notice-text" v-if="content" v-html="content"></div>
      <div class="notice-text" v-else-if="!!slots['content']">
        <slot name="content"></slot>
      </div>
    </div>
    <div class="notice-actions" v-if="cancelAction">
      <Btn :variant="cancelVariant" @click="emit('cancel')">{{ cancelText }}</Btn>
    </div>
  </div>
</template>

<style scoped lang="scss">
.notice {
  &-item {
    display: flex;
    align-items: center;
    gap: 10px;
    background: var(--snd-notice-bg);
    padding: 10px;
    border-left: 3px solid var(--snd-notice-bluelight);
    border-radius: 8px;
    .notice-icon svg {
      color: var(--snd-notice-bluelight);
    }
    .notice-text {
      color: var(--snd-text-primary);
      font-size: 0.933rem;
      font-weight: normal;
      line-height: 1.1846rem;
    }
  }
  &-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 10px;
  }
}
</style>