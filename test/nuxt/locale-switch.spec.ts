import { mountSuspended } from '@nuxt/test-utils/runtime'

import LayoutLocaleSwitch from '~/components/layout/LocaleSwitch.vue'

describe('LayoutLocaleSwitch', () => {
  it('links to the same addresses the server rendered, without query and hash', async () => {
    const wrapper = await mountSuspended(LayoutLocaleSwitch, { route: '/?utm_source=telegram#works' })

    expect(wrapper.findAll('a').map((link) => link.attributes('href'))).toEqual(['/', '/ru', '/sr'])
  })

  it.each([
    { route: '/', current: 'English' },
    { route: '/ru', current: 'Русский' },
    { route: '/sr', current: 'Srpski' },
  ])('marks $current as current on $route', async ({ route, current }) => {
    const wrapper = await mountSuspended(LayoutLocaleSwitch, { route })

    expect(wrapper.findAll('[aria-current="true"]').map((link) => link.attributes('aria-label'))).toEqual([current])
  })

  it('remembers the language only after a click', async () => {
    const wrapper = await mountSuspended(LayoutLocaleSwitch, { route: '/' })
    expect(document.cookie).not.toContain(LOCALE_COOKIE)

    await wrapper.get('[aria-label="Srpski"]').trigger('click')
    await vi.waitFor(() => expect(document.cookie).toContain(`${LOCALE_COOKIE}=sr`))
  })
})
