import { useEffect, useRef } from 'react'
import { getLenis } from '../motion/useLenis'

/**
 * Barra de rolagem do site, no lugar da cinza do navegador: um trilho fino na borda direita com o
 * marcador em âmbar. Cresce quando o mouse chega perto, dá pra arrastar o marcador e clicar no trilho
 * pra ir direto até aquele ponto. Só aparece com mouse (no celular o sistema já usa a barra que some).
 * A roda, o teclado e o toque continuam com a rolagem normal da página.
 */
export function BarraRolagem() {
  const trilhoRef = useRef<HTMLDivElement>(null)
  const marcadorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const trilho = trilhoRef.current
    const marcador = marcadorRef.current
    if (!trilho || !marcador) return

    const MIN = 48
    let altura = 0
    let curso = 0

    // Com a rolagem travada (preloader, menu aberto) o html fica com overflow: clip e o scrollHeight dele
    // encolhe pra altura da tela; o do body continua com a página inteira.
    const alturaTotal = () => Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)
    const maximo = () => alturaTotal() - window.innerHeight

    const medir = () => {
      const tela = window.innerHeight
      const total = alturaTotal()
      const sobra = total - tela
      trilho.style.display = sobra > 4 ? '' : 'none'
      altura = Math.max(MIN, (tela / total) * tela)
      curso = tela - altura
      marcador.style.height = `${altura}px`
      posicionar()
    }

    const posicionar = () => {
      const m = maximo()
      const y = m > 0 ? (window.scrollY / m) * curso : 0
      marcador.style.transform = `translate3d(0, ${y}px, 0)`
    }

    // Vai até a posição; o Lenis, quando a página usa, anda junto com o resto das animações.
    const irPara = (y: number, imediato: boolean) => {
      const lenis = getLenis()
      if (lenis) lenis.scrollTo(y, { immediate: imediato, force: true })
      else window.scrollTo({ top: y, behavior: imediato ? 'instant' : 'smooth' })
    }

    let arrastando = false
    let inicioPonteiro = 0
    let inicioScroll = 0

    const aoApertarMarcador = (e: PointerEvent) => {
      e.preventDefault()
      e.stopPropagation()
      arrastando = true
      inicioPonteiro = e.clientY
      inicioScroll = window.scrollY
      marcador.setPointerCapture(e.pointerId)
      trilho.dataset.ativo = ''
    }
    const aoMover = (e: PointerEvent) => {
      if (!arrastando || curso <= 0) return
      const delta = ((e.clientY - inicioPonteiro) / curso) * maximo()
      irPara(Math.min(maximo(), Math.max(0, inicioScroll + delta)), true)
    }
    const aoSoltar = (e: PointerEvent) => {
      if (!arrastando) return
      arrastando = false
      if (marcador.hasPointerCapture(e.pointerId)) marcador.releasePointerCapture(e.pointerId)
      delete trilho.dataset.ativo
    }
    const aoClicarTrilho = (e: PointerEvent) => {
      if (e.target === marcador || curso <= 0) return
      const alvo = (e.clientY - altura / 2) / curso
      irPara(Math.min(1, Math.max(0, alvo)) * maximo(), false)
    }

    marcador.addEventListener('pointerdown', aoApertarMarcador)
    marcador.addEventListener('pointermove', aoMover)
    marcador.addEventListener('pointerup', aoSoltar)
    marcador.addEventListener('pointercancel', aoSoltar)
    trilho.addEventListener('pointerdown', aoClicarTrilho)
    window.addEventListener('scroll', posicionar, { passive: true })
    window.addEventListener('resize', medir)
    // a página cresce enquanto as seções montam e as imagens chegam
    // (o body nem sempre muda de tamanho: o conteúdo cresce dentro do #root)
    const observador = new ResizeObserver(medir)
    observador.observe(document.body)
    const raiz = document.getElementById('root')
    if (raiz) observador.observe(raiz)
    // destravar a rolagem troca a classe do html sem mudar tamanho nenhum
    const classes = new MutationObserver(medir)
    classes.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style'] })
    medir()

    return () => {
      marcador.removeEventListener('pointerdown', aoApertarMarcador)
      marcador.removeEventListener('pointermove', aoMover)
      marcador.removeEventListener('pointerup', aoSoltar)
      marcador.removeEventListener('pointercancel', aoSoltar)
      trilho.removeEventListener('pointerdown', aoClicarTrilho)
      window.removeEventListener('scroll', posicionar)
      window.removeEventListener('resize', medir)
      observador.disconnect()
      classes.disconnect()
    }
  }, [])

  return (
    <div ref={trilhoRef} aria-hidden data-cursor="drag" className="barra-rolagem">
      <div ref={marcadorRef} className="barra-rolagem-marcador" />
    </div>
  )
}
