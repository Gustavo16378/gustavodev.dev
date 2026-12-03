import { useRef } from 'react'
import { useReveal } from '../motion/useReveal'
import { stackGroups } from '../data/stack'
import { CabecalhoSecao, IconeTech } from './Ui'
import { Fundo } from './Fundo'

export function Stack() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)

  return (
    <section ref={ref} id="stack" aria-labelledby="t-stack" className="mx-auto max-w-[1376px] px-6 pt-[120px] md:px-8 md:pt-[clamp(96px,16svh,200px)]">
      <Fundo brilho={[85, 25]} />
      <CabecalhoSecao
        id="t-stack"
        rotulo="// stack"
        linhas={['O que eu', 'domino']}
        texto="Da tela ao servidor. Tudo aqui eu já usei em projeto que está no ar ou em código que dá pra abrir no meu GitHub."
      />
      <div className="grid gap-9 md:grid-cols-2 md:gap-x-10 md:gap-y-12 lg:grid-cols-4">
        {stackGroups.map((g) => (
          <div key={g.label} data-revelar className="flex flex-col gap-3.5">
            <h3 className="m-0 font-mono text-xs font-normal text-acid md:text-[13px]">{g.label}</h3>
            <ul className="m-0 list-none p-0">
              {g.items.map((it) => (
                <li key={it.nome} className="flex items-center gap-3.5 border-t border-border py-3 transition-[background-color] duration-300 hover:bg-[var(--row-hover)] md:py-3">
                  <span data-pop className="flex">
                    <IconeTech nome={it.icone} />
                  </span>
                  <span className="flex-1 text-[17px] text-bone md:text-[19px]">{it.nome}</span>
                  {it.detalhe ? <span className="text-right font-mono text-[11px] text-muted">{it.detalhe}</span> : null}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
