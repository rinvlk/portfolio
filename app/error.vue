<script setup lang="ts">
import type { NuxtError } from '#app'

const { error } = defineProps<{ error: NuxtError }>()

const { t } = useI18n()
const localePath = useLocalePath()

const isNotFound = computed(() => error.status === 404)
const title = computed(() => t(isNotFound.value ? 'error.notFound' : 'error.generic'))

useHead({ script: [{ key: 'mood', innerHTML: MOOD_SCRIPT, tagPriority: 'critical' }] })
useSeoMeta({ title, robots: 'noindex' })
</script>

<template>
  <main class="hero">
    <UiTileWall :seed="11" :count="120" />
    <div class="px-page relative z-2 grid content-end pt-[90px] pb-12">
      <p class="text-chrome font-display text-[length:clamp(96px,18vw,260px)] leading-none font-black">
        {{ error.status }}
      </p>
      <h1 class="text-chrome mt-4 text-[length:clamp(40px,6vw,96px)]">{{ title }}</h1>
      <button
        type="button"
        class="pill-button mt-[34px] w-fit cursor-pointer"
        @click="clearError({ redirect: localePath('/') })"
      >
        {{ t('error.home') }}
      </button>
    </div>
  </main>
</template>
