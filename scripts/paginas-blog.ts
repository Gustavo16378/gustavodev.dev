import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import type { Plugin, ResolvedConfig } from 'vite'
import { posts } from '../src/data/blog'

const DOMINIO = 'https://gustavodev.dev'

/**
 * Depois do build, gera o HTML de /blog e de cada texto (blog/<slug>.html) com título, descrição,
 * canônico e prévia de link próprios. O LinkedIn e o WhatsApp não rodam JavaScript: sem isso,
 * todo link de texto mostraria a prévia da home. Também gera o sitemap com todas as páginas.
 */
export function paginasBlog(): Plugin {
  let config: ResolvedConfig
  return {
    name: 'paginas-blog',
    apply: 'build',
    configResolved(c) {
      config = c
    },
    async writeBundle() {
      const saida = resolve(config.root, config.build.outDir)
      const modelo = await readFile(join(saida, 'index.html'), 'utf8')

      const paginas = [
        {
          arquivo: 'blog.html',
          url: '/blog',
          titulo: 'Blog · Gustavo Barbosa Lima',
          descricao: 'Artigos sobre back-end, arquitetura, banco de dados e carreira, a partir do que aparece em projeto de verdade.',
          imagem: undefined as Imagem | undefined,
        },
        ...posts.map((p) => ({
          arquivo: `blog/${p.slug}.html`,
          url: `/blog/${p.slug}`,
          titulo: `${p.titulo} · Gustavo Barbosa Lima`,
          descricao: p.resumo,
          imagem: { url: `${DOMINIO}/capas/${p.slug}.jpg`, alt: `Card do post: ${p.titulo}` },
        })),
      ]
      for (const pg of paginas) {
        const destino = join(saida, pg.arquivo)
        await mkdir(dirname(destino), { recursive: true })
        await writeFile(destino, montar(modelo, pg.titulo, pg.descricao, DOMINIO + pg.url, pg.imagem))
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
