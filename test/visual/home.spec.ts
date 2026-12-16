import { expect, test, type Page } from '@playwright/test'

const openHome = async (page: Page, mood: 'dark' | 'soft', path = '/ru') => {
  await page.addInitScript((value) => localStorage.setItem('jk-mood', value), mood)
  await page.goto(path)
  await page.waitForFunction(() => '__vue_app__' in (document.getElementById('__nuxt') ?? {}))
  await page.evaluate(async () => {
    await Promise.all(
      [...document.images].map((image) => {
        image.loading = 'eager'
        return image.complete ? null : new Promise((resolve) => (image.onload = image.onerror = resolve))
      }),
    )
    await document.fonts.ready
    const running = () =>
      document
        .getAnimations()
        .filter(
          (animation) => animation.playState === 'running' && animation.effect?.getTiming().iterations !== Infinity,
        )
    while (running().length) await Promise.allSettled(running().map((animation) => animation.finished))
  })
}

const widthsFor = (isMobile: boolean) => (isMobile ? [0] : [1440, 1024])

test.describe('looks like the approved design @visual', () => {
  test.describe.configure({ timeout: 180_000 })

  test('in both moods', async ({ page, isMobile }) => {
    for (const width of widthsFor(isMobile)) {
      if (width) await page.setViewportSize({ width, height: 900 })
      for (const mood of ['dark', 'soft'] as const) {
        await openHome(page, mood)
        await expect(page).toHaveScreenshot(`${mood}-${width || 'device'}.png`, { fullPage: true })
      }
    }
  })

  test('with a work opened and turned over', async ({ page, isMobile }) => {
    for (const width of widthsFor(isMobile)) {
      if (width) await page.setViewportSize({ width, height: 900 })
      await openHome(page, 'dark')
      await page.getByRole('button', { name: 'ksuqkq: открыть крупно' }).click()
      const dialog = page.getByRole('dialog')
      await expect(dialog).toBeVisible()
      await expect(page).toHaveScreenshot(`viewer-${width || 'device'}.png`)
      await dialog.getByRole('button', { name: '↻ Перевернуть' }).click()
      await expect(page).toHaveScreenshot(`viewer-back-${width || 'device'}.png`)
    }
  })

  test('with the intro certificate turned over', async ({ page, isMobile }) => {
    for (const width of widthsFor(isMobile)) {
      if (width) await page.setViewportSize({ width, height: 900 })
      for (const mood of ['dark', 'soft'] as const) {
        await openHome(page, mood)
        const certificate = page.getByRole('button', { name: 'Сертификат на знакомство: перевернуть' })
        await certificate.press('Enter')
        const about = page.locator('#about')
        await about.evaluate((section) => section.scrollIntoView({ block: 'start', behavior: 'instant' }))
        await expect(about).toHaveScreenshot(`about-back-${mood}-${width || 'device'}.png`)
      }
    }
  })

  test('with the phone menu open', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'the menu button shows only on narrow screens')
    for (const mood of ['dark', 'soft'] as const) {
      await openHome(page, mood)
      await page.getByRole('button', { name: 'Меню' }).click()
      await expect(page.getByRole('dialog', { name: 'Разделы страницы' })).toBeVisible()
      await expect(page).toHaveScreenshot(`menu-${mood}-device.png`)
    }
  })

  test('in English and Serbian', async ({ page, isMobile }) => {
    for (const width of widthsFor(isMobile)) {
      if (width) await page.setViewportSize({ width, height: 900 })
      for (const path of ['/', '/sr']) {
        await openHome(page, 'dark', path)
        await expect(page).toHaveScreenshot(`${path === '/' ? 'en' : 'sr'}-dark-${width || 'device'}.png`, {
          fullPage: true,
        })
      }
    }
  })
})
