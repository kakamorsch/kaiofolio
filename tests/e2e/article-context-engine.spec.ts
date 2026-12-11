import { test, expect } from '@playwright/test'

test.describe('Article — Context Engine', () => {
  test('deve carregar o artigo em português', async ({ page }) => {
    await page.goto('/articles/context-engine')
    await page.waitForLoadState('networkidle')

    const bodyText = await page.locator('body').textContent()
    expect(bodyText).toContain('Context Engine')
    expect(bodyText).toContain('Data-Oriented Design')
    expect(bodyText).toContain('MiniMax-M3')
    expect(bodyText).toContain('Hermes')
  })

  test('deve carregar o artigo em inglês', async ({ page, context }) => {
    await context.clearCookies()
    await context.addCookies([
      {
        name: 'i18n_locale',
        value: 'en',
        domain: 'localhost',
        path: '/',
      },
    ])
    await page.goto('/articles/context-engine')
    await page.waitForLoadState('networkidle')

    const bodyText = await page.locator('body').textContent()
    expect(bodyText).toContain('How I Used Odin and Data-Oriented Design')
    expect(bodyText).toContain('Request_Arena')
    expect(bodyText).toContain('MiniMax-M3')
  })

  test('deve exibir link do repositório GitHub e navegar de volta para o portfólio', async ({ page }) => {
    await page.goto('/articles/context-engine')
    await page.waitForLoadState('networkidle')

    const repoLink = page.getByTestId('context-engine-repo-link')
    await expect(repoLink).toHaveAttribute('href', 'https://github.com/kakamorsch/context-engine')

    const backLink = page.locator('section a[href="/"]').last()
    await expect(backLink).toBeVisible()

    await backLink.click()
    await page.waitForLoadState('networkidle')

    await expect(page).toHaveURL('/')
  })
})
