<script setup lang="ts">
import type { TWork } from '~/types/work'

const CLICK_DISTANCE = 6
const EDGE_OVERHANG = 40
const MAX_TILT = 12
const PHONE_DESK = '(max-width: 700px)'

const { t } = useI18n()
const { mood } = useMood()

const desk = useTemplateRef('desk')
const cards = ref(
  WORKS.map((work) => ({ rotation: work.rotation, left: '', top: '', zIndex: 0, transform: '', isDragging: false })),
)
const topZIndex = ref(10)
const openedIndex = ref<number | null>(null)
let phoneDesk: MediaQueryList | undefined

const visibleIndexes = computed(() => WORKS.flatMap((work, index) => (work.mood === mood.value ? [index] : [])))

const cardStyle = (work: TWork, index: number) => {
  const card = cards.value[index]!
  return {
    '--x': `${work.desktop.x}%`,
    '--y': `${work.desktop.y}%`,
    '--mx': `${work.mobile.x}%`,
    '--my': `${work.mobile.y}%`,
    left: card.left || undefined,
    top: card.top || undefined,
    zIndex: card.zIndex || undefined,
    transform: card.isDragging ? card.transform : `rotate(${card.rotation}deg)`,
  }
}

// Dragged cards keep pixel positions, which mean nothing on the other layout of the desk
const resetPlaces = () => {
  for (const card of cards.value) {
    card.left = ''
    card.top = ''
  }
}

const drag = (event: PointerEvent, index: number) => {
  if (event.button !== 0) return
  const element = event.currentTarget as HTMLElement
  const card = cards.value[index]!
  const area = desk.value!.getBoundingClientRect()
  const start = { x: event.clientX, y: event.clientY, left: element.offsetLeft, top: element.offsetTop }
  let distance = 0
  let lastX = event.clientX
  let speed = 0
  let angle = card.rotation
  let frame = 0

  // The angle eases towards a smoothed horizontal speed: raw pointer steps of 0–2 px would make the card shiver
  const swing = () => {
    speed *= 0.85
    const tilt = Math.max(-MAX_TILT, Math.min(MAX_TILT, speed * 0.8))
    angle += (card.rotation * 0.4 + tilt - angle) * 0.15
    card.transform = `rotate(${angle}deg) scale(1.04)`
    frame = requestAnimationFrame(swing)
  }

  event.preventDefault()
  element.setPointerCapture(event.pointerId)
  card.isDragging = true
  card.zIndex = ++topZIndex.value
  swing()

  const move = (moveEvent: PointerEvent) => {
    distance = Math.max(distance, Math.hypot(moveEvent.clientX - start.x, moveEvent.clientY - start.y))
    speed += (moveEvent.clientX - lastX) * 0.3
    lastX = moveEvent.clientX
    const maxLeft = area.width - element.offsetWidth + EDGE_OVERHANG
    const maxTop = area.height - element.offsetHeight + EDGE_OVERHANG
    card.left = `${Math.max(-EDGE_OVERHANG, Math.min(maxLeft, start.left + moveEvent.clientX - start.x))}px`
    card.top = `${Math.max(-EDGE_OVERHANG, Math.min(maxTop, start.top + moveEvent.clientY - start.y))}px`
  }
  const drop = () => {
    cancelAnimationFrame(frame)
    element.removeEventListener('pointermove', move)
    element.removeEventListener('pointerup', drop)
    element.removeEventListener('pointercancel', drop)
    element.removeEventListener('lostpointercapture', drop)
    card.isDragging = false
    if (distance < CLICK_DISTANCE) {
      element.focus({ preventScroll: true })
      openedIndex.value = index
      return
    }
    card.rotation = Math.random() * 16 - 8
  }
  element.addEventListener('pointermove', move)
  element.addEventListener('pointerup', drop)
  element.addEventListener('pointercancel', drop)
  element.addEventListener('lostpointercapture', drop)
}

onMounted(() => {
  phoneDesk = matchMedia(PHONE_DESK)
  phoneDesk.addEventListener('change', resetPlaces)
})
onBeforeUnmount(() => phoneDesk?.removeEventListener('change', resetPlaces))
</script>

<template>
  <section id="works" class="px-page py-section">
    <div
      class="mb-10 grid grid-cols-[minmax(0,1fr)_minmax(0,25em)] items-end gap-7 max-[720px]:grid-cols-[minmax(0,1fr)]"
    >
      <h2 class="text-[length:clamp(46px,8vw,124px)]">
        <span class="text-satin"
          >{{ t('works.title') }} <span class="font-bold italic">{{ t('works.titleAccent') }}</span></span
        >
      </h2>
      <p class="text-mute text-[17px]">{{ t('works.lead') }}</p>
    </div>
    <div ref="desk" class="desk" :data-hint="t('works.hint')">
      <div
        v-for="(work, index) in WORKS"
        :key="work.id"
        class="work-card"
        :class="[`mood-${work.mood}`, { 'is-tall': work.aspectRatio < 1, 'is-dragging': cards[index]!.isDragging }]"
        :style="cardStyle(work, index)"
        tabindex="0"
        role="button"
        :aria-label="t('works.open', { brand: work.brand })"
        @pointerdown="drag($event, index)"
        @keydown.enter.space.prevent="openedIndex = index"
      >
        <img class="work-image" :src="work.front" :alt="work.brand" draggable="false" />
        <div class="work-caption">
          <b class="text-ink block text-[16px]">{{ work.brand }}</b>{{ t(`works.items.${work.id}`) }}
        </div>
      </div>
    </div>
    <HomeWorkViewer v-model="openedIndex" :indexes="visibleIndexes" />
  </section>
</template>
