import { useRef } from 'react'
import { useReveal } from '../motion/useReveal'
import { porDentro, type ProjetoPorDentro } from '../data/porDentro'
import { gdev } from '../data/gdev'
import { CabecalhoSecao } from './Ui'
import { Fundo } from './Fundo'

function Imagem({ p }: { p: ProjetoPorDentro }) {
  return (
    <figure data-revelar className="relative m-0 flex flex-col gap-4">
      {/* Celular: o print do celular dentro de um aparelho. Computador: o print largo. */}
      <div className="flex h-[360px] justify-center overflow-hidden border border-border bg-surface pt-5 md:hidden">
        <img
          src={p.extraCelular?.src ?? p.print.celular}
          alt={p.extraCelular?.alt ?? p.print.alt}
          width={480}
          height={1039}
          loading="lazy"
          className="h-auto w-[200px] self-start rounded-[22px] border-[6px] border-shell"
        />
      </div>
      <div className="hidden aspect-[16/10] overflow-hidden border border-edge bg-surface md:block">
        <img src={p.print.desktop} alt={p.print.alt} width={1200} height={750} loading="lazy" className="block size-full object-cover object-top" />
      </div>
      {p.extraCelular ? (
        <img
          src={p.extraCelular.src}
          alt=""
          width={480}
          height={1039}
          loading="lazy"
          className="absolute -right-6 bottom-2 hidden w-[170px] rounded-[22px] border-[6px] border-shell shadow-[0_30px_60px_rgb(0_0_0/0.6)] md:block"
        />
      ) : null}
      <figcaption className="hidden font-mono text-xs text-muted md:block">{p.print.legenda}</figcaption>
    </figure>
  )
}

function Projeto({ p, invertido }: { p: ProjetoPorDentro; invertido: boolean }) {
  return (
    <article
      aria-labelledby={`p-${p.id}`}
      className={`grid gap-9 border-t border-border pt-12 pb-16 md:gap-14 md:py-14 ${invertido ? 'md:grid-cols-[0.85fr_1.15fr]' : 'md:grid-cols-[1.15fr_0.85fr]'}`}
    >
      <div className={invertido ? 'md:order-2' : ''}>
        <Imagem p={p} />
      </div>
      <div className="flex flex-col gap-7 md:gap-7">
        <div className="flex flex-col gap-2.5">
          <span data-revelar className="font-mono text-[11px] text-acid md:text-xs">
            {p.selo}
          </span>
          <h3 id={`p-${p.id}`} data-titulo className="m-0 font-display text-[72px] leading-[0.86] uppercase md:text-[96px]">
            <span className="-mt-[0.16em] block overflow-hidden pt-[0.16em] pb-[0.04em]">
              <span data-linha className="block">
                {p.nome}
              </span>
            </span>
          </h3>
          <p data-revelar className="m-0 text-base leading-relaxed text-muted md:text-lg md:leading-normal">
            {p.linha}
          </p>
        </div>
        <dl data-revelar className="m-0 grid grid-cols-[72px_1fr] font-mono text-xs leading-normal md:grid-cols-[92px_1fr] md:text-[13px]">
          {p.camadas.map((c, i) => {
            const ultima = i === p.camadas.length - 1 ? 'border-b' : ''
            return (
              <div key={c.nome} className="contents">
                <dt className={`border-t border-border py-3 text-muted md:py-3 ${ultima}`}>{c.nome}</dt>
                <dd className={`m-0 border-t border-border py-3 text-bone md:py-3 ${ultima}`}>{c.valor}</dd>
              </div>
            )
          })}
        </dl>
        <p data-revelar className="m-0 text-base leading-relaxed text-bone md:text-[17px]">
          <span className="text-acid">A decisão:</span> {p.decisao}
        </p>
        <div data-revelar className="flex items-baseline gap-3 md:gap-3.5">
          <span data-contar={/^\d+$/.test(p.numero.valor) ? p.numero.valor : undefined} className="font-display text-[56px] leading-[0.86] text-acid tabular-nums md:text-[64px]">
            {p.numero.valor}
          </span>
          <span className="text-[15px] text-muted md:text-base">{p.numero.legenda}</span>
        </div>
        <div data-revelar className="flex gap-5 font-mono text-xs md:gap-6 md:text-[13px]">
          <a href={p.caseUrl ?? gdev.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-bone hover:text-acid">
            case na GDEV TECH →
          </a>
          {p.repo ? (
            <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-bone hover:text-acid">
              código no github →
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}

export function PorDentro() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)

  return (
    <section ref={ref} id="por-dentro" aria-labelledby="t-dentro" className="mx-auto max-w-[1376px] px-6 pt-[120px] md:px-8 md:pt-[clamp(96px,16svh,200px)]">
      <Fundo brilho={[15, 12]} />
      <CabecalhoSecao
        id="t-dentro"
        rotulo="// por dentro"
        linhas={['Por dentro', 'do que eu fiz']}
        texto="Três projetos contados pelo lado técnico: as camadas, a decisão que mais pesou e o número que mostra o cuidado. O case completo, com o resultado pro cliente, fica no site da GDEV TECH."
      />
      <div className="md:border-b md:border-border">
        {porDentro.map((p, i) => (
          <Projeto key={p.id} p={p} invertido={i % 2 === 1} />
        ))}
      </div>
    </section>
  )
}
