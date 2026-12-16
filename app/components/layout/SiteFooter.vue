<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <footer
    class="bg-grout px-page text-mute transition-mood flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-6 text-[14px]"
  >
    <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
      <span>© 2026 Julia Kupina</span>
      <i18n-t keypath="footer.credit" tag="span" scope="global">
        <template #developer>
          <a :href="DEVELOPER_URL" target="_blank" rel="noopener" class="soft:text-ink text-white">{{
            t('footer.developer')
          }}</a>
        </template>
      </i18n-t>
    </div>
    <div class="flex items-center gap-x-6 gap-y-3 max-md:w-full max-md:flex-col max-md:items-start">
      <span>{{ t('footer.services') }}</span>
      <span id="mood-dock" class="mood-switch mood-slot max-md:self-center" aria-hidden="true">
        <span class="soft:hidden">{{ t('mood.soft') }}</span>
        <span class="soft:inline hidden">{{ t('mood.dark') }}</span>
      </span>
    </div>
  </footer>
</template>
