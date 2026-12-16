<script setup lang="ts">
const { seed, count } = defineProps<{ seed: number; count: number }>()

const wall = useTemplateRef('wall')
const columns = ref(0)

const mosaic = computed(() => buildTileWall(seed))
const tiles = computed(() => {
  const rows = Math.min(WALL_ROWS, Math.ceil(count / Math.max(columns.value, 1)))
  return columns.value ? mosaic.value.slice(0, rows).flatMap((line) => line.slice(0, columns.value)) : []
})

const measure = () => {
  if (!wall.value) return
  const tracks = getComputedStyle(wall.value).gridTemplateColumns.split(' ').length || 1
  columns.value = Math.min(WALL_COLUMNS, tracks)
}

let observer: ResizeObserver | undefined
onMounted(() => {
  measure()
  observer = new ResizeObserver(measure)
  if (wall.value) observer.observe(wall.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div ref="wall" class="tile-wall" aria-hidden="true">
    <div v-for="(id, index) in tiles" :key="index" class="tile">
      <img :src="`/images/tiles/${id}.jpg`" alt="" loading="lazy" decoding="async" />
    </div>
  </div>
</template>
