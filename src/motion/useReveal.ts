import { useEffect, type RefObject } from 'react'
import { gsap, ScrollTrigger } from './gsap'
import { prefersReducedMotion } from './reducedMotion'

/**
 * Entrada das seções ao rolar. Dentro do `ref`:
 * - `[data-titulo]`: cada linha (`[data-linha]`) sobe de dentro de uma máscara, com mola.
 * - `[data-revelar]`: sobe 32px e aparece, em grupos, conforme chega na tela.
 * Só transform e opacity. Com movimento reduzido, tudo já aparece no lugar.
 */
export function useReveal(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = ref.current
    if (!root || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      root.querySelectorAll<HTMLElement>('[data-titulo]').forEach((title) => {
        const lines = title.querySelectorAll<HTMLElement>('[data-linha]')
        gsap.set(lines, { yPercent: 110 })
        ScrollTrigger.create({
          trigger: title,
          start: 'top 88%',
          once: true,
          onEnter: () => gsap.to(lines, { yPercent: 0, duration: 1.1, ease: 'elastic.out(1, 0.85)', stagger: 0.09 }),
        })
      })

      const items = root.querySelectorAll<HTMLElement>('[data-revelar]')
      gsap.set(items, { y: 32, opacity: 0 })
      ScrollTrigger.batch(items, {
        start: 'top 92%',
        once: true,
        onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.07 }),
      })
    }, root)

    return () => ctx.revert()
  }, [ref])
}
