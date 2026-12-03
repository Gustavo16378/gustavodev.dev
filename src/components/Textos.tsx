import { useRef } from 'react'
import { useReveal } from '../motion/useReveal'
import { destaque, outros } from '../data/textos'
import { CabecalhoSecao } from './Ui'
import { Fundo } from './Fundo'

/** A parte de blog: o texto mais recente em destaque e os outros em lista. */
export function Textos() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)

  return (
    <section ref={ref} id="textos" aria-labelledby="t-textos" className="secao-clara tema-claro mx-auto max-w-[1376px] px-6 pt-[120px] md:px-8 md:pt-[180px]">
      <Fundo claro />
      <CabecalhoSecao
        id="t-textos"
        rotulo="// textos"
        linhas={['Como eu', 'penso']}
        texto="Escrevo sobre os problemas de back-end que aparecem em projeto de verdade: o que deu errado, o que eu fiz e por que fiz assim."
      />
      <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:gap-10">
        <a
          data-revelar
          href={destaque.url ?? '#textos'}
          className="group flex flex-col justify-between gap-5 border border-border bg-surface p-6 no-underline transition-[border-color] duration-300 hover:border-edge md:min-h-[460px] md:gap-10 md:p-10"
        >
          <span className="font-mono text-[11px] text-muted md:text-xs">mais recente · {destaque.tema}</span>
          <span className="flex flex-col gap-4 md:gap-5">
            <span className="text-[28px] leading-[1.15] font-medium text-bone md:text-[44px] md:leading-[1.1]">{destaque.titulo}</span>
            <span className="text-base leading-relaxed text-muted md:text-lg">{destaque.resumo}</span>
          </span>
          <span className="font-mono text-xs text-acid md:text-[13px]">
            ler o texto <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
          </span>
        </a>
        <ul className="m-0 flex list-none flex-col p-0">
          {outros.map((t, i) => (
            <li key={t.titulo} data-revelar className={`border-t border-border ${i === outros.length - 1 ? 'border-b' : ''}`}>
              {t.emBreve ? (
                <div className="flex flex-col gap-2 py-5 text-muted md:py-[26px]">
                  <span className="font-mono text-[11px] text-acid md:text-xs">em breve · {t.tema}</span>
                  <span className="text-xl leading-tight md:text-2xl">{t.titulo}</span>
                </div>
              ) : (
                <a href={t.url ?? '#textos'} className="flex flex-col gap-2 py-5 text-bone no-underline transition-[color] duration-200 hover:text-acid md:py-[26px]">
                  <span className="font-mono text-[11px] text-muted md:text-xs">{t.tema}</span>
                  <span className="text-xl leading-tight md:text-2xl">{t.titulo}</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
