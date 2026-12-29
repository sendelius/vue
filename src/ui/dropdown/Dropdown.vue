<script setup>
import {computed, nextTick, onBeforeUnmount, onMounted, ref, watch} from 'vue'

const props = defineProps({
  position: { type: String, default: 'left', validator: value => ['left', 'right'].includes(value) },
  offset: { type: Number, default: 0 },
  maxHeight: { type: Number, default: 320 },
  matchWidth: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  manual: { type: Boolean, default: false },
})

const emit = defineEmits(['open', 'close'])

const root = ref(null)
const trigger = ref(null)
const content = ref(null)
const isOpen = ref(false)
const position = ref({
  top: 0,
  left: 0,
  width: 0,
  placement: 'bottom',
  maxHeight: props.maxHeight,
  arrowLeft: 0,
})
const instanceId = Symbol('dropdown')
const dropdownEvent = 'snd-dropdown-open'

const contentStyle = computed(() => ({
  position: 'fixed',
  top: `${position.value.top}px`,
  left: `${position.value.left}px`,
  ...(props.matchWidth ? { width: `${position.value.width}px` } : {}),
  maxHeight: `${position.value.maxHeight}px`,
  '--dropdown-arrow-left': `${position.value.arrowLeft}px`,
}))

function toggle(value) {
  if (value && props.disabled) return
  if (value) {
    window.dispatchEvent(new CustomEvent(dropdownEvent, {
      detail: instanceId,
    }))
  }
  isOpen.value = value
}

function handleAnotherOpen(event) {
  if (event.detail !== instanceId) {
    toggle(false)
  }
}

async function updatePosition() {
  if (!root.value || !content.value) return

  const offset = props.offset + 10
  const wrapRect = root.value.getBoundingClientRect()

  // Сначала устанавливаем ширину выпадающего меню.
  if (props.matchWidth && position.value.width !== wrapRect.width) {
    position.value.width = wrapRect.width
    await nextTick()
  }

  if (!content.value) return

  // Теперь измеряем уже с правильной шириной.
  const contentRect = content.value.getBoundingClientRect()

  const viewportHeight = window.innerHeight
  const viewportWidth = window.innerWidth

  const spaceBelow = viewportHeight - wrapRect.bottom - offset
  const spaceAbove = wrapRect.top - offset

  const placement = spaceBelow >= contentRect.height || spaceBelow >= spaceAbove
      ? 'bottom'
      : 'top'

  const availableHeight = placement === 'bottom'
      ? spaceBelow
      : spaceAbove

  const maxHeight = Math.max(0, Math.min(props.maxHeight, availableHeight))
  const height = Math.min(contentRect.height, maxHeight)

  const top = placement === 'bottom'
      ? wrapRect.bottom + offset
      : wrapRect.top - offset - height

  let left = props.position === 'left'
      ? wrapRect.left
      : wrapRect.right - contentRect.width

  left = Math.max(8, Math.min(left, viewportWidth - contentRect.width - 8))

  const arrowLeft = wrapRect.left + wrapRect.width / 2 - left

  position.value = {
    top,
    left,
    width: wrapRect.width,
    placement,
    maxHeight,
    arrowLeft,
  }
}

function handleOutsideClick(event) {
  const path = event.composedPath()
  if (!path.includes(root.value) && !path.includes(content.value)) {
    toggle(false)
  }
}

function handleKeydown(event) {
  if (event.key === 'Escape' && isOpen.value) {
    toggle(false)
  }
}

function handleScroll() {
  if (isOpen.value) updatePosition()
}

defineExpose({
  open: () => toggle(true),
  close: () => toggle(false),
  updatePosition,
})

watch(isOpen, async value => {
  if (value) {
    await nextTick()

    if (!isOpen.value) return

    updatePosition()

    document.addEventListener('click', handleOutsideClick)
    document.addEventListener('keydown', handleKeydown)
    window.addEventListener('resize', handleScroll)
    window.addEventListener('scroll', handleScroll, true)

    emit('open')
  } else {
    document.removeEventListener('click', handleOutsideClick)
    document.removeEventListener('keydown', handleKeydown)
    window.removeEventListener('resize', handleScroll)
    window.removeEventListener('scroll', handleScroll, true)

    emit('close')
  }
}, { immediate: true })

onMounted(() => {
  window.addEventListener(dropdownEvent, handleAnotherOpen)
})

onBeforeUnmount(() => {
  window.removeEventListener(dropdownEvent, handleAnotherOpen)

  document.removeEventListener('click', handleOutsideClick)
  document.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('resize', handleScroll)
  window.removeEventListener('scroll', handleScroll, true)
})
</script>

<template>
  <div ref="root" class="dropdown">
    <div ref="trigger" class="dropdown__trigger" @click.stop="!manual && toggle(!isOpen)">
      <slot name="trigger" :is-open="isOpen"/>
    </div>
    <Teleport to="body">
      <Transition name="dropdown">
        <div v-if="isOpen" ref="content" class="dropdown__content" :class="`dropdown__content--${position.placement}`" :style="contentStyle">
          <div class="dropdown__arrow"></div>
          <div class="dropdown__body">
            <slot :close="() => toggle(false)"/>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style lang="scss">
.dropdown {
  position: relative;
  display: inline-flex;
  &__trigger {
    display: inline-flex;
    width: 100%;
  }
  &__content {
    z-index: 1000;
    overflow: visible;
    position: fixed;
    filter: drop-shadow(0 0 3px var(--snd-dropdown-shadow));
  }
  &__body {
    position: relative;
    max-height: inherit;
    overflow-y: auto;
    overscroll-behavior: contain;
    background: var(--snd-dropdown);
    border-radius: 8px;
    padding: 8px;
  }
  &__arrow {
    position: absolute;
    left: var(--dropdown-arrow-left);
    width: 10px;
    height: 10px;
    background: var(--snd-dropdown);
    transform: translateX(-50%) rotate(45deg);
    pointer-events: none;
    top: -5px;
    .dropdown__content--top & {
      top: auto;
      bottom: -5px;
    }
  }
  &-enter-active,
  &-leave-active {
    transition: opacity .12s ease, transform .12s ease;
  }
  &-enter-from,
  &-leave-to {
    opacity: 0;
    transform: translateY(4px);
  }
}
</style>
