<script setup lang="ts">
import { useCountUp } from '~/composables/useCountUp'

const { t } = useI18n()
useCountUp()
</script>

<template>
  <section id="about" class="py-12 md:py-16 px-6">
    <div class="max-w-5xl mx-auto reveal">
      <span class="section-label">{{ t('about.label') }}</span>
      <div class="mt-4 flex flex-col md:flex-row gap-4 items-start">
        <img src="/images/me.webp" alt="David Torossyan" width="400" height="400" class="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover flex-shrink-0" loading="lazy" />
        <p class="font-grotesk text-text-muted text-sm leading-relaxed whitespace-pre-line">{{ t('about.text') }}</p>
      </div>
      <div class="flex flex-wrap gap-8 mt-6 pt-6 border-t border-border-custom">
        <div>
          <span class="font-grotesk font-bold text-white text-xl" data-count="10" data-suffix="+">0</span>
          <span class="block font-mono text-xs text-text-muted">{{ t('about.stat_projects') }}</span>
        </div>
        <div>
          <span class="font-grotesk font-bold text-white text-xl" data-count="4" data-suffix="+">0</span>
          <span class="block font-mono text-xs text-text-muted">{{ t('about.stat_years') }}</span>
        </div>
        <div>
          <span class="font-grotesk font-bold text-white text-xl" data-count="3">0</span>
          <span class="block font-mono text-xs text-text-muted">{{ t('about.stat_nda') }}</span>
        </div>
        <div>
          <span class="font-grotesk font-bold text-accent text-xl" data-count="19">0</span>
          <span class="block font-mono text-xs text-text-muted">{{ t('about.stat_age') }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
