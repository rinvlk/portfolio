<script setup lang="ts">
const SECTIONS = ['works', 'about', 'contact'] as const

const { t } = useI18n()
const route = useRoute()

const menu = useTemplateRef('menu')
const menuLinks = useTemplateRef('menuLinks')

const focusFirstLink = (event: Event) => {
  if ((event as ToggleEvent).newState === 'open') menuLinks.value?.[0]?.focus()
}

watch(
  () => route.path,
  () => menu.value?.hidePopover(),
)
</script>

<template>
  <div
    class="px-page soft:text-ink absolute top-0 right-0 z-30 box-content flex h-[clamp(44px,3.9vw,58px)] items-center gap-5 py-4 text-[15px] font-bold text-white"
  >
    <nav :aria-label="t('nav.label')" class="flex gap-5 max-md:hidden">
      <a
        v-for="section in SECTIONS"
        :key="section"
        :href="`#${section}`"
        class="nav-link soft:[text-shadow:none] [text-shadow:0_1px_8px_#000]"
      >
        {{ t(`nav.${section}`) }}
      </a>
    </nav>
    <LayoutLocaleSwitch
      class="soft:border-ink/25 soft:[text-shadow:none] border-l border-white/35 pl-5 [text-shadow:0_1px_8px_#000] max-md:hidden"
    />
    <button
      type="button"
      popovertarget="site-menu"
      :aria-label="t('nav.menu')"
      class="group soft:[filter:none] flex size-11 cursor-pointer items-center justify-end [filter:drop-shadow(0_1px_6px_#000)] md:hidden"
    >
      <span aria-hidden="true" class="flex w-6 flex-col gap-[6px]">
        <span
          v-for="line in 3"
          :key="line"
          class="h-0.5 rounded-full bg-current transition-[width] duration-200 last:w-4 group-hover:last:w-6"
        />
      </span>
    </button>
  </div>

  <div
    id="site-menu"
    ref="menu"
    popover
    role="dialog"
    :aria-label="t('nav.label')"
    class="site-menu bg-bg text-ink m-0 h-full max-h-none w-full max-w-none flex-col overflow-hidden border-0 p-0 open:flex md:hidden"
    @toggle="focusFirstLink"
  >
    <UiTileWall :seed="11" :count="60" />
    <div class="px-page relative z-2 box-content flex h-[clamp(44px,3.9vw,58px)] items-center justify-end py-4">
      <LayoutSiteLogo @click="menu?.hidePopover()" />
      <button
        type="button"
        popovertarget="site-menu"
        popovertargetaction="hide"
        class="flex min-h-11 cursor-pointer items-center gap-2.5 text-[15px] font-bold"
      >
        {{ t('nav.close') }} <span aria-hidden="true" class="text-[24px] leading-none font-normal">×</span>
      </button>
    </div>
    <nav
      :aria-label="t('nav.label')"
      class="px-page relative z-2 flex flex-1 flex-col justify-end gap-6 pb-[clamp(56px,12svh,120px)]"
    >
      <a
        v-for="section in SECTIONS"
        ref="menuLinks"
        :key="section"
        :href="`#${section}`"
        class="font-display w-fit text-[length:clamp(44px,13vw,72px)] leading-none font-black no-underline transition-[translate,opacity] duration-200 hover:translate-x-2 active:opacity-60"
        @click="menu?.hidePopover()"
      >
        <span class="text-satin">{{ t(`nav.${section}`) }}</span>
      </a>
      <LayoutLocaleSwitch class="text-mute mt-6 gap-6 text-[17px] font-bold" />
    </nav>
  </div>
</template>
