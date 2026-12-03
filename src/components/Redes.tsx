import { useRef } from 'react'
import { useReveal } from '../motion/useReveal'
import { social } from '../data/contact'
import { CabecalhoSecao, IconeTech } from './Ui'
import { Fundo } from './Fundo'

/** LinkedIn não tem ícone livre: maleta de traço, no mesmo tamanho dos outros. */
function IconeLinkedin({ tamanho }: { tamanho: number }) {
  return (
    <svg aria-hidden width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" stroke="var(--c-bone)" strokeWidth="1.6" className="flex-none">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
    </svg>
  )
}

export function Redes() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)

  return (
    <section ref={ref} id="redes" aria-labelledby="t-redes" className="secao-clara tema-claro mx-auto max-w-[1376px] px-6 pt-[120px] md:px-8 md:pt-[clamp(96px,16svh,200px)]">
      <Fundo claro />
      <CabecalhoSecao
        id="t-redes"
        rotulo="// redes"
        linhas={['Onde mais', 'me achar']}
        texto="Cada rede tem um papel. O LinkedIn é pros textos, o GitHub pro código e o Instagram pros projetos em vídeo."
      />
      <ul className="m-0 grid list-none gap-3 p-0 md:grid-cols-4 md:gap-5">
        {social.map((r) => (
          <li key={r.label} data-revelar>
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="levanta group flex h-full items-center gap-4 border border-border bg-surface p-[18px] no-underline transition-[border-color] duration-300 hover:border-edge md:min-h-[240px] md:flex-col md:items-stretch md:justify-between md:gap-10 md:p-7"
            >
              <span className="flex items-center justify-between md:w-full">
                {r.icone ? <IconeTech nome={r.icone} tamanho={28} /> : <IconeLinkedin tamanho={28} />}
                <span aria-hidden className="hidden font-mono text-[13px] text-acid transition-transform duration-300 group-hover:translate-x-1 md:inline">
                  →
                </span>
              </span>
              <span className="flex flex-1 flex-col gap-1 md:flex-none md:gap-2">
                <span className="hidden font-mono text-xs text-muted md:block">{r.rede}</span>
                <span className="text-lg font-medium text-bone md:text-2xl">{r.handle}</span>
                <span className="text-sm leading-relaxed text-muted md:text-[15px] md:leading-normal">{r.papel}</span>
              </span>
              <span aria-hidden className="font-mono text-[13px] text-acid md:hidden">
                →
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
