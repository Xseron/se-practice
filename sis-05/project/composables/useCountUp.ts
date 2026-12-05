import { onMounted } from 'vue'

export function useCountUp() {
  onMounted(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement
            const target = parseInt(el.dataset.count || '0', 10)
            const suffix = el.dataset.suffix || ''
            let current = 0
            const step = Math.max(target / 40, 0.5)

            const timer = setInterval(() => {
              current += step
              const val = Math.min(Math.ceil(current), target)
              el.textContent = val + suffix
              if (current >= target) clearInterval(timer)
            }, 35)

            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.5 }
    )

    document.querySelectorAll('[data-count]').forEach((el) => {
      observer.observe(el)
    })
  })
}
