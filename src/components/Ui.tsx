import type { ReactNode } from 'react'

/** Título gigante em Tanker: cada linha numa máscara, pra subir na entrada (ver useReveal). */
export function TituloSecao({ id, linhas, className = '' }: { id: string; linhas: string[]; className?: string }) {
  return (
    <h2
      id={id}
      data-titulo
      className={`m-0 font-display text-[clamp(64px,14vw,88px)] leading-[0.86] uppercase md:text-[clamp(72px,min(10.4vw,14svh),150px)] ${className}`}
    >
      {linhas.map((l) => (
        <span key={l} className="-mt-[0.16em] block overflow-hidden pt-[0.16em] pb-[0.04em]">
          <span data-linha className="block will-change-transform">
            {l}
          </span>
        </span>
      ))}
    </h2>
  )
}

/** Rótulo em mono acima do título (// textos). */
export function Rotulo({ children }: { children: ReactNode }) {
  return <span className="font-mono text-xs text-acid md:text-[13px]">{children}</span>
}

/** Cabeçalho padrão das seções: rótulo e título à esquerda, texto à direita no computador. */
export function CabecalhoSecao({ id, rotulo, linhas, texto }: { id: string; rotulo: string; linhas: string[]; texto?: string }) {
  return (
    <div className="mb-14 grid gap-7 md:mb-[clamp(40px,6svh,56px)] md:grid-cols-2 md:items-end md:gap-16">
      <div className="flex flex-col gap-5">
        <Rotulo>{rotulo}</Rotulo>
        <TituloSecao id={id} linhas={linhas} />
      </div>
      {texto ? (
        <p data-revelar className="m-0 max-w-[500px] text-[17px] leading-relaxed text-muted md:text-[19px]">
          {texto}
        </p>
      ) : null}
    </div>
  )
}

/** Botão cheio (âmbar) ou de contorno. Sempre com 48px de altura pra o dedo. */
export function Botao({
  href,
  children,
  cheio = false,
  externo = false,
  className = '',
}: {
  href: string
  children: ReactNode
  cheio?: boolean
  externo?: boolean
  className?: string
}) {
  const base = 'inline-flex min-h-12 items-center justify-center px-[22px] text-[15px] no-underline md:text-base'
  const cor = cheio
    ? 'bg-acid font-medium text-bg'
    : 'border border-edge text-bone transition-[border-color,color] duration-200 hover:border-acid hover:text-acid'
  return (
    <a href={href} className={`${base} ${cor} ${className}`} {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  )
}

/** Ícone de uma tecnologia (public/icones/). Sem ícone, um marcador âmbar no mesmo espaço. */
export function IconeTech({ nome, tamanho = 22 }: { nome?: string; tamanho?: number }) {
  if (!nome) {
    return (
      <span aria-hidden className="flex flex-none items-center justify-center" style={{ width: tamanho, height: tamanho }}>
        <span className="size-1.5 bg-acid" />
      </span>
    )
  }
  // a logo vira máscara: pinta na cor da marca, ou na cor do texto quando a marca é escura demais pro fundo
  const url = `url(/icones/${nome}.svg)`
  return (
    <span
      aria-hidden
      className="block flex-none"
      style={{
        width: tamanho,
        height: tamanho,
        backgroundColor: COR_MARCA[nome] ?? 'currentColor',
        maskImage: url,
        WebkitMaskImage: url,
        maskSize: 'contain',
        WebkitMaskSize: 'contain',
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskPosition: 'center',
        WebkitMaskPosition: 'center',
      }}
    />
  )
}

/** Cor oficial de cada logo. Expo, Render, GitHub e Instagram ficam de fora: no fundo escuro sumiriam, então usam a cor do texto. */
const COR_MARCA: Record<string, string> = {
  react: '#61DAFB',
  typescript: '#3178C6',
  javascript: '#F7DF1E',
  tailwindcss: '#06B6D4',
  gsap: '#0AE448',
  java: '#E76F00',
  springboot: '#6DB33F',
  quarkus: '#4695EB',
  nodedotjs: '#5FA04E',
  postgresql: '#4169E1',
  mysql: '#4479A1',
  cloudflare: '#F38020',
  hibernate: '#7C8B92',
  flyway: '#E02B2B',
  rabbitmq: '#FF6600',
  docker: '#2496ED',
  githubactions: '#2088FF',
  git: '#F03C2E',
  junit5: '#25A162',
  figma: '#F24E1E',
  swagger: '#85EA2D',
  claude: '#D97757',
}
