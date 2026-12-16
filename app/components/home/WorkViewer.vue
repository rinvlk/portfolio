<script setup lang="ts">
const { indexes } = defineProps<{ indexes: number[] }>()

const openedIndex = defineModel<number | null>({ required: true })

const { t } = useI18n()

const dialog = useTemplateRef('dialog')
const turnButton = useTemplateRef('turnButton')
const isTurned = ref(false)
let focusBeforeOpen: HTMLElement | null = null

const shownIndex = computed(() => {
  if (openedIndex.value === null) return null
  return indexes.includes(openedIndex.value) ? openedIndex.value : (indexes[0] ?? null)
})
const work = computed(() => (shownIndex.value === null ? null : WORKS[shownIndex.value]!))

const close = () => {
  openedIndex.value = null
}
const step = (direction: number) => {
  if (shownIndex.value === null) return
  const position = indexes.indexOf(shownIndex.value)
  openedIndex.value = indexes[(position + direction + indexes.length) % indexes.length]!
}
const turn = () => {
  isTurned.value = !isTurned.value
}
const keepFocusInside = (event: KeyboardEvent) => {
  const buttons = [...(dialog.value?.querySelectorAll('button') ?? [])]
  const [first, last] = [buttons[0], buttons.at(-1)]
  if (!first || !last) return
  const isLeaving = event.shiftKey ? document.activeElement === first : document.activeElement === last
  if (!isLeaving && dialog.value?.contains(document.activeElement)) return
  event.preventDefault()
  ;(event.shiftKey ? last : first).focus()
}
const pressKey = (event: KeyboardEvent) => {
  if (event.key === 'Escape') close()
  else if (event.key === 'ArrowLeft') step(-1)
  else if (event.key === 'ArrowRight') step(1)
  else if (event.key === 'Tab') keepFocusInside(event)
}

watch(shownIndex, () => {
  isTurned.value = false
})
watch(
  () => openedIndex.value !== null,
  async (isOpen) => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    if (isOpen) {
      focusBeforeOpen = document.activeElement as HTMLElement | null
      document.addEventListener('keydown', pressKey)
      await nextTick()
      turnButton.value?.focus()
    } else {
      document.removeEventListener('keydown', pressKey)
      focusBeforeOpen?.focus()
    }
  },
)
onBeforeUnmount(() => {
  document.removeEventListener('keydown', pressKey)
  if (openedIndex.value !== null) document.body.style.overflow = ''
})
</script>

<template>
  <div
    v-show="work"
    ref="dialog"
    class="viewer"
    role="dialog"
    aria-modal="true"
    :aria-label="t('viewer.label')"
    @click.self="close"
  >
    <button class="viewer-button close" type="button" :aria-label="t('viewer.close')" @click="close">×</button>
    <div class="viewer-stage" :style="{ '--ar': work?.aspectRatio }">
      <div v-if="work" class="flip-card" :class="{ 'is-turned': isTurned }" :title="t('viewer.turnHint')" @click="turn">
        <div class="flip-face">
          <img class="work-image" :src="work.front" :alt="work.brand" draggable="false" />
        </div>
        <div class="flip-face back">
          <img class="work-image" :src="work.back" :alt="t('works.back', { brand: work.brand })" draggable="false" />
        </div>
      </div>
    </div>
    <div class="flex flex-wrap items-center justify-center gap-2.5 text-center">
      <p class="text-mute mb-1 w-full text-[14px]">
        <template v-if="work">
          <b class="text-ink mr-2 text-[16px]">{{ work.brand }}</b>{{ t(`works.items.${work.id}`) }}
        </template>
      </p>
      <button class="viewer-button" type="button" :aria-label="t('viewer.previous')" @click="step(-1)">‹</button>
      <button ref="turnButton" class="viewer-button main" type="button" @click="turn">{{ t('viewer.turn') }}</button>
      <button class="viewer-button" type="button" :aria-label="t('viewer.next')" @click="step(1)">›</button>
    </div>
  </div>
</template>
