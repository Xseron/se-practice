<script setup lang="ts">
import { useGhostPosts } from '~/composables/useGhostPosts'

const { t } = useI18n()
const { posts } = useGhostPosts()
</script>

<template>
  <section id="blog" class="py-10 md:py-14 px-6">
    <div class="max-w-5xl mx-auto">
      <span class="section-label">{{ t('blog.label') }}</span>
      <p class="font-grotesk text-text-muted mt-2 mb-8">{{ t('blog.description') }}</p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3 reveal">
        <a v-for="post in posts" :key="post.id" :href="`https://dtorossyan.dev/blog/${post.slug}`" target="_blank" rel="noopener noreferrer" class="p-4 rounded-lg border border-border-custom card-hover block">
          <span class="tag text-xs text-text-muted">{{ post.date }}</span>
          <h4 class="font-grotesk font-semibold text-white text-sm mt-2">{{ post.title }}</h4>
          <p class="font-grotesk text-text-muted text-xs mt-2 leading-relaxed">{{ post.excerpt }}</p>
        </a>
      </div>
      <div class="mt-6 text-right">
        <a href="https://dtorossyan.dev/blog" target="_blank" rel="noopener noreferrer" class="font-grotesk text-sm text-accent hover:text-white transition-colors">{{ t('blog.read_more') }}</a>
      </div>
    </div>
  </section>
</template>
