import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import type { Plugin, ResolvedConfig, Rollup } from 'vite'
import { posts } from '../src/data/blog'

const DOMINIO = 'https://gustavodev.dev'

/**
 * Depois do build, gera o HTML de /blog e de cada texto (blog/<slug>.html) com título, descrição,
 * canônico e prévia de link próprios. O LinkedIn e o WhatsApp não rodam JavaScript: sem isso,
 * todo link de texto mostraria a prévia da home. Também gera o sitemap com todas as páginas, o 404.html
 * (sem ele o Cloudflare Pages responde 200 com a home pra qualquer endereço, e o Google indexa página que não existe)
 * e, em cada HTML, o modulepreload do pedaço de código daquela página (o main.tsx carrega cada página sob demanda).
 */
export function paginasBlog(): Plugin {
  let config: ResolvedConfig
  return {
    name: 'paginas-blog',
    apply: 'build',
    configResolved(c) {
      config = c
    },
    async writeBundle(_opcoes, bundle) {
      const saida = resolve(config.root, config.build.outDir)
      const original = await readFile(join(saida, 'index.html'), 'utf8')
      const modelo = comPreload(original, bundle, 'components/blog/Blog.tsx')
      await writeFile(join(saida, 'index.html'), comPreload(original, bundle, 'src/App.tsx'))
      await writeFile(join(saida, '404.html'), pagina404(comPreload(original, bundle, 'components/NotFound.tsx')))

      const paginas = [
        {
          arquivo: 'blog.html',
          url: '/blog',
          titulo: 'Blog · Gustavo Barbosa Lima',
          descricao: 'Artigos sobre back-end, arquitetura, banco de dados e carreira, a partir do que aparece em projeto de verdade.',
          imagem: undefined as Imagem | undefined,
          dados: {
            '@context': 'https://schema.org',
            '@type': 'Blog',
            name: 'Blog · Gustavo Barbosa Lima',
            url: `${DOMINIO}/blog`,
            inLanguage: 'pt-BR',
            author: AUTOR,
          } as object,
          data: undefined as string | undefined,
        },
        ...posts.map((p) => ({
          arquivo: `blog/${p.slug}.html`,
          url: `/blog/${p.slug}`,
          titulo: `${p.titulo} · Gustavo Barbosa Lima`,
          descricao: p.resumo,
          imagem: { url: `${DOMINIO}/capas/${p.slug}.jpg`, alt: `Card do post: ${p.titulo}` },
          dados: {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: p.titulo,
            description: p.resumo,
            datePublished: p.data,
            inLanguage: 'pt-BR',
            url: `${DOMINIO}/blog/${p.slug}`,
            mainEntityOfPage: `${DOMINIO}/blog/${p.slug}`,
            image: `${DOMINIO}/capas/${p.slug}.jpg`,
            keywords: p.temas.join(', '),
            author: AUTOR,
            sameAs: p.linkedin,
          } as object,
          data: p.data as string | undefined,
        })),
      ]
      for (const pg of paginas) {
        const destino = join(saida, pg.arquivo)
        await mkdir(dirname(destino), { recursive: true })
        let html = montar(modelo, pg.titulo, pg.descricao, DOMINIO + pg.url, pg.imagem)
        html = trocar(html, /<script type="application\/ld\+json">[\s\S]*?<\/script>/, dadosEstruturados(pg.dados))
        if (pg.data) {
          html = trocar(html, /<meta property="og:image" /, `<meta property="article:published_time" content="${pg.data}" />\n    <meta property="og:image" `)
        }
        await writeFile(destino, html)
      }

      const hoje = new Date().toISOString().slice(0, 10)
      const urls = [
        { loc: '/', mod: hoje },
        { loc: '/blog', mod: posts[0].data },
        ...posts.map((p) => ({ loc: `/blog/${p.slug}`, mod: p.data })),
      ]
      await writeFile(
        join(saida, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
          .map((u) => `  <url><loc>${DOMINIO}${u.loc}</loc><lastmod>${u.mod}</lastmod></url>`)
          .join('\n')}\n</urlset>\n`,
      )
    },
  }
}

const AUTOR = { '@type': 'Person', name: 'Gustavo Barbosa Lima', url: `${DOMINIO}/` }

const dadosEstruturados = (dados: object) =>
  `<script type="application/ld+json">${JSON.stringify(dados).replace(/</g, '\\u003c')}</script>`

/**
 * Acrescenta no <head> o modulepreload do pedaço de código da página (e dos pedaços que ele importa),
 * pra ele baixar junto com o main em vez de só depois que o main roda.
 */
function comPreload(html: string, bundle: Rollup.OutputBundle, modulo: string) {
  const chunks = Object.values(bundle).filter((c): c is Rollup.OutputChunk => c.type === 'chunk')
  const alvo = chunks.find((c) => c.facadeModuleId?.endsWith(modulo))
  if (!alvo) throw new Error(`paginas-blog: não achei o pedaço de ${modulo} no build`)
  const entrada = chunks.find((c) => c.isEntry)?.fileName
  const arquivos = new Set<string>()
  const visitar = (c: Rollup.OutputChunk) => {
    if (c.fileName === entrada || arquivos.has(c.fileName)) return
    arquivos.add(c.fileName)
    for (const i of c.imports) {
      const filho = bundle[i]
      if (filho?.type === 'chunk') visitar(filho)
    }
  }
  visitar(alvo)
  const links = [...arquivos].map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`).join('\n    ')
  return trocar(html, /<\/head>/, `    ${links}\n  </head>`)
}

/** A página de não encontrado: mesmo app, mas fora do Google e sem canônico apontando pra home. */
function pagina404(html: string) {
  html = trocar(html, /<title>[^<]*<\/title>/, '<title>Página não encontrada · Gustavo Barbosa Lima</title>')
  html = trocar(html, /<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex" />')
  html = trocar(html, /\s*<link rel="canonical" href="[^"]*" \/>/, '')
  return html
}

const atributo = (t: string) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Troca uma tag do modelo; se o index.html mudar e a tag sumir, o build quebra em vez de sair errado. */
function trocar(html: string, padrao: RegExp, nova: string) {
  if (!padrao.test(html)) throw new Error(`paginas-blog: não achei ${padrao} no index.html`)
  return html.replace(padrao, nova)
}

/** Imagem da prévia do link: o card do post (1080x1350); sem ela, fica a do site. */
interface Imagem {
  url: string
  alt: string
}

function montar(modelo: string, titulo: string, descricao: string, url: string, imagem?: Imagem) {
  const t = atributo(titulo)
  const d = atributo(descricao)
  let html = modelo
  html = trocar(html, /<title>[^<]*<\/title>/, `<title>${t}</title>`)
  html = trocar(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${d}" />`)
  html = trocar(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`)
  html = trocar(html, /<meta property="og:type" content="[^"]*" \/>/, `<meta property="og:type" content="article" />`)
  html = trocar(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`)
  html = trocar(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${t}" />`)
  html = trocar(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${d}" />`)
  html = trocar(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${t}" />`)
  html = trocar(html, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${d}" />`)
  if (imagem) {
    const src = atributo(imagem.url)
    html = trocar(html, /<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${src}" />`)
    html = trocar(html, /<meta property="og:image:width" content="[^"]*" \/>/, `<meta property="og:image:width" content="1080" />`)
    html = trocar(html, /<meta property="og:image:height" content="[^"]*" \/>/, `<meta property="og:image:height" content="1350" />`)
    html = trocar(
      html,
      /<meta property="og:image:alt" content="[^"]*" \/>/,
      `<meta property="og:image:alt" content="${atributo(imagem.alt)}" />`,
    )
    html = trocar(html, /<meta name="twitter:image" content="[^"]*" \/>/, `<meta name="twitter:image" content="${src}" />`)
  }
  return html
}
