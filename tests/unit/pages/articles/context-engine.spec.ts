import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ContextEngineArticle from '~/pages/articles/context-engine.vue'

describe('ContextEngine Article', () => {
  it('renders article title', async () => {
    const wrapper = await mountSuspended(ContextEngineArticle)
    expect(wrapper.text()).toContain('Context Engine')
    expect(wrapper.text()).toContain('Odin')
  })

  it('renders author name', async () => {
    const wrapper = await mountSuspended(ContextEngineArticle)
    expect(wrapper.text()).toContain('Kaio')
  })

  it('renders key measured metrics strip', async () => {
    const wrapper = await mountSuspended(ContextEngineArticle)
    const metrics = wrapper.find('[data-testid="context-engine-metrics"]')
    expect(metrics.exists()).toBe(true)
    expect(metrics.text()).toContain('0.38 ms')
    expect(metrics.text()).toContain('17 µs')
  })

  it('renders all technical sections and code blocks', async () => {
    const wrapper = await mountSuspended(ContextEngineArticle)
    expect(wrapper.text()).toContain('Data-Oriented Design')
    expect(wrapper.text()).toContain('TOON')
    expect(wrapper.text()).toContain('MiniMax-M3')
    expect(wrapper.text()).toContain('Hermes')
    expect(wrapper.text()).toContain('Request_Arena')
  })

  it('has semantic article tag and repository link', async () => {
    const wrapper = await mountSuspended(ContextEngineArticle)
    expect(wrapper.find('article').exists()).toBe(true)

    const repoLink = wrapper.find('[data-testid="context-engine-repo-link"]')
    expect(repoLink.exists()).toBe(true)
    expect(repoLink.attributes('href')).toBe('https://github.com/kakamorsch/context-engine')
  })

  it('has back to portfolio link', async () => {
    const wrapper = await mountSuspended(ContextEngineArticle)
    const link = wrapper.find('a[href="/"]')
    expect(link.exists()).toBe(true)
  })
})
