import type { Capa } from '../../data/blog'

/**
 * Capa de um texto do blog, desenhada em código com a mesma manchete do card do LinkedIn.
 * Tem cores próprias (não segue o tema da seção) e mede tudo pelo tamanho da caixa (cq*),
 * então serve de card e de capa larga sem trocar nada. Na miniatura (`mini`) sai o rodapé e a manchete cresce.
 */
export function CapaPost({ capa, mini = false, className = '' }: { capa: Capa; mini?: boolean; className?: string }) {
  const cores = capa.claro
    ? { fundo: '#ede6da', texto: '#1a1613', destaque: '#c25a00', apagado: '#6b6158', linha: 'rgb(26 22 19 / 0.07)' }
    : { fundo: '#0f0d0b', texto: '#f5f2ec', destaque: '#ff8a1f', apagado: '#a89d92', linha: 'rgb(255 138 31 / 0.07)' }

  return (
    <div
      aria-hidden
      className={`relative size-full overflow-hidden [container-type:size] ${className}`}
      style={{
        background: cores.fundo,
        color: cores.texto,
        backgroundImage: `linear-gradient(to right, ${cores.linha} 1px, transparent 1px), linear-gradient(to bottom, ${cores.linha} 1px, transparent 1px)`,
        backgroundSize: '6cqw 6cqw',
      }}
    >
      <div className="absolute inset-0 flex flex-col justify-between p-[6cqw]">
        <span
          className={`font-mono tracking-[0.06em] uppercase ${mini ? 'truncate text-[max(8px,5.5cqw)]' : 'text-[max(9px,min(2.6cqw,4.4cqh))]'}`}
          style={{ color: cores.destaque }}
        >
          {'// '}
          {capa.rotulo}
        </span>
        <span className="flex flex-col">
          {capa.linhas.map((l, i) => (
            <span
              key={l}
              className={`font-display leading-[0.88] uppercase ${mini ? 'text-[min(13cqw,20cqh)]' : 'text-[min(10.5cqw,17cqh)]'}`}
              style={{ color: i === capa.destaque ? cores.destaque : cores.texto }}
            >
              {l}
            </span>
          ))}
        </span>
        <span
          className={`justify-between font-mono ${mini ? 'hidden' : 'flex'} text-[max(8px,min(2cqw,3.4cqh))]`}
          style={{ color: cores.apagado }}
        >
          <span>Gustavo Barbosa Lima</span>
          <span>gustavodev.dev</span>
        </span>
      </div>
    </div>
  )
}
