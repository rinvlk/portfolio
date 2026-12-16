<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <footer
    class="bg-grout px-page text-mute transition-mood flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-6 text-[14px]"
  >
    <span>© 2026 Julia Kupina</span>
    <div class="flex items-center gap-x-6 gap-y-3 max-md:w-full max-md:flex-col max-md:items-start">
      <span>{{ t('footer.services') }}</span>
      <span id="mood-dock" class="mood-switch mood-slot max-md:self-center" aria-hidden="true">
        <span class="soft:hidden">{{ t('mood.soft') }}</span>
        <span class="soft:inline hidden">{{ t('mood.dark') }}</span>
      </span>
    </div>
  </footer>
</template>
