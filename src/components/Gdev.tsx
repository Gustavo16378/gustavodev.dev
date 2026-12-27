import { useRef } from 'react'
import { useReveal } from '../motion/useReveal'
import { gdev } from '../data/gdev'
import { Botao, IconeTech, Rotulo } from './Ui'
import { Fundo } from './Fundo'

/** A empresa dele: apresenta a GDEV TECH e leva pro site dela. */
export function Gdev() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)

  return (
    <section ref={ref} id="gdev" aria-labelledby="t-gdev" className="secao-clara tema-claro mx-auto max-w-[1376px] px-6 pt-[120px] md:px-8 md:pt-[clamp(96px,16svh,200px)]">
      <Fundo claro />
      <div className="grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-start md:gap-16">
        <div className="flex flex-col gap-6 md:gap-8">
          <Rotulo>// a empresa</Rotulo>
          <h2 id="t-gdev" data-revelar className="m-0">
            <img src="/gdev/logo-claro.svg" alt="GDEV TECH" width={488} height={138} loading="lazy" className="block h-auto w-[280px] md:w-[440px]" />
          </h2>
          {gdev.paragrafos.map((p, i) => (
            <p key={p} data-revelar className={`m-0 leading-relaxed md:leading-normal ${i === 0 ? 'text-[19px] text-bone md:text-[22px]' : 'text-base text-muted md:text-lg'}`}>
              {p}
            </p>
          ))}
          <div data-revelar className="hidden items-center gap-3.5 md:flex">
            <Botao href={gdev.url} cheio externo>
              Conhecer a GDEV TECH
            </Botao>
            <a
              href={gdev.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2.5 border border-edge px-4 text-[15px] text-bone no-underline transition-[border-color,color] duration-300 hover:border-acid hover:text-acid"
            >
              <IconeTech nome="instagram" tamanho={18} />
              Instagram @gdevtech
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-6 md:gap-7">
          <a data-revelar href={gdev.url} target="_blank" rel="noopener noreferrer" className="levanta block aspect-[1920/930] overflow-hidden border border-edge">
            <img
              src="/gdev/site.webp?v=2"
              srcSet="/gdev/site-800.webp?v=2 800w, /gdev/site.webp?v=2 1920w"
              sizes="(min-width: 768px) 50vw, calc(100vw - 48px)"
              alt="Abertura do site da GDEV TECH"
              width={1920}
              height={1116}
              loading="lazy"
              data-parallax="0.08"
              className="relative -top-[10%] block h-[120%] w-full object-cover"
            />
          </a>
          <ul className="m-0 list-none border-b border-border p-0">
            {gdev.frentes.map((f) => (
              <li key={f.titulo} data-revelar className="flex flex-col gap-1.5 border-t border-border py-5 md:grid md:grid-cols-[220px_1fr] md:gap-5 md:py-4">
                <span className="text-[17px] font-medium text-bone md:text-lg">{f.titulo}</span>
                <span className="text-[15px] leading-relaxed text-muted md:text-base md:leading-normal">{f.texto}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 md:hidden">
            <Botao href={gdev.url} cheio externo>
              Conhecer a GDEV TECH
            </Botao>
            <a
              href={gdev.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2.5 border border-edge text-[15px] text-bone no-underline"
            >
              <IconeTech nome="instagram" tamanho={18} />
              Instagram @gdevtech
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
