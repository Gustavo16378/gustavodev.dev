import { useRef } from 'react'
import { useReveal } from '../motion/useReveal'
import { laboratorio, type Experimento } from '../data/laboratorio'
import { CabecalhoSecao } from './Ui'
import { Fundo } from './Fundo'

function Visual({ id }: { id: Experimento['id'] }) {
  if (id === 'buraco-negro')
    return (
      <div className="h-[200px] overflow-hidden bg-deep md:h-[300px]">
        <img
          src="/prints/buraco-negro.webp"
          alt="Buraco negro com o disco de luz entortado pela gravidade, rodando no navegador"
          width={970}
          height={590}
          loading="lazy"
          data-parallax="0.08"
          className="relative -top-[10%] block h-[120%] w-full object-cover"
        />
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
    <section ref={ref} id="laboratorio" aria-labelledby="t-lab" className="secao-clara tema-claro mx-auto max-w-[1376px] px-6 pt-[120px] md:px-8 md:pt-[clamp(96px,16svh,200px)]">
      <Fundo claro />
      <CabecalhoSecao
        id="t-lab"
        rotulo="// laboratório"
        linhas={['Por gosto']}
        texto="O que eu construo sem cliente nenhum pedindo. É onde eu testo física e ideias que ainda não viraram produto."
      />
      <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-[1.4fr_1fr] md:gap-6">
        {laboratorio.map((e) => {
          const conteudo = (
            <>
              <Visual id={e.id} />
              <span className="flex flex-col gap-2.5">
                <span className="font-mono text-[11px] text-acid md:text-xs">{e.tag}</span>
                <span className="text-[22px] leading-tight font-medium text-bone md:text-[28px]">{e.titulo}</span>
                <span className="text-[15px] leading-relaxed text-muted md:text-base md:leading-normal">{e.texto}</span>
              </span>
              {e.url ? <span className="mt-auto font-mono text-xs text-acid md:text-[13px]">ver no ar →</span> : null}
            </>
          )
          const caixa = 'levanta flex h-full flex-col gap-4 border border-border bg-surface p-4 md:gap-[22px] md:p-6'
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
