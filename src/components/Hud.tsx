import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '../motion/gsap'
import { useMagnetic } from '../motion/useMagnetic'
import { navigateTo } from '../motion/navigate'
import { pad2, sections } from '../data/sections'

const clockFormat = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'America/Araguaina',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
})

const edge = {
  top: 'calc(env(safe-area-inset-top) + 16px)',
  bottom: 'calc(env(safe-area-inset-bottom) + 16px)',
  left: 'calc(env(safe-area-inset-left) + 16px)',
  right: 'calc(env(safe-area-inset-right) + 16px)',
}

interface HudProps {
  /** As seções abaixo do hero montam depois: refaz os triggers de seção atual quando chegam. */
  sectionsReady: boolean
  menuOpen: boolean
  onMenu: () => void
  onRecruiter: () => void
}

export function Hud({ menuOpen, onMenu, onRecruiter, sectionsReady }: HudProps) {
  const clockRef = useRef<HTMLSpanElement>(null)
  const menuRef = useRef<HTMLButtonElement>(null)
  const recruiterRef = useRef<HTMLButtonElement>(null)
  useMagnetic(menuRef)
  useMagnetic(recruiterRef)
  const [active, setActive] = useState(0)
  // Seção clara embaixo do topo e embaixo do rodapé do HUD: cada metade troca de cor por conta própria.
  const [topoClaro, setTopoClaro] = useState(false)
  const [rodapeClaro, setRodapeClaro] = useState(false)

  // Hora de Palmas: escreve direto no DOM quando o segundo muda, dentro do ticker do GSAP.
  useEffect(() => {
    let last = ''
    const tick = () => {
      const now = clockFormat.format(Date.now())
      if (now !== last && clockRef.current) {
        clockRef.current.textContent = now
        last = now
      }
    }
    tick()
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [])

  // Seção atual: a última cujo topo já passou do meio da tela. Calculado a cada rolagem, então um pulo
  // grande (menu, link) ou uma faixa entre seções não deixa o contador preso na seção errada.
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id))
    const atualizar = () => {
      const meio = window.innerHeight / 2
      let atual = 0
      els.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= meio) atual = i
      })
      setActive(atual)
    }
    atualizar()
    const st = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: atualizar, onRefresh: atualizar })
    return () => st.kill()
  }, [sectionsReady])

  useEffect(() => {
    const claras = sections
      .filter((s) => s.clara)
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => !!el)
    const ctx = gsap.context(() => {
      const acompanhar = (linha: string, definir: (v: boolean) => void) => {
        const ativas = new Set<number>()
        claras.forEach((el, i) =>
          ScrollTrigger.create({
            trigger: el,
            start: `top ${linha}`,
            end: `bottom ${linha}`,
            onToggle: (self) => {
              if (self.isActive) ativas.add(i)
              else ativas.delete(i)
              definir(ativas.size > 0)
            },
          }),
        )
      }
      acompanhar('top+=40', setTopoClaro)
      acompanhar('bottom-=40', setRodapeClaro)
    })
    return () => ctx.revert()
  }, [sectionsReady])

  const current = sections[active]

  return (
    <div
      className="pointer-events-none fixed inset-0 font-mono text-[10px] leading-[1.5] tracking-[0.04em] text-muted select-none md:text-[11px]"
      // camada própria: no Safari e no Chrome do celular, elemento fixo com desfoque pula de lugar quando a barra de endereço some
      style={{ zIndex: 'var(--z-hud)', transform: 'translateZ(0)' }}
    >
      {/* Faixas atrás dos cantos: o conteúdo que passa por baixo desfoca e escurece, e o HUD continua legível. */}
      <div className={`contents ${topoClaro ? 'tema-claro' : ''}`}>
        <div aria-hidden className="hud-band absolute inset-x-0 top-0 h-[76px] md:h-[84px]" />

        {/* Nome: volta pro topo. */}
        <button
          type="button"
          onClick={() => {
            const top = document.getElementById('abertura')
            if (top) navigateTo(top)
          }}
          className="pointer-events-auto absolute -m-2 p-2 text-left"
          style={{ top: edge.top, left: edge.left }}
        >
          <span className="block text-bone">GUSTAVO BARBOSA LIMA</span>
          <span className="block">full-stack · palmas, to</span>
          <span className="sr-only">, voltar pro topo</span>
        </button>

        {/* Computador largo: atalhos pras seções principais, no meio do topo. */}
        <nav aria-label="Seções" className="absolute left-1/2 hidden -translate-x-1/2 gap-7 lg:flex" style={{ top: edge.top }}>
          {sections
            .filter((s) => s.nav)
            .map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  const el = document.getElementById(s.id)
                  if (el) navigateTo(el)
                }}
                className={`pointer-events-auto -m-2 p-2 transition-[color] duration-200 hover:text-acid ${current.id === s.id ? 'text-acid' : 'text-bone'}`}
              >
                {s.label}
              </a>
            ))}
        </nav>

        <div className="absolute flex items-center gap-6" style={{ top: edge.top, right: edge.right }}>
          <button
            ref={recruiterRef}
            type="button"
            onClick={onRecruiter}
            className="pointer-events-auto -my-[7px] hidden min-h-11 rounded-[3px] px-3 text-acid md:block"
            style={{ border: '1px solid var(--c-acid)' }}
          >
            recrutador?
          </button>
          <div className="hidden text-right md:block">
            <p>
              <span ref={clockRef} className="text-bone tabular-nums" /> brt
            </p>
            <p>10°10'S 48°20'W</p>
          </div>
          <button
            ref={menuRef}
            type="button"
            onClick={onMenu}
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
            className="pointer-events-auto -my-[7px] flex min-h-11 items-center gap-2 rounded-[3px] px-3 text-bone"
            style={{ border: '1px solid var(--hud-edge)' }}
          >
            <span aria-hidden className="inline-block size-1.5 bg-acid" />
            menu
          </button>
        </div>
      </div>

      <div className={`contents ${rodapeClaro ? 'tema-claro' : ''}`}>
        <div aria-hidden className="hud-band hud-band-bottom absolute inset-x-0 bottom-0 h-[64px]" />
        <div className="absolute" style={{ bottom: edge.bottom, left: edge.left }} aria-live="polite">
          <p>
            <span className="text-acid">{pad2(active + 1)}</span> / {pad2(sections.length)} · {current.label}
          </p>
        </div>

        {/* Celular: o atalho do recrutador fica no canto de baixo, no alcance do polegar. No desktop ele fica em cima. */}
        <button
          type="button"
          onClick={onRecruiter}
          className="pointer-events-auto absolute -mb-[7px] min-h-11 rounded-[3px] px-3 text-acid md:hidden"
          // Fundo próprio: no pé da faixa o conteúdo ainda passa por baixo e cruzaria o texto do botão.
          style={{
            bottom: edge.bottom,
            right: edge.right,
            border: '1px solid var(--c-acid)',
            background: 'var(--button-ghost)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
          }}
        >
          recrutador?
        </button>

        <div className="absolute hidden items-center gap-2 md:flex" style={{ bottom: edge.bottom, right: edge.right }}>
          <span className="hud-dot inline-block size-1.5 rounded-full bg-acid" aria-hidden />
          <p>status: disponível para projetos e vagas</p>
        </div>
      </div>
    </div>
  )
}
