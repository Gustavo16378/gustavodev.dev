/**
 * Camada de fundo de uma seção, atrás do conteúdo e de ponta a ponta da tela.
 * Escuro: grade milimetrada e um brilho âmbar que flutua com a rolagem. Claro: papel com pontinhos.
 * `brilho` é a posição do brilho em % (esquerda, topo).
 */
export function Fundo({ claro = false, brilho = [70, 20] }: { claro?: boolean; brilho?: [number, number] }) {
  if (claro) return <div aria-hidden className="fundo fundo-papel" />
  return (
    <div aria-hidden className="fundo fundo-grade">
      <div className="fundo-brilho" data-parallax="0.25" style={{ left: `${brilho[0]}%`, top: `${brilho[1]}%`, translate: '-50% -50%' }} />
    </div>
  )
}
