import { useEffect, useRef } from 'react'
import { gsap } from '../motion/gsap'
import { prefersReducedMotion } from '../motion/reducedMotion'
import { onIntroDone } from '../motion/intro'
import { Botao } from './Ui'

export function Abertura() {
  const fotoRef = useRef<HTMLImageElement>(null)
  const textoRef = useRef<HTMLDivElement>(null)

  // Entra quando o preloader termina: a foto sobe com mola e o texto aparece logo atrás.
  useEffect(() => {
    if (prefersReducedMotion()) return
    const alvos = [fotoRef.current, textoRef.current].filter(Boolean)
    gsap.set(fotoRef.current, { yPercent: 12, opacity: 0 })
    gsap.set(textoRef.current, { y: 24, opacity: 0 })
    const cancelar = onIntroDone(() => {
      gsap.to(fotoRef.current, { yPercent: 0, opacity: 1, duration: 1.4, ease: 'elastic.out(1, 0.8)' })
      gsap.to(textoRef.current, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.25 })
    })
    return () => {
      cancelar()
      gsap.set(alvos, { clearProps: 'transform,opacity' })
    }
  }, [])

  return (
    <section
      id="abertura"
      aria-label="Abertura"
      // celular: a abertura inteira (nome, foto, texto e botões) cabe numa tela
      className="relative max-md:flex max-md:h-svh max-md:min-h-[560px] max-md:flex-col"
    >
      <div className="relative mx-auto w-full max-w-[1376px] overflow-hidden px-5 max-md:min-h-0 max-md:flex-1 md:h-[max(820px,100svh)] md:px-8">
        <h1 className="absolute top-[88px] left-5 z-[1] m-0 font-display text-[30vw] leading-[0.86] uppercase md:top-[120px] md:left-8 md:text-[min(18.75vw,270px)]">
          <span className="block text-bone">Gustavo</span>
          <span className="block text-acid">Dev</span>
        </h1>
        <img
          ref={fotoRef}
          src="/foto/mao-sem-fundo.webp"
          srcSet="/foto/mao-sem-fundo-640.webp 640w, /foto/mao-sem-fundo.webp 966w"
          sizes="(min-width: 768px) 540px, 360px"
          alt="Gustavo estendendo a mão na direção de quem vê"
          width={966}
          height={1369}
          fetchPriority="high"
          className="absolute right-[-36px] bottom-0 z-[2] h-[min(480px,64svh)] w-auto will-change-transform md:right-[clamp(24px,13vw,190px)] md:h-[min(760px,88svh)]"
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 z-[3] h-[200px] bg-linear-to-t from-bg from-30% to-transparent md:hidden" />

        <div ref={textoRef} className="absolute bottom-14 left-8 z-[3] hidden w-[430px] flex-col gap-6 md:flex">
          <p className="m-0 text-[21px] leading-normal text-bone">
            Dev full-stack. Aqui eu mostro como construo: as decisões de código, os textos que escrevo e o que eu faço por gosto.
          </p>
          <div className="flex gap-3.5">
            <Botao href="#textos" cheio>
              Ler os textos
            </Botao>
            <Botao href="#por-dentro">Ver por dentro</Botao>
          </div>
        </div>
      </div>

      {/* Celular: texto e botões embaixo da foto. */}
      <div className="relative z-[4] -mt-24 flex flex-col gap-5 px-5 pb-6 md:hidden">
        <p className="m-0 text-lg leading-normal text-bone">
          Dev full-stack. Aqui eu mostro como construo: as decisões de código, os textos que escrevo e o que eu faço por gosto.
        </p>
        <div className="flex gap-2.5">
          <Botao href="#textos" cheio className="flex-1">
            Ler os textos
          </Botao>
          <Botao href="#por-dentro" className="flex-1">
            Ver por dentro
          </Botao>
        </div>
      </div>
    </section>
  )
}
