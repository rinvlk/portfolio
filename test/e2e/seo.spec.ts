import { expect, test } from '@playwright/test'

test.use({ javaScriptEnabled: false })

for (const { path, lang, heading, name } of [
  { path: '/', lang: 'en-US', heading: 'From tenderto daring', name: 'Julia Kupina' },
  { path: '/ru', lang: 'ru-RU', heading: 'От нежногодо дерзкого', name: 'Юлия Купина' },
  { path: '/sr', lang: 'sr-Latn-RS', heading: 'Od nežnogdo drskog', name: 'Julija Kupina' },
]) {
  test(`gives crawlers the full ${lang} page without JavaScript`, async ({ page, request }) => {
    await page.goto(path)
    const attribute = (selector: string, attributeName: string) =>
      page.locator(selector).evaluate((element, key) => element.getAttribute(key) ?? '', attributeName)
    const pathOf = (url: string) => new URL(url).pathname

    await expect(page.locator('html')).toHaveAttribute('lang', lang)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading)
    await expect(page.getByRole('heading', { level: 2 })).toHaveCount(2)
    await expect(page.getByRole('heading', { level: 3 })).toHaveCount(3)
    await expect(page.getByRole('contentinfo')).toContainText('Julia Kupina')
    expect(await page.title()).toContain(name)
    const description = await attribute('meta[name="description"]', 'content')
    expect(description.length).toBeGreaterThanOrEqual(120)
    expect(description.length).toBeLessThanOrEqual(160)

    const canonical = await attribute('link[rel="canonical"]', 'href')
    expect(canonical).toMatch(/^https:\/\/(?!localhost)[^/]+(\/|$)/)
    expect(pathOf(canonical)).toBe(path)
    expect(pathOf(await attribute('link[hreflang="en"]', 'href'))).toBe('/')
    expect(pathOf(await attribute('link[hreflang="ru"]', 'href'))).toBe('/ru')
    expect(pathOf(await attribute('link[hreflang="sr"]', 'href'))).toBe('/sr')
    expect(pathOf(await attribute('link[hreflang="x-default"]', 'href'))).toBe('/')

    const imagePath = pathOf(await attribute('meta[property="og:image"]', 'content'))
    expect(imagePath).toBe(`/images/og/${path === '/' ? 'en' : path.slice(1)}.jpg`)
    expect(await attribute('meta[property="og:image:width"]', 'content')).toBe('1200')
    expect(await attribute('meta[property="og:image:height"]', 'content')).toBe('630')
    expect(await attribute('meta[name="twitter:card"]', 'content')).toBe('summary_large_image')
    const image = await request.get(imagePath)
    expect(image.headers()['content-type']).toBe('image/jpeg')
    expect((await image.body()).length).toBeLessThan(300_000)

    const schema = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '')
    const person = schema['@graph'].find((node: { '@type': string }) => node['@type'] === 'Person')
    expect(person).toMatchObject({ name, alternateName: 'Julia Kupina', sameAs: ['https://t.me/rinvlkk'] })
    expect(schema['@graph']).toContainEqual(
      expect.objectContaining({
        '@type': expect.arrayContaining(['ProfilePage']),
        mainEntity: { '@id': person['@id'] },
      }),
    )
    expect(schema['@graph']).toContainEqual(expect.objectContaining({ '@type': 'WebSite', name }))
  })
}

test('publishes robots.txt and a sitemap with every language', async ({ request }) => {
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap: ')
  for (const [file, path] of [
    ['en-US', '/'],
    ['ru-RU', '/ru'],
    ['sr-Latn-RS', '/sr'],
  ]) {
    expect(await (await request.get(`/__sitemap__/${file}.xml`)).text()).toMatch(
      new RegExp(`<loc>https://[^/<]+${path}</loc>`),
    )
  }
})
