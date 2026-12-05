<script setup lang="ts">
const isTouchDevice = ref(false)

function updateCursor(e: MouseEvent) {
  document.documentElement.style.setProperty('--cursor-x', e.clientX + 'px')
  document.documentElement.style.setProperty('--cursor-y', e.clientY + 'px')
}

function updateGlowOnScroll() {
  if (!isTouchDevice.value) return
  const scrollY = window.scrollY
  const vw = window.innerWidth
  const vh = window.innerHeight
  const raw = (scrollY * 0.8) % (vh * 2)
  const t = raw < vh ? raw : vh * 2 - raw
  const x = vw * 0.5 + Math.sin(scrollY * 0.006) * vw * 0.3
  const y = t
  document.documentElement.style.setProperty('--cursor-x', x + 'px')
  document.documentElement.style.setProperty('--cursor-y', y + 'px')
}

onMounted(() => {
  isTouchDevice.value = 'ontouchstart' in window || navigator.maxTouchPoints > 0
  if (isTouchDevice.value) {
    window.addEventListener('scroll', updateGlowOnScroll, { passive: true })
    updateGlowOnScroll()
  } else {
    window.addEventListener('mousemove', updateCursor)
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateGlowOnScroll)
  window.removeEventListener('mousemove', updateCursor)
})
</script>

<template>
  <div class="bg-bg-primary min-h-screen cursor-glow">
    <AppHeader />
    <NuxtPage />
    <AppFooter />
  </div>
</template>
