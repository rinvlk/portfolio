import { expect, test, type Page } from '@playwright/test'

const collectErrors = (page: Page) => {
  const errors: string[] = []
  page.on('console', (message) => {
    if (['error', 'warning'].includes(message.type())) errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))
  return errors
}

const chooseLanguage = async (page: Page, name: string) => {
  const menuButton = page.getByRole('button', { name: /^(Menu|Меню|Meni)$/ })
  if (await menuButton.isVisible()) await menuButton.click()
  await page.getByRole('link', { name }).click()
}

const waitForHydration = (page: Page) =>
  page.waitForFunction(() => '__vue_app__' in (document.getElementById('__nuxt') ?? {}))

for (const { locale, path, heading } of [
  { locale: 'ru-RU', path: /\/ru\/?$/, heading: 'От нежногодо дерзкого' },
  { locale: 'sr-RS', path: /\/sr\/?$/, heading: 'Od nežnogdo drskog' },
]) {
  test.describe(`visitor with a ${locale} browser`, () => {
    test.use({ locale })

    test('gets the page in that language and keeps a manual choice of English', async ({ page }) => {
      const errors = collectErrors(page)
      await page.goto('/')
      await expect(page).toHaveURL(path)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading)

      await waitForHydration(page)
      await chooseLanguage(page, 'English')
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('From tenderto daring')

      await page.goto('/')
      await expect(page).not.toHaveURL(path)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('From tenderto daring')
      expect(errors).toEqual([])
    })
  })
}

test.describe('visitor with a ru-RU browser and blocked cookies', () => {
  test.use({ locale: 'ru-RU' })

  test('stays on the English page after choosing it', async ({ page }) => {
    const errors = collectErrors(page)
    await page.addInitScript(() => {
      Object.defineProperty(document, 'cookie', { get: () => '', set: () => {} })
    })
    await page.goto('/')
    await expect(page).toHaveURL(/\/ru$/)
    await waitForHydration(page)
    await chooseLanguage(page, 'English')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('From tenderto daring')
    await expect(page).toHaveURL(/\/$/)
    expect(errors).toEqual([])
  })
})

