import { mountSuspended } from '@nuxt/test-utils/runtime'

import LayoutMoodSwitch from '~/components/layout/MoodSwitch.vue'

describe('LayoutMoodSwitch', () => {
  afterEach(() => {
    delete document.documentElement.dataset.mood
    localStorage.clear()
  })

  it('switches the page to the tender mood and back, remembering the choice', async () => {
    const wrapper = await mountSuspended(LayoutMoodSwitch)
    const button = wrapper.get('button')
    expect(button.attributes('aria-pressed')).toBe('false')

    await button.trigger('click')
    expect(document.documentElement.dataset.mood).toBe('soft')
    expect(localStorage.getItem(MOOD_STORAGE_KEY)).toBe('soft')
    expect(button.attributes('aria-pressed')).toBe('true')

    await button.trigger('click')
    expect(document.documentElement.dataset.mood).toBeUndefined()
    expect(localStorage.getItem(MOOD_STORAGE_KEY)).toBe('dark')
  })

  it('picks up the mood the head script already set', async () => {
    document.documentElement.dataset.mood = 'soft'
    const wrapper = await mountSuspended(LayoutMoodSwitch)

    await vi.waitFor(() => expect(wrapper.get('button').attributes('aria-pressed')).toBe('true'))
  })
})
