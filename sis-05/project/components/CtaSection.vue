<script setup lang="ts">
import { socials, tgChannel } from '~/data/socials'

const { t } = useI18n()
</script>

<template>
  <section id="contact" class="py-10 md:py-14 px-6">
    <div class="max-w-5xl mx-auto text-center reveal">
      <h2 class="font-grotesk font-bold text-3xl md:text-4xl text-white mb-4">{{ t('cta.heading') }}</h2>
      <p class="font-grotesk text-text-muted mb-1">{{ t('cta.line1') }}</p>
      <p class="font-grotesk text-text-muted mb-8">{{ t('cta.line2') }}</p>
      <div class="flex justify-center gap-3 flex-wrap mb-10">
        <a href="https://t.me/dtorossyan" target="_blank" rel="noopener noreferrer" class="px-8 py-3 border border-white/30 rounded font-grotesk font-medium text-white hover:bg-white/10 transition-colors">
          {{ t('cta.button') }}
        </a>
        <a :href="tgChannel.url" target="_blank" rel="noopener noreferrer" class="px-6 py-3 border border-border-custom rounded font-grotesk font-medium text-text-muted hover:text-accent hover:border-accent transition-colors flex items-center gap-2">
          <Icon name="mdi:telegram" class="w-4 h-4" />
          {{ tgChannel.name }}
        </a>
      </div>
      <div class="flex justify-center gap-5 flex-wrap">
        <a v-for="social in socials" :key="social.name" :href="social.url" target="_blank" rel="noopener noreferrer" :title="social.name" class="text-text-muted hover:text-accent transition-colors">
          <Icon :name="social.icon" class="w-5 h-5" />
        </a>
      </div>
    </div>
  </section>
</template>
