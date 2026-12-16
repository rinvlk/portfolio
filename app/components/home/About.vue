<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <section
    id="about"
    class="px-page py-section grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] items-center gap-[clamp(28px,6vw,96px)] max-[760px]:grid-cols-[minmax(0,1fr)]"
  >
    <div>
      <p class="font-display text-[length:clamp(32px,4.4vw,62px)] leading-[1.04] font-black">
        <i18n-t keypath="about.quote" tag="span" scope="global" class="text-satin">
          <template #promise>
            <i class="font-bold">{{ t('about.promise') }}</i>
          </template>
        </i18n-t>
      </p>
      <div class="text-mute mt-8 text-[17px]">
        <p>{{ t('about.intro') }}</p>
        <p class="mt-4">{{ t('about.more') }}</p>
      </div>
    </div>
    <HomeIntroCertificate />
  </section>
</template>
