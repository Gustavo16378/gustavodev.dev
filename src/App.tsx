import { startTransition, useCallback, useEffect, useState } from 'react'
import { LenisProvider } from './motion/useLenis'
import { navigateTo } from './motion/navigate'
import { useOverlayState } from './components/useDialog'
import type { SectionId } from './data/sections'
import { Hud } from './components/Hud'
import { Grain } from './components/Grain'
import { Cursor } from './components/Cursor'
import { Preloader } from './components/Preloader'
import { Menu } from './components/Menu'
import { Abertura } from './components/Abertura'
import { Textos } from './components/Textos'
import { PorDentro } from './components/PorDentro'
import { Laboratorio } from './components/Laboratorio'
import { Stack } from './components/Stack'
import { Gdev } from './components/Gdev'
import { Historia } from './components/Historia'
import { Redes } from './components/Redes'
import { Contato } from './components/Contato'
import { RecruiterPanel } from './components/RecruiterPanel'
import { Faixa } from './components/Faixa'

const FaixaStack = () => <Faixa palavras={['Java', 'Quarkus', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Cloudflare', 'Docker']} />
const FaixaCamadas = () => <Faixa contorno palavras={['tela', 'api', 'banco', 'deploy', 'app']} />

/** Seções abaixo da abertura, na ordem da página. Montam uma por quadro (ver App). */
const SECTIONS = [Textos, PorDentro, Laboratorio, FaixaStack, Stack, Gdev, Historia, Redes, FaixaCamadas, Contato]

export default function App() {
  const { open: menuOpen, show: openMenu, hide: closeMenu } = useOverlayState()

  const navigate = useCallback(
    (id: SectionId) => {
      closeMenu()
      const target = document.getElementById(id)
      if (target) navigateTo(target)
    },
    [closeMenu],
  )

  const recruiter = useOverlayState()
  const { show: showRecruiter } = recruiter
  // Do HUD ou do menu: fecha o menu (se aberto) e abre o painel.
  const openRecruiter = useCallback(() => {
    closeMenu()
    showRecruiter()
  }, [closeMenu, showRecruiter])

  // A abertura monta primeiro; as outras seções entram uma por quadro, pra não travar a digitação do preloader,
  // que cobre esse tempo.
  const [mounted, setMounted] = useState(0)
  const sectionsReady = mounted === SECTIONS.length
  useEffect(() => {
    if (sectionsReady) return
    const id = requestAnimationFrame(() => startTransition(() => setMounted((n) => n + 1)))
    return () => cancelAnimationFrame(id)
  }, [mounted, sectionsReady])

  return (
    <LenisProvider>
      <a
        href="#textos"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[10002] focus:bg-acid focus:px-4 focus:py-3 focus:text-bg"
      >
        ir ao conteúdo
      </a>
      <Hud menuOpen={menuOpen} onMenu={openMenu} onRecruiter={openRecruiter} sectionsReady={sectionsReady} />
      <main>
        <Abertura />
        {/* A lista só cresce e nunca muda de ordem: a posição serve de chave. */}
        {SECTIONS.slice(0, mounted).map((Section, i) => (
          <Section key={i} />
        ))}
      </main>
      <Grain sectionsReady={sectionsReady} />
      <Menu open={menuOpen} onClose={closeMenu} onNavigate={navigate} onRecruiter={openRecruiter} />
      <RecruiterPanel open={recruiter.open} onClose={recruiter.hide} />
      <Preloader pageReady={sectionsReady} />
      <Cursor />
    </LenisProvider>
  )
}
