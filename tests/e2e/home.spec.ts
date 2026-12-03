import { expect, test, type Page } from '@playwright/test'

const SECOES = ['abertura', 'gdev', 'historia', 'textos', 'por-dentro', 'laboratorio', 'stack', 'redes', 'contato']

/** Abre a home e espera o preloader sair e todas as seções montarem. */
async function abrir(page: Page) {
  await page.goto('/')
  await expect(page.locator('#contato')).toBeAttached()
  await expect(page.locator('[data-preloader]')).toHaveCount(0, { timeout: 30_000 })
}

test('todas as seções estão na página, na ordem', async ({ page }) => {
  await abrir(page)
  const ids = await page.locator('main > section').evaluateAll((els) => els.map((e) => e.id))
  expect(ids).toEqual(SECOES)
})

test('as imagens da página carregam', async ({ page }) => {
  await abrir(page)
  const quebradas = await page.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll('img'))
    imgs.forEach((i) => (i.loading = 'eager'))
    await Promise.all(
      imgs.map((i) =>
        i.complete
          ? null
          : new Promise((r) => {
              i.addEventListener('load', r, { once: true })
              i.addEventListener('error', r, { once: true })
            }),
      ),
    )
    return imgs.filter((i) => i.naturalWidth === 0).map((i) => i.getAttribute('src'))
  })
  expect(quebradas).toEqual([])
})

test('a stack mostra a logo de cada tecnologia que tem logo', async ({ page }) => {
  await abrir(page)
  // as logos são máscaras pintadas na cor da marca: o arquivo vem no mask-image
  const java = page.locator('#stack [style*="/icones/java.svg"]')
  await expect(java).toHaveCount(1)
  await expect(java).toHaveCSS('background-color', 'rgb(231, 111, 0)')
  expect(await page.locator('#stack [style*="/icones/"]').count()).toBeGreaterThan(20)
})

test('nenhum texto da página usa travessão', async ({ page }) => {
  await abrir(page)
  expect(await page.locator('main').innerText()).not.toContain('—')
})

test('o menu abre e fecha sem pular a página', async ({ page }) => {
  // no computador largo o menu vira a navegação do topo; o botão aparece do notebook pequeno pra baixo
  await page.setViewportSize({ width: Math.min(page.viewportSize()!.width, 1100), height: page.viewportSize()!.height })
  await abrir(page)
  await page.evaluate(() => window.scrollTo(0, 1200))
  await page.waitForTimeout(500)
  const antes = await page.evaluate(() => window.scrollY)
  await page.getByRole('button', { name: 'menu' }).click()
  await expect(page.getByRole('dialog', { name: 'Menu' })).toBeVisible()
  await page.keyboard.press('Escape')
  await page.waitForTimeout(700)
  expect(Math.abs((await page.evaluate(() => window.scrollY)) - antes)).toBeLessThan(4)
})

test('no computador o topo mostra todas as seções e não tem botão menu', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'só no computador')
  await abrir(page)
  const nav = page.getByRole('navigation', { name: 'Seções' })
  for (const s of ['GDEV TECH', 'história', 'blog', 'por dentro', 'laboratório', 'stack', 'redes', 'contato']) {
    await expect(nav.getByRole('link', { name: s, exact: true })).toBeVisible()
  }
  await expect(page.getByRole('button', { name: 'menu' })).toBeHidden()
})

test('a barra de rolagem do site acompanha a página e leva até onde se clica', async ({ page }) => {
  test.skip(test.info().project.name !== 'desktop', 'só com mouse')
  await abrir(page)
  const marcador = page.locator('.barra-rolagem-marcador')
  await expect(marcador).toBeVisible()
  const topo = await marcador.boundingBox()
  await page.mouse.click(page.viewportSize()!.width - 6, page.viewportSize()!.height - 20)
  await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 5000 }).toBeGreaterThan(1000)
  await page.waitForTimeout(1500)
  const depois = await marcador.boundingBox()
  expect(depois!.y).toBeGreaterThan(topo!.y + 100)
})
