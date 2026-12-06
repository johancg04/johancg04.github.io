import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { defineComponent, nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import { useSeo } from '@/composables/useSeo'
import es from '@/locales/es.json'
import en from '@/locales/en.json'

const METAS = [
  ['name', 'description'],
  ['property', 'og:title'],
  ['property', 'og:description'],
  ['property', 'og:locale'],
  ['name', 'twitter:title'],
  ['name', 'twitter:description'],
]

const meta = (attr, valor) =>
  document.head.querySelector(`meta[${attr}="${valor}"]`).getAttribute('content')

let wrapper

function montar(locale) {
  const i18n = createI18n({ legacy: false, locale, fallbackLocale: 'es', messages: { es, en } })
  const Prueba = defineComponent({
    setup() {
      useSeo()
      return () => null
    },
  })
  wrapper = mount(Prueba, { global: { plugins: [i18n] } })
  return i18n
}

function esperarSeo({ lang, titulo, descripcion, ogLocale }) {
  expect(document.documentElement.lang).toBe(lang)
  expect(document.title).toBe(titulo)
  expect(meta('name', 'description')).toBe(descripcion)
  expect(meta('property', 'og:title')).toBe(titulo)
  expect(meta('property', 'og:description')).toBe(descripcion)
  expect(meta('property', 'og:locale')).toBe(ogLocale)
  expect(meta('name', 'twitter:title')).toBe(titulo)
  expect(meta('name', 'twitter:description')).toBe(descripcion)
}

const ES = {
  lang: 'es',
  // Regresión: un "|" sin escapar en el locale recortaba el título a "Johan.Dev".
  titulo: 'Johan.Dev | Estudiante de Ingeniería de Software',
  descripcion: es.meta.descripcion,
  ogLocale: 'es_PE',
}

const EN = {
  lang: 'en',
  titulo: 'Johan.Dev | Software Engineering Student',
  descripcion: en.meta.descripcion,
  ogLocale: 'en_US',
}

describe('useSeo', () => {
  beforeEach(() => {
    document.head.innerHTML = METAS.map(
      ([attr, valor]) => `<meta ${attr}="${valor}" content="" />`,
    ).join('')
    document.title = ''
    document.documentElement.lang = ''
  })

  afterEach(() => {
    wrapper?.unmount()
    wrapper = undefined
    document.head.innerHTML = ''
  })

  it('sincroniza lang, título y metas en español', () => {
    montar('es')
    esperarSeo(ES)
  })

  it('sincroniza lang, título y metas en inglés', () => {
    montar('en')
    esperarSeo(EN)
  })

  it('actualiza todo al cambiar el locale', async () => {
    const i18n = montar('es')
    esperarSeo(ES)

    i18n.global.locale.value = 'en'
    await nextTick()
    esperarSeo(EN)

    i18n.global.locale.value = 'es'
    await nextTick()
    esperarSeo(ES)
  })
})
