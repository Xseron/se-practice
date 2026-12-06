<script setup lang="ts">
const { t } = useI18n()

const canvasRef = ref<HTMLCanvasElement | null>(null)
const mouse = reactive({ x: -1000, y: -1000 })

function onMouseMove(e: MouseEvent) {
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  mouse.x = e.clientX - rect.left
  mouse.y = e.clientY - rect.top
}

function onMouseLeave() {
  mouse.x = -1000
  mouse.y = -1000
}

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const GAP = 24
  const DOT_RADIUS = 1.2
  const REPEL_RADIUS = 120
  const REPEL_STRENGTH = 14
  const COLOR = 'rgba(122, 133, 153, 0.35)'

  function resize() {
    const dpr = window.devicePixelRatio || 1
    canvas!.width = canvas!.offsetWidth * dpr
    canvas!.height = canvas!.offsetHeight * dpr
    ctx!.scale(dpr, dpr)
  }

  resize()
  window.addEventListener('resize', resize)

  let raf: number
  function draw() {
    const w = canvas!.offsetWidth
    const h = canvas!.offsetHeight
    ctx!.clearRect(0, 0, w, h)

    const cols = Math.ceil(w / GAP)
    const rows = Math.ceil(h / GAP)

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        let x = col * GAP + GAP / 2
        let y = row * GAP + GAP / 2

        const dx = x - mouse.x
        const dy = y - mouse.y
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (dist < REPEL_RADIUS && dist > 0) {
          const force = (1 - dist / REPEL_RADIUS) * REPEL_STRENGTH
          x += (dx / dist) * force
          y += (dy / dist) * force
        }

        ctx!.beginPath()
        ctx!.arc(x, y, DOT_RADIUS, 0, Math.PI * 2)
        ctx!.fillStyle = COLOR
        ctx!.fill()
      }
    }

    raf = requestAnimationFrame(draw)
  }

  draw()

  onUnmounted(() => {
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', resize)
  })
})
</script>

<template>
  <section
    class="min-h-[70vh] flex items-center pt-20 pb-16 px-6 dot-grid after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[120px] after:bg-gradient-to-b after:from-transparent after:to-bg-primary after:pointer-events-none"
    @mousemove="onMouseMove"
    @mouseleave="onMouseLeave"
  >
    <canvas ref="canvasRef" />
    <div class="max-w-5xl mx-auto w-full reveal">
      <span class="section-label text-accent">{{ t('hero.eyebrow') }}</span>
      <h1 class="font-grotesk font-bold text-4xl md:text-6xl text-white mt-4 mb-6 glitch">{{ t('hero.title') }}</h1>
      <p class="font-grotesk text-text-muted text-lg md:text-xl max-w-2xl mb-8">{{ t('hero.subtitle') }}</p>
      <div class="flex flex-wrap gap-3">
        <a href="https://t.me/dtorossyan" target="_blank" rel="noopener noreferrer" class="px-5 py-2.5 border border-white/30 rounded text-sm font-grotesk font-medium text-white hover:bg-white/10 transition-colors">{{ t('hero.btn_telegram') }}</a>
        <a href="https://github.com/Xseron" target="_blank" rel="noopener noreferrer" class="px-5 py-2.5 border border-border-custom rounded text-sm font-grotesk font-medium text-text-muted hover:text-white hover:border-white/30 transition-colors">{{ t('hero.btn_github') }}</a>
        <a href="#projects" class="px-5 py-2.5 border border-border-custom rounded text-sm font-grotesk font-medium text-text-muted hover:text-accent hover:border-accent/30 transition-colors">{{ t('hero.btn_projects') }}</a>
      </div>
    </div>
  </section>
</template>
