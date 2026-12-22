<script setup lang="ts">
const SIDES = [
  {
    mood: 'dark',
    front: '/images/intro/dark-front.jpg',
    back: '/images/intro/dark-back.jpg',
    photo: '/images/intro/photo-dark.jpg',
  },
  {
    mood: 'soft',
    front: '/images/intro/soft-front.jpg',
    back: '/images/intro/soft-back.jpg',
    photo: '/images/intro/photo-soft.jpg',
  },
] as const

const { t } = useI18n()

const isTurned = ref(false)

const turn = (event: Event) => {
  if ((event.target as HTMLElement).closest('a')) return
  isTurned.value = !isTurned.value
}
</script>

<template>
  <div class="intro">
    <div
      class="flip-card"
      :class="{ 'is-turned': isTurned }"
      tabindex="0"
      role="button"
      :aria-label="t('intro.turn')"
      @click="turn"
      @keydown.enter.space.self.prevent="isTurned = !isTurned"
    >
      <div class="flip-face">
        <div v-for="side in SIDES" :key="side.mood" class="intro-card" :class="side.mood">
          <img class="art" :src="side.front" alt="" />
          <div class="intro-photo"><img :src="side.photo" :alt="t('intro.name')" /></div>
          <div class="intro-front">
            <span class="intro-kicker">{{ t('intro.kicker') }}</span><span class="intro-divider"></span>
            <span class="intro-name foil">{{ t('intro.name') }}</span><span class="intro-label intro-role">{{
              t('intro.role')
            }}</span>
            <span class="intro-value"
              ><span class="intro-label">{{ t('intro.valueLabel') }}</span
              ><span class="intro-value-text foil">{{ t('intro.value') }}</span></span
            >
          </div>
        </div>
      </div>
      <div class="flip-face back" :inert="!isTurned">
        <div v-for="side in SIDES" :key="side.mood" class="intro-card" :class="side.mood">
          <img class="art" :src="side.back" alt="" />
          <div class="intro-back">
            <span class="intro-heading foil">{{ t('intro.heading') }}</span>
            <div class="intro-services">
              <div v-for="service in INTRO_SERVICES" :key="service">
                <b class="foil">{{ t(`intro.services.${service}.title`) }}</b><span>{{
                  t(`intro.services.${service}.text`)
                }}</span
                ><span class="short">{{ t(`intro.services.${service}.short`) }}</span>
              </div>
            </div>
            <div class="intro-footer">
              <span class="intro-label">{{ t('intro.validity') }}</span><a class="intro-link" href="#contact">{{
                t('intro.use')
              }}</a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <p class="text-mute mt-[22px] text-center text-[14px]">{{ t('intro.hint') }}</p>
  </div>
</template>
