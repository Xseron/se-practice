<script setup lang="ts">
import { useScrollReveal } from '~/composables/useScrollReveal'

useScrollReveal()
</script>

<template>
  <main>
    <HeroSection />
    <AboutSection />
    <ProjectsSection />
    <ExperienceSection />
    <BlogSection />
    <CtaSection />
  </main>
</template>
