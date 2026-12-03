import { minutosDeLeitura, dataCurta, versaoCompleta, type Post } from '../../data/blog'
import { CapaPost } from './CapaPost'

/** Foto, nome, data e tempo de leitura: o rodapé de autor que todo artigo tem. */
export function Autor({ p, tamanho = 32 }: { p: Post; tamanho?: number }) {
  return (
    <span className="flex items-center gap-2.5">
      <img
        src="/foto/gustavo-avatar.webp"
        alt=""
        width={tamanho}
        height={tamanho}
        loading="lazy"
        className="flex-none rounded-full bg-border object-cover"
        style={{ width: tamanho, height: tamanho }}
      />
      <span className="flex flex-col leading-tight">
        <span className="text-[13px] font-medium text-bone md:text-sm">Gustavo Barbosa Lima</span>
        <span className="font-mono text-[11px] text-muted">
          {dataCurta(p.data)} · {minutosDeLeitura(p)} min de leitura
        </span>
      </span>
    </span>
  )
}

/** Tema principal e, quando tem, o selo de que o artigo vai além do LinkedIn. */
export function Etiquetas({ p, extra }: { p: Post; extra?: string }) {
  return (
    <span className="flex flex-wrap items-center gap-2 font-mono text-[11px] md:text-xs">
      {extra ? <span className="bg-acid px-2 py-0.5 text-bg">{extra}</span> : null}
      <span className="border border-edge px-2 py-0.5 text-bone">{p.temas[0]}</span>
      {versaoCompleta(p) ? <span className="px-0.5 text-acid">+ código e referências</span> : null}
    </span>
  )
}

/** Card de artigo: capa, etiquetas, título, resumo, autor e "ler artigo". */
export function CardArtigo({ p, destaque, extra, prioridade }: { p: Post; destaque?: boolean; extra?: string; prioridade?: boolean }) {
  return (
    <a href={`/blog/${p.slug}`} className="levanta group flex h-full flex-col border border-border bg-surface no-underline">
      <div
        className={`overflow-hidden border-b border-border ${destaque ? 'aspect-[16/9] md:aspect-auto md:h-[clamp(200px,30svh,330px)]' : 'aspect-[16/9]'}`}
      >
        <CapaPost
          p={p}
          inteira={destaque}
          prioridade={prioridade}
          // no destaque a capa vertical ocupa só a altura da caixa: fica estreita
          sizes={destaque ? '(min-width: 768px) 270px, 45vw' : undefined}
        />
      </div>
      <span className={`flex flex-1 flex-col gap-3.5 ${destaque ? 'p-5 md:p-8' : 'p-5 md:p-6'}`}>
        <Etiquetas p={p} extra={extra} />
        <span
          className={`leading-[1.15] font-medium text-bone ${destaque ? 'text-[24px] md:text-[clamp(26px,2.3vw,34px)]' : 'text-xl md:text-[22px]'}`}
        >
          {p.titulo}
        </span>
        <span className={`leading-relaxed text-muted ${destaque ? 'text-[15px] md:text-[17px]' : 'line-clamp-3 text-[15px]'}`}>
          {p.resumo}
        </span>
        <span className="mt-auto flex items-end justify-between gap-4 pt-2">
          <Autor p={p} />
          <span className="flex-none font-mono text-xs text-acid">
            ler artigo{' '}
            <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </span>
        </span>
      </span>
    </a>
  )
}

/** Linha compacta de artigo, com miniatura do lado: a lista de recentes da home. */
export function LinhaArtigo({ p }: { p: Post }) {
  return (
    <a href={`/blog/${p.slug}`} className="group flex gap-4 py-5 no-underline md:gap-5">
      <div className="aspect-[4/3] w-[34%] max-w-[170px] flex-none self-start overflow-hidden border border-border">
        <CapaPost p={p} sizes="170px" />
      </div>
      <span className="flex min-w-0 flex-col gap-2">
        <span className="font-mono text-[11px] text-muted md:text-xs">
          {p.temas[0]} · {dataCurta(p.data)}
          {versaoCompleta(p) ? <span className="text-acid"> · + código</span> : null}
        </span>
        <span className="text-[17px] leading-snug font-medium text-bone transition-[color] duration-300 group-hover:text-acid md:text-lg">
          {p.titulo}
        </span>
        <span className="hidden text-sm leading-relaxed text-muted lg:line-clamp-2">{p.resumo}</span>
        <span className="font-mono text-[11px] text-muted">{minutosDeLeitura(p)} min de leitura</span>
      </span>
    </a>
  )
}
