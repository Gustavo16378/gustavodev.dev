import type { Post } from '../../data/blog'

/**
 * Capa de um artigo: o card que foi junto no post do LinkedIn (vertical, 4:5).
 * Em card e miniatura ele preenche a caixa a partir do topo, onde fica a manchete.
 * Inteira (topo do artigo), aparece completo sobre um fundo feito da própria imagem desfocada.
 */
export function CapaPost({ p, inteira = false, className = '' }: { p: Post; inteira?: boolean; className?: string }) {
  const src = `/capas/${p.slug}.webp`
  const srcSet = `/capas/${p.slug}-540.webp 540w, /capas/${p.slug}.webp 1080w`

  if (!inteira) {
    return (
      <img
        src={src}
        srcSet={srcSet}
        sizes="(min-width: 768px) 480px, 100vw"
        alt=""
        loading="lazy"
        decoding="async"
        width={1080}
        height={1350}
        className={`block size-full bg-[#0f0d0b] object-cover object-top ${className}`}
      />
    )
  }

  return (
    <div className={`relative size-full overflow-hidden bg-[#0f0d0b] ${className}`}>
      <img
        src={`/capas/${p.slug}-540.webp`}
        alt=""
        aria-hidden
        className="absolute inset-0 size-full scale-110 object-cover opacity-45 blur-2xl"
      />
      <img
        src={src}
        srcSet={srcSet}
        sizes="(min-width: 768px) 560px, 90vw"
        alt={`Card do post no LinkedIn: ${p.titulo}`}
        width={1080}
        height={1350}
        fetchPriority="high"
        className="relative mx-auto block h-full w-auto object-contain md:py-[3%] drop-shadow-[0_24px_48px_rgb(0_0_0/0.5)]"
      />
    </div>
  )
}
