<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <div class="marquee" aria-hidden="true">
    <div class="marquee-track">
      <template v-for="copy in 2" :key="copy">
        <template v-for="item in MARQUEE_ITEMS" :key="`${copy}-${item}`">
          <span class="px-[.7em]">{{ t(`marquee.${item}`) }}</span>
          <img src="/images/marks/cross.png" alt="" class="soft:hidden block size-[1.55em] max-w-none flex-none" />
          <img src="/images/marks/bow.png" alt="" class="soft:block hidden size-[.95em] max-w-none flex-none" />
        </template>
      </template>
    </div>
  </div>
</template>
