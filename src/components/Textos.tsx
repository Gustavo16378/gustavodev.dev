import { useRef } from 'react'
import { useReveal } from '../motion/useReveal'
import { posts, temas, dataCurta } from '../data/blog'
import { CabecalhoSecao } from './Ui'
import { Fundo } from './Fundo'
import { CardArtigo, LinhaArtigo } from './blog/CardsBlog'

/** O blog na home: barra de blog, o artigo mais lido em destaque, os recentes do lado e os temas. */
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
        linhas={['Blog']}
        texto="Artigos sobre os problemas de back-end que aparecem em projeto de verdade: o que deu errado, o que eu fiz e por quê. Os marcados com “+ código e referências” vão além do que saiu no LinkedIn."
      />

      {/* Barra do blog: quem escreve, quantos artigos e o caminho pra lista toda. */}
      <div
        data-revelar
        className="mb-6 flex flex-col gap-3 border-y-2 border-double border-edge py-3.5 font-mono text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between md:mb-8 md:text-xs"
      >
        <span className="flex items-center gap-2.5">
          <img
            src="/foto/gustavo-avatar.webp"
            alt=""
            width={24}
            height={24}
            loading="lazy"
            className="size-6 rounded-full bg-border object-cover"
          />
          <span>
            por <span className="text-bone">Gustavo Barbosa Lima</span> · {posts.length} artigos · último em {dataCurta(posts[0].data)}
          </span>
        </span>
        <a href="/blog" className="inline-flex min-h-11 items-center text-acid no-underline sm:min-h-0">
          todos os artigos →
        </a>
      </div>

      <div className="grid gap-8 md:grid-cols-[1.3fr_1fr] md:gap-10">
        <div data-revelar>
          <CardArtigo p={destaque} destaque extra="mais lido" />
        </div>
        <div data-revelar className="flex flex-col">
          <h3 className="m-0 border-b border-border pb-3 font-mono text-xs font-normal text-acid">recentes</h3>
          <ul className="m-0 list-none divide-y divide-border p-0">
            {recentes.map((p) => (
              <li key={p.slug}>
                <LinhaArtigo p={p} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        data-revelar
        className="mt-8 flex flex-col gap-5 border-t border-dashed border-edge pt-6 md:mt-10 md:flex-row md:items-center md:justify-between"
      >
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
          ler os {posts.length} artigos →
        </a>
      </div>
    </section>
  )
}
