<script setup lang="ts">
const { locale, locales, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const savedLocale = useCookie(LOCALE_COOKIE, { maxAge: 60 * 60 * 24 * 365 })

// The prerendered page knows neither query nor hash, so links that include them break hydration
const pathFor = (code: typeof locale.value) => switchLocalePath(code).replace(/[?#].*$/, '')
</script>

<template>
  <nav :aria-label="t('localeSwitch')" class="flex gap-3">
    <NuxtLink
      v-for="{ code, name } in locales"
      :key="code"
      :to="pathFor(code)"
      :lang="code"
      :hreflang="code"
      :aria-label="name"
      :aria-current="code === locale ? 'true' : undefined"
      class="uppercase no-underline hover:underline hover:underline-offset-5"
      :class="code === locale ? 'underline underline-offset-5' : 'opacity-70 hover:opacity-100'"
      @click="savedLocale = code"
    >
      {{ code }}
    </NuxtLink>
  </nav>
</template>
