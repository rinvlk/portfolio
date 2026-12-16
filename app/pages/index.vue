<script setup lang="ts">
const { defaultLocale, locale, locales, t } = useI18n()
const { url: siteUrl } = useSiteConfig()

const title = computed(() => t('seo.title'))
const description = computed(() => t('seo.description'))
const previewUrl = computed(() => `${siteUrl}/images/og/${locale.value}.jpg`)

useHead({ titleTemplate: null })
if (import.meta.server && locale.value === defaultLocale) {
  const prefixedLocales = locales.value.map(({ code }) => code).filter((code) => code !== defaultLocale)
  useHead({
    script: [
      { key: 'locale-redirect', innerHTML: createLocaleRedirectScript(prefixedLocales), tagPriority: 'critical' },
    ],
  })
}
useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'profile',
  ogImage: () => ({ url: previewUrl.value, width: 1200, height: 630, type: 'image/jpeg', alt: title.value }),
  twitterCard: 'summary_large_image',
  twitterImage: previewUrl,
  twitterImageAlt: title,
})
useSchemaOrg([
  // The page node resolves before the person, so a short '#identity' would not find it
  defineWebPage({ '@type': 'ProfilePage', mainEntity: { '@id': `${siteUrl}/#identity` } }),
  definePerson({
    name: () => t('intro.name'),
    alternateName: 'Julia Kupina',
    jobTitle: () => t('intro.role'),
    description: description,
    email: `mailto:${EMAIL}`,
    sameAs: [TELEGRAM.url],
  }),
])
</script>

<template>
  <div>
    <HomeHero />
    <main>
      <HomeMarquee />
      <HomeWorks />
      <HomeSkills />
      <HomeAbout />
    </main>
    <HomeContact />
  </div>
</template>
