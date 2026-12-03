import { test, expect } from '@playwright/test'
import { posts } from '../../src/data/blog'

test('a lista do blog mostra todos os textos e filtra por tema', async ({ page }) => {
  await page.goto('/blog')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/como eu penso/i)
  await expect(page.locator('main li')).toHaveCount(posts.length)
  await page.getByRole('button', { name: 'mensageria' }).click()
  const comTema = posts.filter((p) => p.temas.includes('mensageria')).length
  await expect(page.locator('main li')).toHaveCount(comTema)
  await expect(page).toHaveURL(/tema=mensageria/)
})

test('cada texto abre na própria página, com o link pro post no LinkedIn', async ({ page }) => {
  const p = posts[0]
  await page.goto(`/blog/${p.slug}`)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(p.titulo)
  await expect(page).toHaveTitle(new RegExp(p.titulo.slice(0, 20)))
  await expect(page.locator(`a[href="${p.linkedin}"]`)).toHaveCount(1)
})

test('texto que não existe cai na página de não encontrado', async ({ page }) => {
  await page.goto('/blog/nao-existe')
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/não achei/i)
})

test('a home leva pros textos do blog', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#textos a[href^="/blog/"]')).toHaveCount(4)
  await expect(page.locator('#textos a[href="/blog"]')).toHaveCount(1)
})
