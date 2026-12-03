import { useEffect, useRef } from 'react'
import { gsap } from '../motion/gsap'
import { prefersReducedMotion } from '../motion/reducedMotion'
import { useReveal } from '../motion/useReveal'
import { historia, timeline } from '../data/timeline'
import { cvs } from '../data/contact'
import { Botao, Rotulo, TituloSecao } from './Ui'
import { Fundo } from './Fundo'

export function Historia() {
  const ref = useRef<HTMLElement>(null)
  const trilhaRef = useRef<HTMLDivElement>(null)
  useReveal(ref)

  // A trilha acende da esquerda pra direita conforme a linha do tempo atravessa a tela.
  useEffect(() => {
    const trilha = trilhaRef.current?.querySelector('[data-trilho]')
    if (!trilha || prefersReducedMotion()) return
    const tween = gsap.fromTo(
      trilha,
      { scaleX: 0 },
      { scaleX: 1, ease: 'none', scrollTrigger: { trigger: trilhaRef.current, start: 'top 90%', end: 'top 40%', scrub: 0.6 } },
    )
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  return (
    <section
      ref={ref}
      id="historia"
      aria-labelledby="t-hist"
      className="mx-auto max-w-[1376px] px-6 pt-[120px] md:px-8 md:pt-[clamp(96px,16svh,200px)]"
    >
      <Fundo brilho={[20, 35]} />
      {/* Computador: a foto ocupa a coluna da esquerda inteira e o título sobe pra coluna do texto,
          então nenhum dos dois empurra o outro pra baixo. Celular: título, foto e texto, nessa ordem. */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-[0.8fr_1.2fr] md:grid-rows-[auto_1fr] md:gap-x-[72px] md:gap-y-10">
        <div className="flex flex-col gap-5 md:col-start-2 md:row-start-1">
          <Rotulo>// minha história</Rotulo>
          <TituloSecao id="t-hist" linhas={['Minha', 'história']} />
        </div>
        <img
          data-revelar
          src="/foto/maos-juntas-sem-fundo.webp"
          srcSet="/foto/maos-juntas-sem-fundo-640.webp 640w, /foto/maos-juntas-sem-fundo.webp 823w"
          sizes="(min-width: 768px) 440px, min(400px, 100vw)"
          alt="Gustavo com as mãos juntas, olhando pra câmera"
          width={823}
          height={1052}
          loading="lazy"
          className="mt-1 block h-auto w-full max-w-[400px] md:col-start-1 md:row-span-2 md:row-start-1 md:mt-0 md:max-w-[440px] md:self-end md:justify-self-start md:[mask-image:linear-gradient(to_bottom,black_82%,transparent)]"
        />
        <div className="flex flex-col gap-8 md:col-start-2 md:row-start-2 md:gap-9">
          <div className="flex flex-col gap-5 md:gap-[18px]">
            {historia.map((p, i) => (
              <p
                key={p}
                data-revelar
                className={`m-0 leading-relaxed md:leading-normal ${i > 0 && i < historia.length - 1 ? 'hidden md:block' : ''} ${i === 0 ? 'text-lg md:text-[21px]' : 'text-[17px] md:text-[19px]'} ${i === 0 || i === historia.length - 1 ? 'text-bone' : 'text-soft'}`}
              >
                {p}
              </p>
            ))}
          </div>
          <div data-revelar className="flex flex-col gap-2.5 min-[420px]:flex-row md:gap-3.5">
            {cvs.map((cv, i) => (
              <Botao key={cv.href} href={cv.href} cheio={i === 0}>
                <span>{cv.longo}</span>
                <span className="sr-only"> em PDF</span>
              </Botao>
            ))}
          </div>
        </div>
      </div>
      {/* Linha do tempo: no celular uma faixa que desliza pro lado; no computador uma trilha de ponta a ponta,
          que vai se acendendo em âmbar enquanto a seção passa. */}
      <div data-revelar className="-mx-6 mt-12 md:mx-0 md:mt-12">
        <p className="m-0 flex justify-between px-6 pb-4 font-mono text-[11px] text-muted md:px-0 md:pb-8 md:text-xs">
          <span>linha do tempo</span>
          <span aria-hidden className="md:hidden">
            arraste →
          </span>
        </p>
        <div ref={trilhaRef} className="relative">
          <span aria-hidden className="absolute inset-x-0 top-0 hidden h-px bg-border md:block" />
          <span aria-hidden data-trilho className="absolute inset-x-0 top-0 hidden h-px origin-left bg-acid md:block" />
          <ol className="m-0 flex snap-x snap-mandatory list-none gap-3 overflow-x-auto scroll-px-6 px-6 pb-2 [scrollbar-width:none] md:grid md:snap-none md:grid-cols-8 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
            {timeline.map((t, i) => {
              const ultimo = i === timeline.length - 1
              return (
                <li
                  key={t.when}
                  className="relative flex w-[68vw] max-w-[280px] flex-none snap-start flex-col gap-2 border-t border-border pt-5 md:w-auto md:max-w-none md:border-t-0 md:pt-8"
                >
                  <span
                    aria-hidden
                    data-pop
                    className={`absolute left-0 ${
                      ultimo
                        ? '-top-[4px] size-[7px] bg-acid md:-top-[6px] md:size-[13px] md:rounded-full md:shadow-[0_0_0_7px_rgb(255_138_31/0.18)]'
                        : '-top-[4px] size-[7px] bg-edge md:size-[9px] md:rounded-full md:border md:border-acid md:bg-bg'
                    }`}
                  />
                  <span className="font-mono text-xs text-acid">{t.when}</span>
                  <span className={`text-[15px] leading-snug ${ultimo ? 'font-medium text-bone' : 'text-bone md:text-soft'}`}>
                    {t.what}
                  </span>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
