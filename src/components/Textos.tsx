import { useRef } from 'react'
import { useReveal } from '../motion/useReveal'
import { posts, temas, minutosDeLeitura, dataCurta } from '../data/blog'
import { CabecalhoSecao } from './Ui'
import { Fundo } from './Fundo'
import { CapaPost } from './blog/CapaPost'

/** O blog na home: o texto mais lido em destaque largo, os três mais recentes em cards e os temas. */
export function Textos() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)

  const destaque = posts.find((p) => p.maisLido) ?? posts[0]
  const recentes = posts.filter((p) => p !== destaque).slice(0, 3)

  return (
    <section
      ref={ref}
      id="textos"
      aria-labelledby="t-textos"
      className="secao-clara tema-claro mx-auto max-w-[1376px] px-6 pt-[120px] md:px-8 md:pt-[clamp(96px,15svh,180px)]"
    >
      <Fundo claro />
      <CabecalhoSecao
        id="t-textos"
        rotulo="// blog"
        linhas={['Como eu', 'penso']}
        texto="Escrevo sobre os problemas de back-end que aparecem em projeto de verdade: o que deu errado, o que eu fiz e por que fiz assim."
      />

      <a
        data-revelar
        href={`/blog/${destaque.slug}`}
        className="levanta group flex flex-col border border-border bg-surface no-underline md:flex-row"
      >
        <div className="aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[min(380px,42svh)] md:w-[58%] md:flex-none">
          <CapaPost capa={destaque.capa} />
        </div>
        <span className="flex flex-col justify-between gap-6 p-6 md:p-10">
          <span className="flex flex-col gap-4">
            <span className="font-mono text-[11px] text-acid md:text-xs">
              mais lido no LinkedIn · {destaque.temas[0]} · {minutosDeLeitura(destaque)} min
            </span>
            <span className="text-[26px] leading-[1.15] font-medium text-bone md:text-[clamp(28px,2.6vw,40px)]">{destaque.titulo}</span>
            <span className="text-base leading-relaxed text-muted md:text-[17px]">{destaque.resumo}</span>
          </span>
          <span className="font-mono text-xs text-acid md:text-[13px]">
            ler o texto <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
          </span>
        </span>
      </a>

      <ul className="m-0 mt-5 grid list-none gap-5 p-0 md:mt-6 md:grid-cols-3 md:gap-6">
        {recentes.map((p) => (
          <li key={p.slug} data-revelar>
            <a href={`/blog/${p.slug}`} className="levanta flex h-full flex-col border border-border bg-surface no-underline">
              <div className="aspect-[16/10] overflow-hidden border-b border-border">
                <CapaPost capa={p.capa} />
              </div>
              <span className="flex flex-col gap-3 p-5 md:p-6">
                <span className="font-mono text-[11px] text-muted md:text-xs">
                  {dataCurta(p.data)} · {p.temas[0]} · {minutosDeLeitura(p)} min
                </span>
                <span className="text-xl leading-snug font-medium text-bone md:text-[22px]">{p.titulo}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div data-revelar className="mt-8 flex flex-col gap-5 border-y border-dashed border-edge py-6 md:mt-10 md:flex-row md:items-center md:justify-between">
        <nav aria-label="Temas do blog" className="flex flex-wrap gap-2 font-mono text-xs">
          {temas.slice(0, 6).map((t) => (
            <a
              key={t}
              href={`/blog?tema=${encodeURIComponent(t)}`}
              className="inline-flex min-h-11 items-center border border-edge px-3.5 text-bone no-underline transition-[border-color,color] duration-300 hover:border-acid hover:text-acid"
            >
              {t}
            </a>
          ))}
        </nav>
        <a href="/blog" className="inline-flex min-h-11 items-center font-mono text-[13px] text-acid no-underline">
          ver todos os {posts.length} textos →
        </a>
      </div>
    </section>
  )
}
