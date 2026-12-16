<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <section id="skills" class="px-page">
    <div class="border-line border-t">
      <div
        v-for="skill in SKILLS"
        :key="skill"
        class="border-line grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-center gap-7 border-b py-[clamp(26px,3.6vw,50px)] max-[720px]:grid-cols-[minmax(0,1fr)]"
      >
        <div>
          <em class="text-bord2 mb-2 block text-[14px] font-extrabold not-italic">{{ t(`skills.${skill}.label`) }}</em>
          <h3 class="text-[length:clamp(38px,6.4vw,100px)]">
            <span class="text-satin">{{ t(`skills.${skill}.title`) }}</span>
          </h3>
        </div>
        <p class="text-mute max-w-[28em] text-[17px]">{{ t(`skills.${skill}.text`) }}</p>
      </div>
    </div>
  </section>
</template>
