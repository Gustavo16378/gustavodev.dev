import { useEffect, type RefObject } from 'react'
import { gsap, ScrollTrigger } from './gsap'
import { prefersReducedMotion } from './reducedMotion'

/**
 * Entrada das seções ao rolar. Dentro do `ref`:
 * - `[data-titulo]`: cada linha (`[data-linha]`) sobe de dentro de uma máscara, com mola.
 * - `[data-revelar]`: sobe 32px e aparece, em grupos, conforme chega na tela.
 * - `[data-parallax="0.2"]`: anda mais devagar que a página enquanto a seção passa (fundo, imagens).
 * - `[data-contar]`: o número conta do zero quando aparece.
 * - `[data-pop]`: pula do pequeno pro tamanho certo, com mola (logos da stack).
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

      root.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        const forca = Number(el.dataset.parallax) || 0.15
        gsap.fromTo(
          el,
          { yPercent: -forca * 100 },
          {
            yPercent: forca * 100,
            ease: 'none',
            scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })

      root.querySelectorAll<HTMLElement>('[data-contar]').forEach((el) => {
        const fim = Number(el.dataset.contar)
        if (!Number.isFinite(fim)) return
        const valor = { n: 0 }
        el.textContent = '0'
        ScrollTrigger.create({
          trigger: el,
          start: 'top 90%',
          once: true,
          onEnter: () =>
            gsap.to(valor, {
              n: fim,
              duration: 1.6,
              ease: 'power3.out',
              onUpdate: () => {
                el.textContent = String(Math.round(valor.n))
              },
            }),
        })
      })

      const pops = root.querySelectorAll<HTMLElement>('[data-pop]')
      gsap.set(pops, { scale: 0.3, rotate: -25, opacity: 0 })
      ScrollTrigger.batch(pops, {
        start: 'top 94%',
        once: true,
        onEnter: (batch) => gsap.to(batch, { scale: 1, rotate: 0, opacity: 1, duration: 0.8, ease: 'back.out(2.6)', stagger: 0.05 }),
      })
    }, root)

    return () => ctx.revert()
  }, [ref])
}
