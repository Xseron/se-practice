<script setup lang="ts">
import { projects } from '~/data/projects'
import { useDecryptEffect } from '~/composables/useDecryptEffect'

const { t } = useI18n()
const { scramble, reset } = useDecryptEffect()

const securityProjects = projects.filter((p) => p.category === 'security')
const productProjects = projects.filter((p) => p.category === 'products')
const communityProjects = projects.filter((p) => p.category === 'community')

const statusI18nKey: Record<string, string> = {
  production: 'projects.status.production',
  beta: 'projects.status.beta',
  'open-source': 'projects.status.open_source',
}

function onSecurityEnter(e: Event) {
  const card = e.currentTarget as HTMLElement
  const desc = card.querySelector('[data-decrypt]') as HTMLElement
  if (desc) scramble(desc)
}

function onSecurityLeave(e: Event) {
  const card = e.currentTarget as HTMLElement
  const desc = card.querySelector('[data-decrypt]') as HTMLElement
  if (desc) reset(desc)
}
</script>

<template>
  <section id="projects" class="py-10 md:py-14 px-6">
    <div class="max-w-5xl mx-auto">
      <span class="section-label">{{ t('projects.label') }}</span>

      <!-- Security & Cryptography - decrypt effect -->
      <div class="mt-8 reveal">
        <h3 class="font-grotesk font-bold text-lg text-white/70 mb-4">{{ t('projects.security_title') }}</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div
            v-for="project in securityProjects"
            :key="project.id"
            class="p-4 rounded-lg border border-nda-card-border bg-nda-card-bg opacity-80 cursor-default transition-opacity hover:opacity-100"
            @mouseenter="onSecurityEnter"
            @mouseleave="onSecurityLeave"
          >
            <div class="flex items-center gap-2 mb-2">
              <span class="tag text-nda-badge text-xs">NDA</span>
              <span class="tag text-xs">{{ t(statusI18nKey[project.status]) }}</span>
            </div>
            <h4 class="font-grotesk font-semibold text-white/90 text-sm">{{ t(`projects.items.${project.i18nKey}.name`) }}</h4>
            <p data-decrypt class="font-mono text-text-muted text-xs mt-2 leading-relaxed">{{ t(`projects.items.${project.i18nKey}.description`) }}</p>
            <div class="flex flex-wrap gap-1.5 mt-3">
              <span v-for="tag in project.tags" :key="tag" class="tag text-xs px-2 py-0.5 border border-border-custom rounded">{{ tag }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Products -->
      <div class="mt-10 pt-10 border-t border-border-custom reveal">
        <h3 class="font-grotesk font-bold text-lg text-white mb-4">{{ t('projects.products_title') }}</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <component
            :is="project.url ? 'a' : 'div'"
            v-for="project in productProjects"
            :key="project.id"
            :href="project.url"
            :target="project.url ? '_blank' : undefined"
            :rel="project.url ? 'noopener noreferrer' : undefined"
            class="rounded-lg border border-border-custom card-hover flex flex-col overflow-hidden"
          >
            <!-- Project screenshot with fade -->
            <div v-if="project.image" class="relative">
              <img
                :src="project.image"
                :alt="t(`projects.items.${project.i18nKey}.name`)"
                class="w-full h-40 object-cover object-center"
                loading="lazy"
              />
              <div class="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-bg-primary to-transparent" />
            </div>
            <div class="p-4 flex flex-col flex-1">
              <div class="flex items-center justify-between mb-2">
                <div class="flex items-center gap-2">
                  <h4 class="font-grotesk font-semibold text-white text-sm">{{ t(`projects.items.${project.i18nKey}.name`) }}</h4>
                  <!-- Cashually mascot -->
                  <img
                    v-if="project.id === 'cashually'"
                    src="/images/projects/cashually_logo.webp"
                    alt="Cashually mascot"
                    class="w-5 h-5 rounded-full"
                  />
                </div>
                <div class="flex items-center gap-2">
                  <a
                    v-if="project.instagram"
                    :href="project.instagram"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex items-center gap-1 px-2 py-1 rounded border border-border-custom text-text-muted hover:text-accent hover:border-accent transition-colors"
                    @click.stop
                  >
                    <Icon name="mdi:instagram" class="w-3.5 h-3.5" />
                    <span class="text-xs font-mono">IG</span>
                  </a>
                  <span class="tag text-xs text-accent">{{ t(statusI18nKey[project.status]) }}</span>
                </div>
              </div>
              <p class="font-grotesk text-text-muted text-xs leading-relaxed flex-1">{{ t(`projects.items.${project.i18nKey}.description`) }}</p>
              <div class="flex flex-wrap gap-1.5 mt-3">
                <span v-for="tag in project.tags" :key="tag" class="tag text-xs px-2 py-0.5 border border-border-custom rounded">{{ tag }}</span>
              </div>
            </div>
          </component>
        </div>
      </div>

      <!-- Community -->
      <div class="mt-10 pt-10 border-t border-border-custom reveal">
        <h3 class="font-grotesk font-bold text-lg text-white mb-4">{{ t('projects.community_title') }}</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <a
            v-for="project in communityProjects"
            :key="project.id"
            :href="project.url"
            target="_blank"
            rel="noopener noreferrer"
            class="rounded-lg border border-border-custom card-hover flex flex-col overflow-hidden"
          >
            <div v-if="project.image" class="relative">
              <img
                :src="project.image"
                :alt="t(`projects.items.${project.i18nKey}.name`)"
                class="w-full h-32 object-cover object-center"
                loading="lazy"
              />
              <div class="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-bg-primary to-transparent" />
            </div>
            <div class="p-4">
              <h4 class="font-grotesk font-semibold text-white text-sm">{{ t(`projects.items.${project.i18nKey}.name`) }}</h4>
              <p class="font-grotesk text-text-muted text-xs mt-2 leading-relaxed">{{ t(`projects.items.${project.i18nKey}.description`) }}</p>
              <span v-if="project.url" class="tag text-xs text-accent mt-2 inline-block">{{ project.url.replace('https://', '') }}</span>
            </div>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
