<script setup lang="ts">
const { t, locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const isMenuOpen = ref(false)
const isScrolled = ref(false)

const navLinks = [
  { key: 'nav.about', href: '#about' },
  { key: 'nav.projects', href: '#projects' },
  { key: 'nav.experience', href: '#experience' },
  { key: 'nav.blog', href: '#blog' },
  { key: 'nav.contact', href: '#contact' },
]

const alternateLocale = computed(() => locale.value === 'ru' ? 'en' : 'ru')

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function closeMenu() {
  isMenuOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', () => {
    isScrolled.value = window.scrollY > 50
  })
})
</script>

<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-colors duration-300',
      isScrolled ? 'bg-bg-primary/95 backdrop-blur-sm border-b border-border-custom' : 'bg-transparent'
    ]"
  >
    <nav class="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
      <a href="#" class="flex-shrink-0">
        <img src="/images/logo.png" alt="David Torossyan" class="h-8 w-auto" />
      </a>

      <div class="hidden md:flex items-center gap-6">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="text-sm font-grotesk font-medium text-text-muted hover:text-white transition-colors"
        >
          {{ t(link.key) }}
        </a>
        <NuxtLink
          :to="switchLocalePath(alternateLocale)"
          class="text-sm font-mono text-text-muted hover:text-accent transition-colors uppercase"
        >
          {{ alternateLocale }}
        </NuxtLink>
      </div>

      <button class="md:hidden flex flex-col gap-1.5 p-2" @click="toggleMenu" aria-label="Toggle menu">
        <span :class="['block w-6 h-0.5 bg-white transition-transform duration-300', isMenuOpen ? 'rotate-45 translate-y-2' : '']" />
        <span :class="['block w-6 h-0.5 bg-white transition-opacity duration-300', isMenuOpen ? 'opacity-0' : '']" />
        <span :class="['block w-6 h-0.5 bg-white transition-transform duration-300', isMenuOpen ? '-rotate-45 -translate-y-2' : '']" />
      </button>
    </nav>

    <div v-if="isMenuOpen" class="md:hidden bg-bg-primary/95 backdrop-blur-sm border-b border-border-custom">
      <div class="px-6 py-8 flex flex-col gap-6 items-center text-center">
        <a v-for="link in navLinks" :key="link.href" :href="link.href" class="text-lg font-grotesk font-medium text-text-muted hover:text-white transition-colors" @click="closeMenu">
          {{ t(link.key) }}
        </a>
        <NuxtLink :to="switchLocalePath(alternateLocale)" class="text-lg font-mono text-text-muted hover:text-accent transition-colors uppercase" @click="closeMenu">
          {{ alternateLocale }}
        </NuxtLink>
      </div>
    </div>
  </header>
</template>
