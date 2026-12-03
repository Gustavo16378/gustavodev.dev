import { test, expect } from '@playwright/test'
import { readFileSync, existsSync } from 'node:fs'
import { posts } from '../../src/data/blog'

// Confere o HTML que sai do build (o que o Google e as prévias de link leem, sem rodar JavaScript).
const dist = (arquivo: string) => readFileSync(new URL(`../../dist/${arquivo}`, import.meta.url), 'utf8')
const meta = (html: string, re: RegExp) => html.match(re)?.[1]

const paginas = [
  { arquivo: 'index.html', url: 'https://gustavodev.dev/' },
  { arquivo: 'blog.html', url: 'https://gustavodev.dev/blog' },
  ...posts.map((p) => ({ arquivo: `blog/${p.slug}.html`, url: `https://gustavodev.dev/blog/${p.slug}` })),
]

test('cada página tem título, descrição, canônico e prévia de link próprios', () => {
  test.skip(test.info().project.name !== 'desktop', 'confere arquivos, basta uma vez')
  const titulos = new Set<string>()
  for (const p of paginas) {
    const html = dist(p.arquivo)
    const titulo = meta(html, /<title>([^<]+)<\/title>/)
    expect(titulo, p.arquivo).toBeTruthy()
    titulos.add(titulo!)
    expect(meta(html, /<meta name="description" content="([^"]+)"/), p.arquivo).toBeTruthy()
    expect(meta(html, /<link rel="canonical" href="([^"]+)"/), p.arquivo).toBe(p.url)
    expect(meta(html, /<meta property="og:url" content="([^"]+)"/), p.arquivo).toBe(p.url)
    expect(meta(html, /<meta property="og:image" content="([^"]+)"/), p.arquivo).toMatch(/^https:\/\/gustavodev\.dev\//)
    expect(html, p.arquivo).toContain('<meta name="robots" content="index, follow" />')
    // o pedaço de código da página já vem pedido no HTML
    expect(html, p.arquivo).toContain('rel="modulepreload"')
    // dados estruturados válidos
    const ld = meta(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
    expect(() => JSON.parse(ld!), p.arquivo).not.toThrow()
  }
  expect(titulos.size).toBe(paginas.length)
})

test('artigos levam BlogPosting com data, e o sitemap lista todas as páginas', () => {
  test.skip(test.info().project.name !== 'desktop', 'confere arquivos, basta uma vez')
  for (const p of posts) {
    const ld = JSON.parse(meta(dist(`blog/${p.slug}.html`), /<script type="application\/ld\+json">([\s\S]*?)<\/script>/)!)
    expect(ld['@type']).toBe('BlogPosting')
    expect(ld.datePublished).toBe(p.data)
  }
  const sitemap = dist('sitemap.xml')
  for (const p of paginas) expect(sitemap).toContain(`<loc>${p.url.replace(/\/$/, '') || p.url}`)
  expect(dist('robots.txt')).toContain('Sitemap: https://gustavodev.dev/sitemap.xml')
})

test('o 404 fica fora do Google e as respostas têm cache longo nos arquivos com hash', () => {
  test.skip(test.info().project.name !== 'desktop', 'confere arquivos, basta uma vez')
  const html404 = dist('404.html')
  expect(html404).toContain('<meta name="robots" content="noindex" />')
  expect(html404).not.toContain('rel="canonical"')
  expect(existsSync(new URL('../../dist/_headers', import.meta.url))).toBe(true)
  expect(dist('_headers')).toMatch(/\/assets\/\*\s+Cache-Control: public, max-age=31536000, immutable/)
})
