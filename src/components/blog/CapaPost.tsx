import type { Capa } from '../../data/blog'

const FOTOS = {
  mao: { src: '/foto/mao-sem-fundo.webp', srcSet: '/foto/mao-sem-fundo-640.webp 640w, /foto/mao-sem-fundo.webp 966w' },
  maos: {
    src: '/foto/maos-juntas-sem-fundo.webp',
    srcSet: '/foto/maos-juntas-sem-fundo-640.webp 640w, /foto/maos-juntas-sem-fundo.webp 823w',
  },
}

/**
 * Capa de um artigo do blog, no estilo capa de vídeo: manchete grande, a foto e uma etiqueta com a ideia central.
 * Tem cores próprias (não segue o tema da seção) e mede tudo pelo tamanho da caixa (cq*), então serve de card
 * e de capa larga sem trocar nada. Na miniatura (`mini`) saem o rótulo e a etiqueta, e a manchete cresce.
 */
export function CapaPost({ capa, mini = false, className = '' }: { capa: Capa; mini?: boolean; className?: string }) {
  // A manchete ocupa a parte da esquerda: o tamanho sai da linha mais comprida, pra nunca invadir a foto.
  const maior = Math.max(...capa.linhas.map((l) => l.length))
  const largura = mini ? 66 : 60
  const tamanho = Math.min(mini ? 15 : 11, largura / (maior * 0.46))
  const foto = FOTOS[capa.foto]

  return (
    <div
      aria-hidden
      className={`relative size-full overflow-hidden [container-type:size] ${className}`}
      style={{
        backgroundColor: '#0f0d0b',
        backgroundImage:
          'radial-gradient(circle at 80% 42%, rgb(255 138 31 / 0.22) 0, transparent 52%), linear-gradient(to right, rgb(255 138 31 / 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 138 31 / 0.05) 1px, transparent 1px)',
        backgroundSize: 'auto, 5cqw 5cqw, 5cqw 5cqw',
        color: '#f5f2ec',
      }}
    >
      <img
        src={foto.src}
        srcSet={foto.srcSet}
        sizes="(min-width: 768px) 420px, 280px"
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute right-[-2cqw] bottom-0 h-[96cqh] w-auto max-w-none"
      />
      <div className="absolute inset-0 flex flex-col justify-between" style={{ padding: mini ? '7cqh 6cqw' : '7cqh 5cqw' }}>
        {mini ? null : (
          <span className="font-mono text-[max(9px,min(2.2cqw,4cqh))] tracking-[0.06em] text-[#ff8a1f] uppercase">
            {'// '}
            {capa.rotulo}
          </span>
        )}
        <span className="flex flex-col" style={{ fontSize: `min(${tamanho}cqw, ${mini ? 24 : 17}cqh)`, width: `${largura}cqw` }}>
          {capa.linhas.map((l, i) => (
            <span
              key={l}
              className="font-display leading-[0.9] uppercase [text-shadow:0_0.04em_0.25em_rgb(0_0_0/0.6)]"
              style={{ color: i === capa.destaque ? '#ff8a1f' : '#f5f2ec' }}
            >
              {l}
            </span>
          ))}
        </span>
        {mini ? (
          <span />
        ) : (
          <span className="w-fit bg-[#ff8a1f] px-[1.4cqw] py-[0.8cqh] font-mono text-[max(9px,min(2cqw,3.6cqh))] font-bold text-[#0f0d0b]">
            {capa.etiqueta}
          </span>
        )}
      </div>
    </div>
  )
}
