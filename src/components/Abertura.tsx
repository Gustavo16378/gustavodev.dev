import { useEffect, useRef, useState } from 'react'
import { gsap } from '../motion/gsap'
import { prefersReducedMotion } from '../motion/reducedMotion'
import { onIntroDone } from '../motion/intro'
import { agora, githubUser } from '../data/agora'
import { Botao } from './Ui'

interface Commit {
  mensagem: string
  quando: string
}

const relativo = new Intl.RelativeTimeFormat('pt-BR', { numeric: 'auto' })

function haQuanto(iso: string): string {
  const min = Math.round((Date.now() - new Date(iso).getTime()) / 60000)
  if (min < 60) return relativo.format(-Math.max(min, 1), 'minute')
  const h = Math.round(min / 60)
  if (h < 24) return relativo.format(-h, 'hour')
  return relativo.format(-Math.round(h / 24), 'day')
}

/** Último commit público, da API do GitHub. Falhou ou não tem: o painel fica só com as linhas fixas. */
function useUltimoCommit(): Commit | null {
  const [commit, setCommit] = useState<Commit | null>(null)
  useEffect(() => {
    const ctrl = new AbortController()
    fetch(`https://api.github.com/users/${githubUser}/events/public?per_page=30`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : []))
      .then((eventos: { type: string; created_at: string; payload?: { commits?: { message: string }[] } }[]) => {
        const push = eventos.find((e) => e.type === 'PushEvent' && e.payload?.commits?.length)
        const ultimo = push?.payload?.commits?.at(-1)
        if (push && ultimo) setCommit({ mensagem: ultimo.message.split('\n')[0], quando: push.created_at })
      })
      .catch(() => undefined)
    return () => ctrl.abort()
  }, [])
  return commit
}

function PainelAgora({ className = '' }: { className?: string }) {
  const commit = useUltimoCommit()
  return (
    <aside
      aria-label="O que estou fazendo agora"
      className={`flex flex-col gap-3 border border-border bg-surface/90 p-4 font-mono text-xs leading-relaxed md:px-5 md:py-[18px] ${className}`}
    >
      <span className="flex items-center gap-2 text-acid">
        <span aria-hidden className="hud-dot size-[7px] rounded-full bg-acid" />
        agora
      </span>
      {agora.map((a) => (
        <span key={a.rotulo} className="flex flex-col">
          <span className="text-muted">{a.rotulo}</span>
          <span className="text-bone">{a.texto}</span>
        </span>
      ))}
      {commit ? (
        <span className="flex flex-col border-t border-border pt-2.5">
          <span className="text-muted">último commit · {haQuanto(commit.quando)}</span>
          <span className="text-bone">{commit.mensagem}</span>
        </span>
      ) : null}
    </aside>
  )
}

export function Abertura() {
  const fotoRef = useRef<HTMLImageElement>(null)
  const textoRef = useRef<HTMLDivElement>(null)
  const painelRef = useRef<HTMLDivElement>(null)

  // Entra quando o preloader termina: a foto sobe com mola, o texto e o painel aparecem logo atrás.
  useEffect(() => {
    if (prefersReducedMotion()) return
    const alvos = [fotoRef.current, textoRef.current, painelRef.current].filter(Boolean)
    gsap.set(fotoRef.current, { yPercent: 12, opacity: 0 })
    gsap.set([textoRef.current, painelRef.current], { y: 24, opacity: 0 })
    const cancelar = onIntroDone(() => {
      gsap.to(fotoRef.current, { yPercent: 0, opacity: 1, duration: 1.4, ease: 'elastic.out(1, 0.8)' })
      gsap.to([textoRef.current, painelRef.current], { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.12, delay: 0.25 })
    })
    return () => {
      cancelar()
      gsap.set(alvos, { clearProps: 'transform,opacity' })
    }
  }, [])

  return (
    <section id="abertura" aria-label="Abertura" className="relative">
      <div className="relative mx-auto h-[600px] max-w-[1376px] overflow-hidden px-5 md:h-[max(820px,100svh)] md:px-8">
        <h1 className="absolute top-[88px] left-5 z-[1] m-0 font-display text-[30vw] leading-[0.86] uppercase md:top-[120px] md:left-8 md:text-[min(18.75vw,270px)]">
          <span className="block text-bone">Gustavo</span>
          <span className="block text-acid">Dev</span>
        </h1>
        <img
          ref={fotoRef}
          src="/foto/mao-sem-fundo.webp"
          srcSet="/foto/mao-sem-fundo-640.webp 640w, /foto/mao-sem-fundo.webp 966w"
          sizes="(min-width: 768px) 540px, 360px"
          alt="Gustavo estendendo a mão na direção de quem vê"
          width={966}
          height={1369}
          fetchPriority="high"
          className="absolute right-[-36px] bottom-0 z-[2] h-[480px] w-auto will-change-transform md:right-[clamp(32px,23vw,330px)] md:h-[min(760px,88svh)]"
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 z-[3] h-[200px] bg-linear-to-t from-bg from-30% to-transparent md:hidden" />

        <div ref={textoRef} className="absolute bottom-14 left-8 z-[3] hidden w-[430px] flex-col gap-6 md:flex">
          <p className="m-0 text-[21px] leading-normal text-bone">
            Dev full-stack. Aqui eu mostro como construo: as decisões de código, os textos que escrevo e o que eu faço por gosto.
          </p>
          <div className="flex gap-3.5">
            <Botao href="#textos" cheio>
              Ler os textos
            </Botao>
            <Botao href="#por-dentro">Ver por dentro</Botao>
          </div>
        </div>
        <div ref={painelRef} className="absolute top-[120px] right-8 z-[3] hidden w-[300px] md:block">
          <PainelAgora />
        </div>
      </div>

      {/* Celular: texto, botões e painel embaixo da foto. */}
      <div className="relative z-[4] -mt-24 flex flex-col gap-5 px-5 md:hidden">
        <p className="m-0 text-lg leading-normal text-bone">
          Dev full-stack. Aqui eu mostro como construo: as decisões de código, os textos que escrevo e o que eu faço por gosto.
        </p>
        <div className="flex gap-2.5">
          <Botao href="#textos" cheio className="flex-1">
            Ler os textos
          </Botao>
          <Botao href="#por-dentro" className="flex-1">
            Ver por dentro
          </Botao>
        </div>
        <PainelAgora />
      </div>
    </section>
  )
}
