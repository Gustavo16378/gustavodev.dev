import { useRef } from 'react'
import { useReveal } from '../motion/useReveal'
import { laboratorio, type Experimento } from '../data/laboratorio'
import { CabecalhoSecao } from './Ui'

/** Desenho do disco de luz em volta do buraco negro (no lugar da captura, até gravar o projeto rodando). */
function DesenhoBuracoNegro() {
  return (
    <svg viewBox="0 0 420 260" className="h-auto w-[86%] max-w-[420px]" role="img" aria-label="Desenho de um buraco negro com disco de luz em volta">
      <ellipse cx="210" cy="140" rx="196" ry="38" fill="none" stroke="var(--c-acid)" strokeOpacity="0.35" strokeWidth="14" />
      <ellipse cx="210" cy="140" rx="176" ry="30" fill="none" stroke="var(--c-acid)" strokeOpacity="0.7" strokeWidth="6" />
      <path d="M110 132 A100 100 0 0 1 310 132" fill="none" stroke="var(--c-acid)" strokeOpacity="0.75" strokeWidth="10" />
      <circle cx="210" cy="132" r="72" fill="var(--c-deep)" />
      <circle cx="210" cy="132" r="76" fill="none" stroke="var(--c-bone)" strokeOpacity="0.7" strokeWidth="2" />
      <path d="M14 146 A196 38 0 0 0 406 146" fill="none" stroke="var(--c-acid)" strokeWidth="9" />
    </svg>
  )
}

function DesenhoMapaDeCalor() {
  return (
    <svg viewBox="0 0 260 260" className="size-[180px] md:size-[260px]" role="img" aria-label="Mapa de calor de posições num mapa do jogo">
      <rect x="20" y="20" width="220" height="220" fill="none" stroke="var(--c-edge)" />
      <path d="M20 100 H120 V20 M140 240 V150 H240 M80 240 V180 H20" fill="none" stroke="var(--c-edge)" />
      <circle cx="96" cy="66" r="34" fill="var(--c-acid)" fillOpacity="0.22" />
      <circle cx="96" cy="66" r="16" fill="var(--c-acid)" fillOpacity="0.5" />
      <circle cx="182" cy="196" r="40" fill="var(--c-acid)" fillOpacity="0.18" />
      <circle cx="182" cy="196" r="18" fill="var(--c-acid)" fillOpacity="0.45" />
      <circle cx="58" cy="210" r="12" fill="var(--c-acid)" fillOpacity="0.35" />
      <circle cx="170" cy="70" r="6" fill="var(--c-bone)" />
      <circle cx="130" cy="130" r="6" fill="var(--c-bone)" />
    </svg>
  )
}

function Visual({ id }: { id: Experimento['id'] }) {
  if (id === 'buraco-negro')
    return (
      <div className="flex h-[200px] items-center justify-center overflow-hidden bg-deep md:h-[300px]">
        <DesenhoBuracoNegro />
      </div>
    )
  if (id === 'cs2')
    return (
      <div className="flex h-[200px] items-center justify-center bg-bg md:h-[300px]">
        <DesenhoMapaDeCalor />
      </div>
    )
  return (
    <div className="flex h-[200px] justify-center overflow-hidden bg-bg pt-4 md:h-[300px] md:pt-6">
      <img
        src="/prints/dentro/torra-cardapio-mobile-480.webp"
        alt="Cardápio digital no celular"
        width={480}
        height={1039}
        loading="lazy"
        className="h-auto w-[110px] self-start rounded-[14px] border-4 border-shell md:w-[150px] md:rounded-2xl md:border-[5px]"
      />
    </div>
  )
}

export function Laboratorio() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)

  return (
    <section ref={ref} id="laboratorio" aria-labelledby="t-lab" className="mx-auto max-w-[1376px] px-5 pt-[120px] md:px-8 md:pt-[200px]">
      <CabecalhoSecao
        id="t-lab"
        rotulo="// laboratório"
        linhas={['Por gosto']}
        texto="O que eu construo sem cliente nenhum pedindo. É onde eu testo física, dados e ideias que ainda não viraram produto."
      />
      <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-[1.3fr_1fr_1fr] md:gap-6">
        {laboratorio.map((e) => {
          const conteudo = (
            <>
              <Visual id={e.id} />
              <span className="flex flex-col gap-2.5">
                <span className="font-mono text-[11px] text-acid md:text-xs">{e.tag}</span>
                <span className="text-[22px] leading-tight font-medium text-bone md:text-[28px]">{e.titulo}</span>
                <span className="text-[15px] leading-normal text-muted md:text-base">{e.texto}</span>
              </span>
            </>
          )
          const caixa = 'flex h-full flex-col gap-4 border border-border bg-surface p-4 md:gap-[22px] md:p-6'
          return (
            <li key={e.id} data-revelar>
              {e.url ? (
                <a href={e.url} target="_blank" rel="noopener noreferrer" className={`${caixa} no-underline transition-[border-color] duration-300 hover:border-edge`}>
                  {conteudo}
                </a>
              ) : (
                <div className={caixa}>{conteudo}</div>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
