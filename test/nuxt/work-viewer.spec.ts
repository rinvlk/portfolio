import { mountSuspended } from '@nuxt/test-utils/runtime'

import HomeWorkViewer from '~/components/home/WorkViewer.vue'

const mountViewer = (modelValue: number | null) =>
  mountSuspended(HomeWorkViewer, {
    props: {
      modelValue,
      indexes: [0, 2],
      'onUpdate:modelValue': (value: number | null) => wrapper.setProps({ modelValue: value }),
    },
  })
let wrapper: Awaited<ReturnType<typeof mountViewer>>

describe('HomeWorkViewer', () => {
  it('shows the opened work and leafs only through the works of the current mood', async () => {
    wrapper = await mountViewer(0)
    const shownBrand = () => wrapper.get('.flip-face img').attributes('alt')
    expect(shownBrand()).toBe('ksuqkq')

    await wrapper.get('[aria-label="Next"]').trigger('click')
    expect(shownBrand()).toBe('blue_sun.tattoo')
    await wrapper.get('[aria-label="Next"]').trigger('click')
    expect(shownBrand()).toBe('ksuqkq')
    await wrapper.get('[aria-label="Previous"]').trigger('click')
    expect(shownBrand()).toBe('blue_sun.tattoo')
  })

  it('shows the first work of the mood when the opened one belongs to the other mood', async () => {
    wrapper = await mountViewer(1)

    expect(wrapper.get('.flip-face img').attributes('alt')).toBe('ksuqkq')
  })

  it('turns the work over and back to the front for the next one', async () => {
    wrapper = await mountViewer(0)
    const isTurned = () => wrapper.get('.flip-card').classes().includes('is-turned')

    await wrapper.get('.viewer-button.main').trigger('click')
    expect(isTurned()).toBe(true)
    await wrapper.get('[aria-label="Next"]').trigger('click')
    expect(isTurned()).toBe(false)
  })

  it('closes from the close button', async () => {
    wrapper = await mountViewer(0)

    await wrapper.get('[aria-label="Close"]').trigger('click')
    expect(wrapper.props('modelValue')).toBeNull()
  })
})
