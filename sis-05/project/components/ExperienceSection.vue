<script setup lang="ts">
import { experience } from '~/data/experience'

const { t } = useI18n()

// Group early start items under one "2023" block
const mainRoles = experience.filter((e) => !e.earlyStart)
const earlyRoles = experience.filter((e) => e.earlyStart)

function yearFromPeriod(period: string): string {
  return period.match(/\d{4}/)?.[0] || ''
}
</script>

<template>
  <section id="experience" class="py-10 md:py-14 px-6">
    <div class="max-w-5xl mx-auto">
      <span class="section-label">{{ t('experience.label') }}</span>

      <div class="mt-6 relative ml-4 md:ml-8">
        <!-- Vertical timeline line -->
        <div class="absolute left-0 top-2 bottom-2 w-px bg-border-custom" />

        <!-- Current roles -->
        <div v-for="item in mainRoles" :key="item.i18nKey" class="reveal relative pl-8 pb-8">
          <!-- Pulsing dot -->
          <div class="absolute left-0 top-1.5 -translate-x-1/2 w-3 h-3 rounded-full bg-accent pulse" />

          <div class="flex items-baseline gap-4">
            <span class="font-grotesk font-bold text-2xl text-white/20 select-none">{{ yearFromPeriod(item.period) }}</span>
            <div>
              <div class="flex items-center gap-2 flex-wrap">
                <span class="font-grotesk font-semibold text-white text-sm">{{ item.company }}</span>
                <span class="font-grotesk text-text-muted text-sm">- {{ item.role }}</span>
              </div>
              <p class="font-grotesk text-text-muted text-xs mt-1 leading-relaxed">{{ t(`experience.items.${item.i18nKey}`) }}</p>
            </div>
          </div>
        </div>

        <!-- Early Start group - 2023 -->
        <div class="reveal relative pl-8">
          <!-- Static muted dot -->
          <div class="absolute left-0 top-1.5 -translate-x-1/2 w-3 h-3 rounded-full bg-border-custom border border-text-muted/30" />

          <div class="flex items-baseline gap-4">
            <span class="font-grotesk font-bold text-2xl text-white/10 select-none">2023</span>
            <div class="flex flex-col gap-3 opacity-60">
              <div v-for="item in earlyRoles" :key="item.i18nKey">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="font-grotesk font-semibold text-white text-sm">{{ item.company }}</span>
                  <span class="font-grotesk text-text-muted text-sm">- {{ item.role }}</span>
                  <span class="tag text-xs px-2 py-0.5 border border-border-custom rounded">{{ t('experience.early_start') }}</span>
                </div>
                <p class="font-grotesk text-text-muted text-xs mt-0.5 leading-relaxed">{{ t(`experience.items.${item.i18nKey}`) }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pulse {
  box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
  70% { box-shadow: 0 0 0 8px rgba(16, 185, 129, 0); }
  100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
}
</style>
