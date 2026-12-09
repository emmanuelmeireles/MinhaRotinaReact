import { expect, test } from '@playwright/test'

test.describe('Minha rotina', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('exibe o título da página', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'Emmanuel Meireles Silva' }),
    ).toBeVisible()
    await expect(
      page.getByRole('heading', { name: 'Essa é minha Rotina' }),
    ).toBeVisible()
  })

  test('inicia o contador de likes em zero', async ({ page }) => {
    const like = page.getByRole('button', { name: /Dê aqui Seu LIKE/ })

    await expect(like).toHaveText('Dê aqui Seu LIKE 0')
  })

  test('incrementa o contador em vários cliques', async ({ page }) => {
    const like = page.getByRole('button', { name: /Dê aqui Seu LIKE/ })

    await like.click()
    await like.click()

    await expect(like).toHaveText('Dê aqui Seu LIKE 2')
  })

  test('exibe os links corretos para os perfis', async ({ page }) => {
    await expect(page.getByRole('link', { name: /LinkedIn/i })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/emmanuel-meireles-silva/',
    )
    await expect(page.getByRole('link', { name: /GitHub/i })).toHaveAttribute(
      'href',
      'https://github.com/emmanuelmeireles',
    )
  })
})
