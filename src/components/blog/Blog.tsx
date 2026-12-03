import { useEffect, useMemo, useState } from 'react'
import { posts, temas, versaoCompleta, type Post, type Bloco } from '../../data/blog'
import { CapaPost } from './CapaPost'
import { Autor, CardArtigo } from './CardsBlog'
import { NotFound } from '../NotFound'

const DOMINIO = 'https://gustavodev.dev'

/** Título, descrição e canônico da página do blog aberta (o build já gera o HTML certo; isso cobre a troca no navegador). */
function usePagina(titulo: string, descricao: string, caminho: string) {
  useEffect(() => {
    document.title = titulo
    const definir = (sel: string, attr: string, v: string) => document.querySelector(sel)?.setAttribute(attr, v)
    definir('meta[name="description"]', 'content', descricao)
    definir('link[rel="canonical"]', 'href', DOMINIO + caminho)
    definir('meta[property="og:title"]', 'content', titulo)
    definir('meta[property="og:description"]', 'content', descricao)
    definir('meta[property="og:url"]', 'content', DOMINIO + caminho)
  }, [titulo, descricao, caminho])
}

function Topo() {
  return (
    <header className="mx-auto flex max-w-[1376px] items-center justify-between gap-4 px-6 py-5 font-mono text-[11px] md:px-8 md:text-xs">
      <a href="/" className="flex flex-col gap-1 no-underline">
        <span className="text-bone">GUSTAVO BARBOSA LIMA</span>
        <span className="text-muted">dev full-stack · palmas, to</span>
      </a>
      <nav aria-label="Blog" className="flex items-center gap-5">
        <a href="/blog" className="inline-flex min-h-11 items-center text-bone no-underline hover:text-acid">
          blog
        </a>
        <a href="/" className="inline-flex min-h-11 items-center text-acid no-underline">
          ← site
        </a>
      </nav>
    </header>
  )
}

function Lista() {
  const inicial = new URLSearchParams(window.location.search).get('tema')
  const [tema, setTema] = useState<string | null>(inicial && temas.includes(inicial) ? inicial : null)
  const lista = useMemo(() => (tema ? posts.filter((p) => p.temas.includes(tema)) : posts), [tema])
  usePagina(
    'Blog · Gustavo Barbosa Lima',
    'Artigos sobre back-end, arquitetura, banco de dados e carreira, a partir do que aparece em projeto de verdade.',
    '/blog',
  )

  const escolher = (t: string | null) => {
    setTema(t)
    const url = t ? `/blog?tema=${encodeURIComponent(t)}` : '/blog'
    window.history.replaceState(null, '', url)
  }

  return (
    <main className="mx-auto max-w-[1376px] px-6 pt-10 pb-28 md:px-8 md:pt-16">
      <div className="mb-10 grid gap-6 md:mb-14 md:grid-cols-2 md:items-end md:gap-16">
        <div className="flex flex-col gap-5">
          <span className="font-mono text-xs text-acid md:text-[13px]">{'// blog'}</span>
          <h1 className="m-0 font-display text-[clamp(64px,14vw,88px)] leading-[0.86] uppercase md:text-[clamp(72px,min(10.4vw,14svh),150px)]">
            Blog
          </h1>
        </div>
        <p className="m-0 max-w-[520px] text-[17px] leading-relaxed text-muted md:text-[19px]">
          Artigos sobre back-end, banco de dados, arquitetura e carreira, a partir do que aparece em projeto de verdade. Todos começaram no
          LinkedIn, e os marcados com “+ código e referências” vão mais fundo aqui.
        </p>
      </div>

      <nav aria-label="Filtrar por tema" className="mb-8 flex flex-wrap gap-2 font-mono text-xs md:mb-10">
        {[null, ...temas.slice(0, 10)].map((t) => {
          const ativo = t === tema
          return (
            <button
              key={t ?? 'todos'}
              type="button"
              aria-pressed={ativo}
              onClick={() => escolher(t)}
              className={`inline-flex min-h-11 items-center border px-3.5 transition-[border-color,color,background-color] duration-300 ${
                ativo ? 'border-bone bg-bone text-bg' : 'border-edge text-bone hover:border-acid hover:text-acid'
              }`}
            >
              {t ?? 'todos'}
            </button>
          )
        })}
      </nav>

      <ul className="m-0 grid list-none gap-5 p-0 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {lista.map((p, i) => (
          <li key={p.slug}>
            <CardArtigo p={p} extra={p.maisLido ? 'mais lido' : undefined} prioridade={i === 0} />
          </li>
        ))}
      </ul>
    </main>
  )
}

