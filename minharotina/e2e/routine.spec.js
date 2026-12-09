import { expect, test } from '@playwright/test'

test('exibe a rotina e permite dar likes', async ({ page }) => {
  await page.goto('/')

  await expect(
    page.getByRole('heading', { name: 'Emmanuel Meireles Silva' }),
  ).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'Essa é minha Rotina' }),
  ).toBeVisible()

  await page.getByRole('button', { name: 'Dê aqui Seu LIKE 0' }).click()
  await expect(
    page.getByRole('button', { name: 'Dê aqui Seu LIKE 1' }),
  ).toBeVisible()
})
