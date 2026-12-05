export function useDecryptEffect() {
  const chars = '0123456789ABCDEF!@#$%^&*'

  function scramble(el: HTMLElement) {
    const original = el.dataset.original || el.textContent || ''
    el.dataset.original = original
    let iterations = 0

    const interval = setInterval(() => {
      el.textContent = original
        .split('')
        .map((char, i) =>
          i < iterations ? original[i] : char === ' ' ? ' ' : chars[Math.floor(Math.random() * chars.length)]
        )
        .join('')

      if (iterations >= original.length) clearInterval(interval)
      iterations += 2
    }, 30)
  }

  function reset(el: HTMLElement) {
    if (el.dataset.original) {
      el.textContent = el.dataset.original
    }
  }

  return { scramble, reset }
}
