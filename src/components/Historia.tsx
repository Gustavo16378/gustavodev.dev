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
    <section ref={ref} id="historia" aria-labelledby="t-hist" className="mx-auto max-w-[1376px] px-6 pt-[120px] md:px-8 md:pt-[clamp(96px,16svh,200px)]">
      <Fundo brilho={[20, 35]} />
      <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:gap-[72px]">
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
            className="mt-1 block h-auto w-full md:mt-3 md:max-w-[440px]"
          />
        </div>
        <div className="flex flex-col gap-8 md:gap-9 md:pt-10">
          <div className="flex flex-col gap-5 md:gap-[18px]">
            {historia.map((p, i) => (
              <p
                key={p}
                data-revelar
                className={`m-0 leading-relaxed md:leading-normal ${i === 0 ? 'text-lg md:text-[21px]' : 'text-[17px] md:text-[19px]'} ${i === 0 || i === historia.length - 1 ? 'text-bone' : 'text-soft'}`}
              >
                {p}
              </p>
            ))}
          </div>
          <ul className="m-0 list-none border-b border-border p-0">
            {timeline.map((t) => (
              <li key={t.when} data-revelar className="flex flex-col gap-1.5 border-t border-border py-5 md:grid md:grid-cols-[190px_1fr] md:gap-5">
                <span className="font-mono text-xs text-acid md:text-[13px]">{t.when}</span>
                <span className="text-base leading-snug text-bone md:text-[17px]">{t.what}</span>
              </li>
            ))}
          </ul>
          <div data-revelar className="flex flex-col gap-2.5 md:flex-row md:gap-3.5">
            {cvs.map((cv, i) => (
              <Botao key={cv.href} href={cv.href} cheio={i === 0}>
                <span lang={cv.lang}>{cv.longo}</span>
                <span className="sr-only"> em PDF</span>
              </Botao>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