test.describe('visitor with an English browser', () => {
  test.use({ locale: 'en-US' })

  test('stays on the English page', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('From tenderto daring')
  })

  test('switches the language even before the scripts load', async ({ page }) => {
    await page.route('**/_nuxt/*.js', (route) => route.abort())
    await page.goto('/')
    await chooseLanguage(page, 'Srpski')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Od nežnogdo drskog')
  })

  for (const width of [320, 390, 768, 1024, 1440]) {
    test(`has no horizontal scroll and no overlap in the corner at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 })
      for (const path of ['/', '/ru', '/sr']) {
        await page.goto(path)
        await page.evaluate(() => document.fonts.ready)
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
        const logo = (await page
          .getByRole('link', { name: 'JULIA KUPINA' })
          .getByText('JULIA KUPINA', { exact: true })
          .boundingBox())!
        const corner = (await (
          width < 768
            ? page.getByRole('button', { name: /^(Menu|Меню|Meni)$/ })
            : page.getByRole('navigation', { name: /language|Язык|Jezik/ }).first()
        ).boundingBox())!
        expect(logo.x + logo.width, path).toBeLessThan(corner.x)
        expect(Math.abs(logo.y + logo.height / 2 - (corner.y + corner.height / 2)), path).toBeLessThan(3)
      }
    })
  }

  test('switches to the tender mood, remembers it and shows it before the scripts run', async ({ page }) => {
    await page.goto('/')
    await waitForHydration(page)
    const html = page.locator('html')
    await expect(html).not.toHaveAttribute('data-mood')
    await expect(html).toHaveCSS('scrollbar-color', 'rgb(110, 11, 29) rgb(5, 4, 4)')

    await page.getByRole('button', { name: '♡ Tender version' }).click()
    await expect(html).toHaveAttribute('data-mood', 'soft')
    await expect(html).toHaveCSS('scrollbar-color', 'rgb(184, 96, 111) rgb(243, 230, 224)')
    await expect(page.getByRole('button', { name: '✝ Daring version' })).toHaveAttribute('aria-pressed', 'true')

    await page.route('**/_nuxt/*.js', (route) => route.abort())
    await page.reload()
    await expect(html).toHaveAttribute('data-mood', 'soft')
    await expect(page.getByRole('heading', { level: 2, name: /tender/ })).toBeVisible()
  })

  test('opens a work from the desk, turns it over and leafs through the works of the mood', async ({ page }) => {
    const errors = collectErrors(page)
    await page.goto('/')
    await waitForHydration(page)
    await page.getByRole('button', { name: 'ksuqkq: open large' }).click()

    const viewer = page.getByRole('dialog', { name: 'Certificate, large' })
    await expect(viewer.getByRole('img', { name: 'ksuqkq', exact: true })).toBeVisible()
    await expect(viewer.getByRole('button', { name: '↻ Turn over' })).toBeFocused()
    await expect(page.locator('body')).toHaveCSS('overflow', 'hidden')

    await viewer.getByRole('button', { name: 'Next' }).click()
    await expect(viewer.getByRole('img', { name: 'blue_sun.tattoo', exact: true })).toBeVisible()
    await page.keyboard.press('ArrowRight')
    await expect(viewer.getByRole('img', { name: 'ksuqkq', exact: true })).toBeVisible()

    await viewer.getByRole('button', { name: 'Next' }).focus()
    await page.keyboard.press('Tab')
    await expect(viewer.getByRole('button', { name: 'Close' })).toBeFocused()
    await page.keyboard.press('Shift+Tab')
    await expect(viewer.getByRole('button', { name: 'Next' })).toBeFocused()

    await page.keyboard.press('Escape')
    await expect(viewer).toBeHidden()
    await expect(page.getByRole('button', { name: 'ksuqkq: open large' })).toBeFocused()
    await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden')
    expect(errors).toEqual([])
  })

  test('scrolls again after leaving the page with a work open', async ({ page }) => {
    await page.goto('/')
    await waitForHydration(page)
    await chooseLanguage(page, 'Русский')
    await expect(page).toHaveURL(/\/ru$/)
    await page.getByRole('button', { name: 'ksuqkq: открыть крупно' }).click()
    await expect(page.locator('body')).toHaveCSS('overflow', 'hidden')
    await page.goBack()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('From tenderto daring')
    await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden')
  })

  test('keeps the works on the desk when the window narrows to a phone', async ({ page, isMobile }) => {
    test.skip(isMobile, 'phones do not change the layout of the desk')
    await page.setViewportSize({ width: 1400, height: 900 })
    await page.goto('/')
    await waitForHydration(page)
    const card = page.getByRole('button', { name: 'blue_sun.tattoo: open large' })
    await card.click()
    await page.keyboard.press('Escape')
    await page.setViewportSize({ width: 390, height: 800 })
    const { center, deskWidth } = await card.evaluate((element) => ({
      center: element.offsetLeft + element.offsetWidth / 2,
      deskWidth: element.parentElement!.clientWidth,
    }))
    expect(center).toBeGreaterThan(0)
    expect(center).toBeLessThan(deskWidth)
  })

  test('moves a work on the desk without opening it', async ({ page, isMobile }) => {
    test.skip(isMobile, 'on phones the desk scrolls with the page')
    await page.goto('/')
    await waitForHydration(page)
    const card = page.getByRole('button', { name: 'blue_sun.tattoo: open large' })
    await card.scrollIntoViewIfNeeded()
    const before = (await card.boundingBox())!
    await page.mouse.move(before.x + before.width / 2, before.y + before.height / 2)
    await page.mouse.down()
    await page.mouse.move(before.x + before.width / 2 - 120, before.y + before.height / 2 + 40, { steps: 8 })
    await page.mouse.up()

    const after = (await card.boundingBox())!
    expect(after.x).toBeLessThan(before.x - 80)
    await expect(page.getByRole('dialog')).toBeHidden()

    await card.click({ button: 'right' })
    await expect(page.getByRole('dialog')).toBeHidden()
  })

  test('tilts a slowly dragged work smoothly, without shivering', async ({ page, isMobile }) => {
    test.skip(isMobile, 'on phones the desk scrolls with the page')
    await page.goto('/')
    await waitForHydration(page)
    const card = page.getByRole('button', { name: 'blue_sun.tattoo: open large' })
    await card.scrollIntoViewIfNeeded()
    const box = (await card.boundingBox())!
    const restAngle = await card.evaluate((element) => {
      const angleOf = () => {
        const { a, b } = new DOMMatrix(getComputedStyle(element).transform)
        return (Math.atan2(b, a) * 180) / Math.PI
      }
      // Headless WebKit on Linux paints rarely, so the angle is also read after every pointer step
      const record = { angles: [] as number[], isOn: true, read: () => record.isOn && record.angles.push(angleOf()) }
      ;(window as unknown as { record: typeof record }).record = record
      const read = () => {
        if (!record.isOn) return
        record.read()
        requestAnimationFrame(read)
      }
      const rest = angleOf()
      read()
      return rest
    })
    const recorded = () =>
      page.evaluate(() => {
        const { record } = window as unknown as { record: { angles: number[]; isOn: boolean } }
        record.isOn = false
        return record.angles
      })
    let x = box.x + box.width / 2
    const y = box.y + box.height / 2
    await page.mouse.move(x, y)
    await page.mouse.down()
    for (const step of [2, 0, 1, 2, 0, 1, 0, 2, 1, 0, 2, 0, 1, 2, 0, 1, 2, 0, 1, 0]) {
      x -= step
      await page.mouse.move(x, y)
      await page.waitForTimeout(16)
      await page.evaluate(() => (window as unknown as { record: { read: () => void } }).record.read())
    }
    const slowAngles = await recorded()
    const jumps = slowAngles.slice(1).map((angle, index) => Math.abs(angle - slowAngles[index]!))
    expect(jumps.length).toBeGreaterThan(10)
    expect(Math.max(...jumps)).toBeLessThan(1)

    for (let index = 0; index < 15; index++) {
      x += 12
      await page.mouse.move(x, y)
      await page.waitForTimeout(16)
    }
    const tilted = await card.evaluate((element) => {
      const { a, b } = new DOMMatrix(getComputedStyle(element).transform)
      return (Math.atan2(b, a) * 180) / Math.PI
    })
    await page.mouse.up()
    expect(tilted).toBeGreaterThan(restAngle * 0.4 + 3)
  })

  test('opens the menu on a phone, jumps to a section and closes it', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 })
    await page.goto('/ru')
    await waitForHydration(page)
    const menuButton = page.getByRole('button', { name: 'Меню' })
    await menuButton.focus()
    await page.keyboard.press('Enter')
    const menu = page.getByRole('dialog', { name: 'Разделы страницы' })
    await expect(menu.getByRole('link', { name: 'Работы' })).toBeFocused()
    await expect(menu.getByRole('link', { name: 'English' })).toBeVisible()

    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()
    await expect(menuButton).toBeFocused()
    await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden')

    await menuButton.click()
    await menu.getByRole('link', { name: 'Обо мне' }).click()
    await expect(menu).toBeHidden()
    await expect(page).toHaveURL(/#about$/)
    await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden')

    await menuButton.click()
    await menu.getByRole('link', { name: 'JULIA KUPINA' }).click()
    await expect(menu).toBeHidden()
    await expect(page).toHaveURL(/#top$/)

    await menuButton.click()
    await menu.getByRole('link', { name: 'English' }).click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('From tenderto daring')
    await expect(page.getByRole('dialog', { name: 'Page sections' })).toBeHidden()
  })

  test('underlines a section link under the pointer', async ({ page, isMobile }) => {
    test.skip(isMobile, 'phones have no pointer to hover with')
    await page.goto('/ru')
    const link = page
      .getByRole('navigation', { name: 'Разделы страницы' })
      .first()
      .getByRole('link', { name: 'Работы' })
    const underline = () => link.evaluate((element) => getComputedStyle(element, '::after').transform)
    expect(await underline()).toBe('matrix(0, 0, 0, 1, 0, 0)')
    await link.hover()
    await expect.poll(underline).toBe('matrix(1, 0, 0, 1, 0, 0)')
  })

  test('drips the mood switch into the footer, keeps it there across moods and floats it back up', async ({ page }) => {
    await page.goto('/ru')
    await waitForHydration(page)
    const button = page.getByRole('button', { name: /версия/ })
    const dock = page.locator('#mood-dock')
    const corner = (await button.boundingBox())!

    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
    await expect(async () => {
      const [docked, slot] = [(await button.boundingBox())!, (await dock.boundingBox())!]
      expect(Math.abs(docked.x - slot.x) + Math.abs(docked.y - slot.y)).toBeLessThan(1)
    }).toPass()
    await button.click()
    await expect(page.locator('html')).toHaveAttribute('data-mood', 'soft')
    await page.mouse.move(0, 0)
    await expect(async () => {
      const [docked, slot] = [(await button.boundingBox())!, (await dock.boundingBox())!]
      expect(Math.abs(docked.x - slot.x) + Math.abs(docked.y - slot.y)).toBeLessThan(1)
    }).toPass()

    await page.evaluate(() => window.scrollTo(0, 0))
    await expect(async () => {
      const floating = (await button.boundingBox())!
      expect(Math.abs(floating.y - corner.y)).toBeLessThan(1)
    }).toPass()

    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
    await expect(async () => {
      const [docked, slot] = [(await button.boundingBox())!, (await dock.boundingBox())!]
      expect(Math.abs(docked.x - slot.x) + Math.abs(docked.y - slot.y)).toBeLessThan(1)
    }).toPass()
    await expect.poll(() => button.evaluate((element) => element.getAnimations().length)).toBe(0)
    await button.click()
    await expect(page.locator('html')).not.toHaveAttribute('data-mood')
    await page.mouse.move(0, 0)
    const distanceToBottom = () =>
      page.evaluate(() => document.documentElement.scrollHeight - window.scrollY - window.innerHeight)
    await expect(async () => {
      const [docked, slot] = [(await button.boundingBox())!, (await dock.boundingBox())!]
      expect(Math.abs(docked.x - slot.x) + Math.abs(docked.y - slot.y)).toBeLessThan(1)
      expect(docked.y + docked.height).toBeLessThanOrEqual(page.viewportSize()!.height)
      expect(await distanceToBottom()).toBeLessThan(1)
    }).toPass()

    await page.evaluate(() => window.scrollBy(0, -20))
    await expect.poll(distanceToBottom).toBeGreaterThan(15)
    const viewport = page.viewportSize()!
    await page.setViewportSize({ width: viewport.width, height: viewport.height - 10 })
    await page.waitForTimeout(300)
    expect(await distanceToBottom()).toBeGreaterThan(15)
  })

  test('shows a dark focus ring on the works in the tender mood', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('jk-mood', 'soft'))
    await page.goto('/')
    await waitForHydration(page)
    const work = page.getByRole('button', { name: 'mujo.tatt: open large' }).first()
    const turnButton = page.getByRole('dialog').getByRole('button', { name: 'Turn over' })

    await work.press('Enter')
    await expect(turnButton).toBeFocused()
    await expect(turnButton).toHaveCSS('outline-color', 'rgb(109, 38, 56)')
    await page.keyboard.press('Escape')
    await expect(work).toBeFocused()
    await expect(work).toHaveCSS('outline-color', 'rgb(109, 38, 56)')
  })

  test('turns the introduction certificate with a click and the keyboard', async ({ page }) => {
    await page.goto('/')
    await waitForHydration(page)
    const certificate = page.getByRole('button', { name: 'Introduction certificate: turn over' })
    const isTurned = () => certificate.evaluate((element) => element.classList.contains('is-turned'))

    const canFocusLink = () =>
      certificate.evaluate((element) => {
        const target = [...element.querySelectorAll('a')].find((item) => item.checkVisibility())!
        target.focus()
        return document.activeElement === target
      })

    expect(await canFocusLink()).toBe(false)
    await certificate.click()
    await expect.poll(isTurned).toBe(true)
    expect(await canFocusLink()).toBe(true)
    await certificate.press(' ')
    await expect.poll(isTurned).toBe(false)
    await certificate.press('Enter')
    await expect.poll(isTurned).toBe(true)

    await certificate.getByRole('link').press('Enter')
    await expect(page).toHaveURL(/#contact$/)
    expect(await isTurned()).toBe(true)
  })

  test('opens external links in a new tab and keeps the rest in place', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('link', { name: 'Telegram @rinvlkk' })).toHaveAttribute('href', 'https://t.me/rinvlkk')
    await expect(page.getByRole('link', { name: /kupinajulia07@gmail.com/ })).toHaveAttribute(
      'href',
      'mailto:kupinajulia07@gmail.com',
    )
    await expect(page.getByRole('link', { name: 'Gennadiy Tretyakov' })).toHaveAttribute(
      'href',
      'https://gennadiy-tretyakov.com/',
    )
    for (const link of await page.locator('a[href^="https://"]').all())
      await expect(link).toHaveAttribute('target', '_blank')
    await expect(page.locator('a[target="_blank"]:not([href^="https://"])')).toHaveCount(0)
  })

  test('sees a still page with reduced motion', async ({ page }) => {
    const animatedCount = () =>
      page.evaluate(
        () =>
          [...document.querySelectorAll('*')].filter((item) => getComputedStyle(item).animationName !== 'none').length,
      )
    await page.goto('/')
    expect(await animatedCount()).toBeGreaterThan(0)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    expect(await animatedCount()).toBe(0)

    await waitForHydration(page)
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
    const moodSwitch = page.getByRole('button', { name: /version/ })
    await expect(moodSwitch).toHaveClass(/is-docked/)
    expect(await moodSwitch.evaluate((element) => element.getAnimations().length)).toBe(0)
  })

  test('returns home from a missing page', async ({ page }) => {
    for (const [path, title, button, heading] of [
      ['/missing', 'This page does not exist', 'Go to the home page', 'From tenderto daring'],
      ['/ru/missing', 'Такой страницы нет', 'На главную', 'От нежногодо дерзкого'],
      ['/sr/missing', 'Ova stranica ne postoji', 'Na početnu', 'Od nežnogdo drskog'],
    ] as const) {
      await page.goto(path)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(title)
      await page.getByRole('button', { name: button }).click()
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading)
    }
  })
})
