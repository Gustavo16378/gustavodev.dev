import { useRef } from 'react'
import { useReveal } from '../motion/useReveal'
import { historia, timeline } from '../data/timeline'
import { cvs } from '../data/contact'
import { Botao, Rotulo, TituloSecao } from './Ui'
import { Fundo } from './Fundo'

export function Historia() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)

  return (
    <section
      ref={ref}
      id="historia"
      aria-labelledby="t-hist"
      className="mx-auto max-w-[1376px] px-6 pt-[120px] md:px-8 md:pt-[clamp(96px,16svh,200px)]"
    >
      <Fundo brilho={[20, 35]} />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-[0.8fr_1.2fr] md:gap-[72px]">
        <div className="flex flex-col gap-5">
          <Rotulo>// minha história</Rotulo>
          <TituloSecao id="t-hist" linhas={['Minha', 'história']} />
          <img
            data-revelar
            src="/foto/maos-juntas-sem-fundo.webp"
            srcSet="/foto/maos-juntas-sem-fundo-640.webp 640w, /foto/maos-juntas-sem-fundo.webp 823w"
            sizes="(min-width: 768px) 440px, 100vw"
            alt="Gustavo com as mãos juntas, olhando pra câmera"
            width={823}
            height={1052}
            loading="lazy"
            className="mt-1 block aspect-[4/3] h-auto w-full object-cover object-[50%_18%] md:mt-3 md:aspect-auto md:h-auto md:max-w-[440px]"
          />
        </div>
        <div className="flex flex-col gap-8 md:gap-9 md:pt-10">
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
          {/* Celular: a linha do tempo vira uma faixa que desliza pro lado, em vez de oito tópicos empilhados. */}
          <div data-revelar className="-mx-6 md:hidden">
            <p className="m-0 flex justify-between px-6 pb-4 font-mono text-[11px] text-muted">
              <span>linha do tempo</span>
              <span aria-hidden>arraste →</span>
            </p>
            <ol className="m-0 flex snap-x snap-mandatory list-none gap-3 overflow-x-auto scroll-px-6 px-6 pb-2 [scrollbar-width:none]">
              {timeline.map((t, i) => (
                <li
                  key={t.when}
                  className="relative flex w-[68vw] max-w-[280px] flex-none snap-start flex-col gap-2 border-t border-border pt-5"
                >
                  <span
                    aria-hidden
                    className={`absolute -top-[4px] left-0 size-[7px] ${i === timeline.length - 1 ? 'bg-acid' : 'bg-edge'}`}
                  />
                  <span className="font-mono text-xs text-acid">{t.when}</span>
                  <span className="text-[15px] leading-snug text-bone">{t.what}</span>
                </li>
              ))}
            </ol>
          </div>
          <ul className="m-0 hidden list-none border-b border-border p-0 md:block">
            {timeline.map((t) => (
              <li key={t.when} data-revelar className="grid grid-cols-[190px_1fr] gap-5 border-t border-border py-5">
                <span className="font-mono text-[13px] text-acid">{t.when}</span>
                <span className="text-[17px] leading-snug text-bone">{t.what}</span>
              </li>
            ))}
          </ul>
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
    </section>
  )
}
