import { describe, it, expect, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import App from '@/App.vue'
import es from '@/locales/es.json'
import en from '@/locales/en.json'

let wrapper

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
})

describe('App', () => {
  it('el primer elemento enfocable salta al contenido principal', () => {
    const i18n = createI18n({
      legacy: false,
      locale: 'es',
      fallbackLocale: 'es',
      messages: { es, en },
    })
    // shallow: solo interesa la estructura de App, no las secciones.
    wrapper = mount(App, { shallow: true, global: { plugins: [i18n] } })

    const primero = wrapper.find('a')
    expect(primero.attributes('href')).toBe('#contenido')
    expect(primero.text()).toBe(i18n.global.t('nav.saltar'))

    const main = wrapper.find('main')
    expect(main.attributes('id')).toBe('contenido')
    // tabindex -1: el foco pasa a <main> al seguir el enlace.
    expect(main.attributes('tabindex')).toBe('-1')
  })
})
