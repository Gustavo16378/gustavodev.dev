import { useRef, useState } from 'react'
import { useReveal } from '../motion/useReveal'
import { contact, cvs, social } from '../data/contact'
import { gdev } from '../data/gdev'
import { Rotulo } from './Ui'
import { Fundo } from './Fundo'

export function Contato() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)
  const [copiado, setCopiado] = useState(false)
  // o mailto não faz nada em quem não tem programa de e-mail: o clique também copia o endereço e avisa
  const copiar = () => {
    navigator.clipboard?.writeText(contact.email).then(
      () => {
        setCopiado(true)
        window.setTimeout(() => setCopiado(false), 3000)
      },
      () => {},
    )
  }
  const linkedin = social.find((s) => s.label === 'linkedin')
  const github = social.find((s) => s.label === 'github')

  return (
    <section ref={ref} id="contato" aria-labelledby="t-contato" className="mx-auto max-w-[1376px] px-6 pt-[140px] pb-28 md:px-8 md:pt-[clamp(110px,18svh,220px)] md:pb-24">
      <Fundo brilho={[50, 45]} />
      <Rotulo>// contato</Rotulo>
      <h2 id="t-contato" data-titulo className="mt-5 mb-0 font-display text-[13.3vw] leading-[0.86] uppercase md:text-[clamp(80px,8.9vw,128px)]">
        <a href={`mailto:${contact.email}`} onClick={copiar} className="block text-bone no-underline transition-[color] duration-200 hover:text-acid">
          <span className="-mt-[0.16em] block overflow-hidden pt-[0.16em] pb-[0.04em]">
            <span data-linha className="block">
              gustavo@
            </span>
          </span>
          <span className="-mt-[0.16em] block overflow-hidden pt-[0.16em] pb-[0.04em]">
            <span data-linha className="block">
              gustavodev.dev
            </span>
          </span>
        </a>
      </h2>
      <p aria-live="polite" className="mt-3 mb-0 min-h-5 font-mono text-[13px] text-acid">
        {copiado ? 'e-mail copiado' : ''}
      </p>
      <div className="mt-8 flex flex-col gap-6 border-t border-border pt-4 md:mt-14 md:grid md:grid-cols-[1fr_auto] md:items-end md:gap-10 md:pt-8">
        <div data-revelar className="flex flex-wrap gap-x-6 font-mono text-[13px] md:gap-8 md:text-sm">
          {[
            { label: 'linkedin', href: linkedin?.url },
            { label: 'github', href: github?.url },
            { label: 'whatsapp', href: contact.whatsappUrl },
            { label: 'currículo', href: cvs[0].href },
          ].map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-bone hover:text-acid">
              {l.label} →
            </a>
          ))}
        </div>
        <a
          data-revelar
          href={gdev.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col gap-2.5 border border-border p-[18px] no-underline transition-[border-color] duration-300 hover:border-edge md:max-w-[520px] md:flex-row md:items-center md:gap-[18px] md:px-6"
        >
          <span className="text-[15px] leading-relaxed text-muted md:text-base md:leading-normal">
            Precisa de site, sistema, redes ou atendimento com IA na sua empresa? Isso eu faço pela <span className="text-bone">GDEV TECH</span>.
          </span>
          <span className="font-mono text-xs whitespace-nowrap text-acid md:text-[13px]">ir pra lá →</span>
        </a>
      </div>
      <p className="mt-12 mb-0 font-mono text-[11px] text-muted md:mt-16 md:text-xs">gustavodev.dev · feito por mim, do design ao deploy</p>
    </section>
  )
}
