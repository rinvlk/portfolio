<script setup lang="ts">
useHead(useLocaleHead())
useHead({ script: [{ key: 'mood', innerHTML: MOOD_SCRIPT, tagPriority: 'critical' }] })
</script>

<template>
  <NuxtRouteAnnouncer />
  <LayoutSiteLogo />
  <LayoutSiteNav />
  <NuxtPage />
  <LayoutMoodSwitch />
  <LayoutSiteFooter />
</template>
