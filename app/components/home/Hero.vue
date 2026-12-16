<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <header id="top" class="hero">
    <UiTileWall :seed="11" :count="120" />
    <div class="px-page relative z-2 grid grid-cols-[minmax(0,1fr)] items-end gap-5 pt-[90px] pb-12">
      <div>
        <h1 class="text-chrome text-[length:clamp(46px,7.4vw,124px)] max-[560px]:text-[length:clamp(34px,10.5vw,52px)]">
          {{ t('hero.titleStart')
          }}<span class="block pl-[.6em] font-bold whitespace-nowrap italic max-[560px]:pl-[.3em]">{{
            t('hero.titleEnd')
          }}</span>
        </h1>
        <i18n-t
          keypath="hero.lead"
          tag="p"
          scope="global"
          class="text-lead mt-7 max-w-[30em] text-[length:clamp(17px,1.5vw,20px)]"
        >
          <template #services>
            <b class="soft:text-ink text-white">{{ t('hero.services') }}</b>
          </template>
        </i18n-t>
        <div class="mt-[34px] flex flex-wrap gap-3">
          <a class="pill-button" href="#works">{{ t('hero.works') }}</a>
          <a class="pill-button ghost" href="#contact">{{ t('hero.contact') }}</a>
        </div>
      </div>
    </div>
  </header>
</template>
