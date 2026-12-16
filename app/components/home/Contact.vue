<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <section id="contact" class="contact">
    <UiTileWall :seed="23" :count="130" />
    <div class="px-page relative z-2">
      <h2 class="text-[length:clamp(52px,11vw,180px)]">
        <span class="text-satin"
          >{{ t('contact.titleStart') }} <span class="font-bold italic">{{ t('contact.titleAccent') }}</span><br /><span
            class="soft:hidden"
            >{{ t('contact.dark') }}</span
          ><span class="soft:inline hidden">{{ t('contact.soft') }}</span></span
        >
      </h2>
      <div class="mt-10 flex flex-wrap gap-3">
        <a class="contact-link" :href="TELEGRAM.url" target="_blank" rel="noopener"
          >Telegram <span class="font-normal opacity-60">{{ TELEGRAM.handle }}</span></a
        >
        <a class="contact-link" :href="`mailto:${EMAIL}`"
          >{{ t('contact.email') }} <span class="font-normal opacity-60">{{ EMAIL }}</span></a
        >
      </div>
    </div>
  </section>
</template>
