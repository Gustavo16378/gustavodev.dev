import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../motion/gsap'
import { prefersReducedMotion } from '../motion/reducedMotion'

/**
 * Faixa de palavras gigantes correndo de lado entre as seções.
 * Anda sozinha devagar; a rolagem acelera e, rolando pra cima, ela inverte o sentido.
 * Com movimento reduzido, fica parada.
 */
export function Faixa({ palavras, contorno = false }: { palavras: string[]; contorno?: boolean }) {
  const trilho = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = trilho.current
    if (!el || prefersReducedMotion()) return
    let x = 0
    let sentido = -1
    let extra = 0
    const base = 0.6
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        sentido = self.direction === 1 ? -1 : 1
        extra = Math.min(Math.abs(self.getVelocity()) / 220, 14)
      },
    })
    const tick = () => {
      const metade = el.scrollWidth / 2
      x += sentido * (base + extra)
      extra *= 0.92
      if (x <= -metade) x += metade
      if (x > 0) x -= metade
      gsap.set(el, { x })
    }
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      st.kill()
    }
  }, [])

  const texto = palavras.join(' · ') + ' · '
  const estilo = contorno ? 'text-transparent [-webkit-text-stroke:1.5px_var(--c-acid)]' : 'text-acid'

  return (
    <div aria-hidden className="relative overflow-hidden border-y border-border py-6 md:py-9">
      <div ref={trilho} className="flex w-max will-change-transform">
        {[0, 1].map((i) => (
          <span key={i} className={`font-display text-[72px] leading-[0.9] whitespace-pre uppercase md:text-[128px] ${estilo}`}>
            {texto}
          </span>
        ))}
      </div>
    </div>
  )
}
