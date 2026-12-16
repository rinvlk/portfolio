<script setup lang="ts">
const DOCK_ID = 'mood-dock'
const SCROLL_INTENTS = ['wheel', 'touchstart', 'keydown'] as const

const { t } = useI18n()
const { mood, setMood, readMood } = useMood()

const button = useTemplateRef('button')
const dockPosition = ref<{ top: string; left: string } | null>(null)
let frame = 0
let pageObserver: ResizeObserver | undefined
let bottomDistance: number | null = null
let pinnedHeight = 0

const isSoft = computed(() => mood.value === 'soft')

const positionOf = (slot: DOMRect) => ({
  top: `${slot.top + window.scrollY}px`,
  left: `${slot.left + window.scrollX}px`,
})

// The button drips from the corner of the window into its place in the footer, and floats up again on the way back
const flow = (isDocked: boolean, shouldAnimate: boolean) => {
  const element = button.value
  const dock = document.getElementById(DOCK_ID)
  if (!element || !dock || isDocked === Boolean(dockPosition.value)) return
  const from = element.getBoundingClientRect()
  const slot = dock.getBoundingClientRect()
  dockPosition.value = isDocked ? positionOf(slot) : null
  if (!shouldAnimate || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  nextTick(() => {
    const to = element.getBoundingClientRect()
    const x = from.left - to.left
    const y = from.top - to.top
    const start = `translate(${x}px, ${y}px)`
    element.animate(
      isDocked
        ? [
            { transform: start },
            { offset: 0.55, transform: `translate(${x * 0.15}px, ${y * 0.2}px) scale(0.9, 1.14)` },
            { offset: 0.78, transform: 'translate(0, 0) scale(1.12, 0.86)' },
            { offset: 0.9, transform: 'scale(0.97, 1.04)' },
            { transform: 'none' },
          ]
        : [{ transform: start }, { offset: 0.5, transform: 'scale(0.94, 1.08)' }, { transform: 'none' }],
      { duration: isDocked ? 700 : 450, easing: isDocked ? 'cubic-bezier(0.45, 0, 0.6, 1)' : 'ease-out' },
    )
  })
}

const releaseBottom = () => {
  bottomDistance = null
  for (const intent of SCROLL_INTENTS) window.removeEventListener(intent, releaseBottom)
}

// The moods differ in height: at the footer the page keeps its distance from the bottom until the visitor scrolls
const switchMood = () => {
  releaseBottom()
  if (dockPosition.value) {
    pinnedHeight = document.documentElement.scrollHeight
    bottomDistance = pinnedHeight - window.scrollY
    for (const intent of SCROLL_INTENTS) window.addEventListener(intent, releaseBottom, { passive: true })
  }
  setMood(isSoft.value ? 'dark' : 'soft')
}

const keepBottom = () => {
  if (bottomDistance === null) return
  pinnedHeight = document.documentElement.scrollHeight
  window.scrollTo({ top: pinnedHeight - bottomDistance, behavior: 'instant' })
}

// The page scrolled while its height stayed the same: the visitor moved it, for example with the scrollbar
const releaseBottomOnScroll = () => {
  const { scrollHeight } = document.documentElement
  if (bottomDistance === null || scrollHeight !== pinnedHeight) return
  if (Math.abs(scrollHeight - window.scrollY - bottomDistance) > 1) releaseBottom()
}

const follow = (shouldAnimate: boolean) => {
  const dock = document.getElementById(DOCK_ID)
  if (!dock) return
  const { top, bottom } = dock.getBoundingClientRect()
  if (bottom <= window.innerHeight) flow(true, shouldAnimate)
  else if (top > window.innerHeight) {
    releaseBottom()
    flow(false, shouldAnimate)
  }
}

const scheduleFollow = () => {
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(() => {
    releaseBottomOnScroll()
    follow(true)
  })
}

const relocate = () => {
  keepBottom()
  const dock = document.getElementById(DOCK_ID)
  if (!dockPosition.value || !dock) return follow(false)
  dockPosition.value = positionOf(dock.getBoundingClientRect())
}

onMounted(() => {
  readMood()
  follow(false)
  window.addEventListener('scroll', scheduleFollow, { passive: true })
  window.addEventListener('resize', relocate)
  // The moods differ in text length, so the footer and the dock move when the mood changes
  pageObserver = new ResizeObserver(relocate)
  pageObserver.observe(document.body)
  const dock = document.getElementById(DOCK_ID)
  if (dock) pageObserver.observe(dock)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  window.removeEventListener('scroll', scheduleFollow)
  window.removeEventListener('resize', relocate)
  pageObserver?.disconnect()
  releaseBottom()
})
</script>

<template>
  <button
    ref="button"
    type="button"
    class="mood-switch"
    :class="{ 'is-docked': dockPosition }"
    :style="dockPosition ?? undefined"
    :aria-pressed="isSoft"
    @click="switchMood"
  >
    <span class="soft:hidden">{{ t('mood.soft') }}</span>
    <span class="soft:inline hidden">{{ t('mood.dark') }}</span>
  </button>
</template>