function BlocoTexto({ b }: { b: Bloco }) {
  if (typeof b === 'string') return <p className="m-0">{b}</p>
  if ('titulo' in b) return <h2 className="m-0 mt-4 text-[26px] leading-tight font-medium text-bone md:text-[30px]">{b.titulo}</h2>
  if ('codigo' in b)
    return (
      <pre className="m-0 overflow-x-auto border border-[#2e2924] bg-[#0f0d0b] p-5 font-mono text-[13px] leading-relaxed text-[#f5f2ec] md:p-6 md:text-[14px]">
        <code>{b.codigo}</code>
      </pre>
    )
  return (
    <ul className="m-0 flex flex-col gap-3 pl-5">
      {b.lista.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  )
}

function PaginaPost({ p }: { p: Post }) {
  usePagina(`${p.titulo} · Gustavo Barbosa Lima`, p.resumo, `/blog/${p.slug}`)
  const i = posts.indexOf(p)
  const proximo = posts[(i + 1) % posts.length]
  const ultimo = p.corpo[p.corpo.length - 1]
  const temPergunta = typeof ultimo === 'string' && ultimo.trim().endsWith('?')
  const corpo = temPergunta ? p.corpo.slice(0, -1) : p.corpo

  return (
    <main className="pb-28">
      <article className="flex flex-col items-center">
        <div className="flex w-full max-w-[820px] flex-col gap-6 px-6 pt-10 pb-10 md:px-8 md:pt-16">
          <a href="/blog" className="font-mono text-xs text-acid no-underline">
            ← blog
          </a>
          <span className="flex flex-wrap gap-2 font-mono text-[11px] text-muted md:text-xs">
            {p.temas.map((t) => (
              <a
                key={t}
                href={`/blog?tema=${encodeURIComponent(t)}`}
                className="border border-edge px-2.5 py-1 text-muted no-underline hover:text-acid"
              >
                {t}
              </a>
            ))}
          </span>
          <h1 className="m-0 text-[clamp(34px,5vw,58px)] leading-[1.08] font-medium tracking-[-0.01em] text-bone">{p.titulo}</h1>
          <p className="m-0 text-lg leading-relaxed text-muted md:text-xl">{p.resumo}</p>
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
            <Autor p={p} tamanho={44} />
            <a
              href={p.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-muted no-underline hover:text-acid"
            >
              publicado primeiro no LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="w-full max-w-[1180px] px-6 md:px-8">
          <div className="aspect-[4/5] overflow-hidden border border-border md:aspect-[16/9]">
            <CapaPost p={p} inteira prioridade />
          </div>
        </div>

        <div className="flex w-full max-w-[760px] flex-col gap-6 px-6 pt-12 text-[18px] leading-[1.75] text-soft md:px-8 md:pt-16 md:text-[19px]">
          {corpo.map((b, k) => (
            <BlocoTexto key={k} b={b} />
          ))}
          {versaoCompleta(p) ? (
            <>
              <div className="mt-10 flex flex-col gap-3 border-t-2 border-double border-edge pt-8">
                <span className="w-fit bg-acid px-2.5 py-1 font-mono text-xs text-bg">além do LinkedIn</span>
                <p className="m-0 text-base leading-relaxed text-muted">
                  O post acabava aí em cima. Daqui pra baixo é o que não coube lá: o código, os detalhes e onde ler mais.
                </p>
              </div>
              {p.aprofundamento!.map((b, k) => (
                <BlocoTexto key={`a${k}`} b={b} />
              ))}
            </>
          ) : null}
          {p.referencias?.length ? (
            <section aria-labelledby="t-refs" className="mt-6 flex flex-col gap-4">
              <h2 id="t-refs" className="m-0 font-mono text-sm font-normal text-acid">
                referências e leituras
              </h2>
              <ul className="m-0 flex list-none flex-col gap-0 border-t border-border p-0 text-base">
                {p.referencias.map((r) => {
                  const interno = r.href.startsWith('/')
                  return (
                    <li key={r.href} className="border-b border-border">
                      <a
                        href={r.href}
                        {...(interno ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                        className="flex min-h-12 items-center justify-between gap-4 py-3 text-bone no-underline hover:text-acid"
                      >
                        <span>{r.titulo}</span>
                        <span aria-hidden className="flex-none font-mono text-xs text-muted">
                          {interno ? '→' : '↗'}
                        </span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </section>
          ) : null}
          {temPergunta ? (
            <aside className="mt-4 flex flex-col gap-3 border border-border bg-surface p-6 md:p-7">
              <span className="font-mono text-xs text-acid">a pergunta que deixei no LinkedIn</span>
              <span className="text-xl leading-snug text-bone md:text-[22px]">{ultimo as string}</span>
              <a
                href={p.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center font-mono text-[13px] text-acid no-underline"
              >
                responder no LinkedIn →
              </a>
            </aside>
          ) : (
            <a
              href={p.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-11 items-center font-mono text-[13px] text-acid no-underline"
            >
              ver a conversa no LinkedIn →
            </a>
          )}
        </div>

        <div className="flex w-full max-w-[1180px] flex-col gap-5 px-6 pt-16 md:flex-row md:px-8 md:pt-24">
          <div className="flex flex-1 items-center gap-5 border border-border p-6">
            <img
              src="/foto/gustavo-avatar.webp"
              alt=""
              width={72}
              height={72}
              className="size-[72px] flex-none rounded-full bg-surface object-cover"
            />
            <span className="flex flex-col gap-2">
              <span className="text-lg font-medium text-bone">Gustavo Barbosa Lima</span>
              <span className="text-[15px] leading-relaxed text-muted">
                Dev full-stack em Palmas. Escrevo sobre o que aparece nos projetos de verdade.
              </span>
              <a href="/" className="font-mono text-xs text-acid no-underline">
                conhecer o site →
              </a>
            </span>
          </div>
          <a
            href={`/blog/${proximo.slug}`}
            className="levanta flex flex-1 items-center gap-5 border border-border bg-surface p-4 no-underline"
          >
            <div className="aspect-[16/10] w-[42%] max-w-[200px] flex-none overflow-hidden border border-border">
              <CapaPost p={proximo} sizes="200px" />
            </div>
            <span className="flex flex-col gap-2">
              <span className="font-mono text-xs text-acid">próximo artigo →</span>
              <span className="text-lg leading-snug text-bone md:text-xl">{proximo.titulo}</span>
            </span>
          </a>
        </div>
      </article>
    </main>
  )
}

/** /blog e /blog/<slug>: as páginas do blog, em tema claro pra leitura. */
export function BlogApp() {
  // o html inteiro fica claro: sem isso, a faixa da barra de rolagem aparece escura do lado
  useEffect(() => {
    document.documentElement.classList.add('tema-claro')
    return () => document.documentElement.classList.remove('tema-claro')
  }, [])
  const caminho = window.location.pathname.replace(/\/$/, '')
  const slug = caminho.startsWith('/blog/') ? decodeURIComponent(caminho.slice('/blog/'.length)) : null
  const post = slug ? posts.find((p) => p.slug === slug) : null
  if (slug && !post) return <NotFound />

  return (
    <div className="tema-claro min-h-svh bg-bg text-bone">
      <Topo />
      {post ? <PaginaPost p={post} /> : <Lista />}
    </div>
  )
}
