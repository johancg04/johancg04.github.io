import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import PrimeVue from 'primevue/config'
import Card from 'primevue/card'
import Textarea from 'primevue/textarea'
import MyContactForm from '@/components/MyContactForm.vue'
import es from '@/locales/es.json'
import en from '@/locales/en.json'

// Fixture propio: las pruebas no dependen del contenido real de portfolio.json.
const fixture = vi.hoisted(() => ({
  perfil: {
    nombre: 'Persona de Prueba',
    correo: 'perfil@example.com',
    ubicacion: { es: 'Ciudad', en: 'City' },
  },
  proyectos: [],
  trayectoria: [],
  certificaciones: [],
  redes: [
    { name: 'GitHub', link: 'https://github.com/x', icon: 'pi pi-github', description: 'Código' },
  ],
}))

vi.mock('@/data/portfolio.json', () => ({ default: fixture }))

const ENDPOINT = 'https://formspree.io/f/prueba'

let wrapper
let i18n

function montar() {
  i18n = createI18n({ legacy: false, locale: 'es', fallbackLocale: 'es', messages: { es, en } })
  wrapper = mount(MyContactForm, {
    global: {
      plugins: [i18n, [PrimeVue, { unstyled: true }]],
      components: { Card, Textarea },
    },
  })
  return wrapper
}

const t = (clave) => i18n.global.t(clave)
const boton = () => wrapper.find('button[type="submit"]')
// Las regiones vivas están siempre montadas; el mensaje es el <p> que aparece dentro.
const regionExito = () => wrapper.find('[role="status"]')
const regionError = () => wrapper.find('[role="alert"]')
const exito = () => wrapper.find('[role="status"] p')
const error = () => wrapper.find('[role="alert"] p')

async function llenarYEnviar({ empresa = '' } = {}) {
  await wrapper.find('#first_name').setValue('Ana')
  await wrapper.find('#email').setValue('ana@example.com')
  await wrapper.find('textarea').setValue('Hola, ¿hablamos?')
  if (empresa) await wrapper.find('input[name="empresa"]').setValue(empresa)
  await wrapper.find('form').trigger('submit')
}

// jsdom no implementa la navegación: se reemplaza window.location por un objeto simple.
function stubLocation() {
  const location = { href: 'http://localhost/' }
  vi.stubGlobal('location', location)
  return location
}

describe('MyContactForm', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_FORMSPREE_ENDPOINT', ENDPOINT)
  })

  afterEach(() => {
    wrapper?.unmount()
    wrapper = undefined
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('idle: sin mensajes y con el botón habilitado', () => {
    montar()

    // Regiones vivas montadas desde el inicio y vacías, para que el lector anuncie el cambio.
    expect(regionExito().exists()).toBe(true)
    expect(regionExito().text()).toBe('')
    expect(regionError().exists()).toBe(true)
    expect(regionError().text()).toBe('')

    expect(exito().exists()).toBe(false)
    expect(error().exists()).toBe(false)
    expect(boton().attributes('disabled')).toBeUndefined()
    expect(boton().text()).toBe(t('contacto.formulario.enviar'))
  })

  it('sending: deshabilita el botón y muestra "enviando" mientras espera', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => new Promise(() => {})),
    )
    montar()

    await llenarYEnviar()

    expect(fetch).toHaveBeenCalledTimes(1)
    expect(boton().attributes('disabled')).toBeDefined()
    expect(boton().text()).toBe(t('contacto.formulario.enviando'))
    expect(exito().exists()).toBe(false)
    expect(error().exists()).toBe(false)
  })

  it('success: envía POST JSON al endpoint, muestra éxito y limpia los campos', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true }))
    montar()

    await llenarYEnviar()
    await flushPromises()

    expect(fetch).toHaveBeenCalledTimes(1)
    const [url, opciones] = fetch.mock.calls[0]
    expect(url).toBe(ENDPOINT)
    expect(opciones.method).toBe('POST')
    expect(opciones.headers).toMatchObject({ 'Content-Type': 'application/json' })
    expect(JSON.parse(opciones.body)).toEqual({
      name: 'Ana',
      email: 'ana@example.com',
      message: 'Hola, ¿hablamos?',
    })

    expect(exito().exists()).toBe(true)
    expect(exito().text()).toBe(t('contacto.formulario.exito'))
    expect(error().exists()).toBe(false)
    expect(wrapper.find('#first_name').element.value).toBe('')
    expect(wrapper.find('#email').element.value).toBe('')
    expect(wrapper.find('textarea').element.value).toBe('')
    expect(boton().attributes('disabled')).toBeUndefined()
  })

  it.each([
    ['la respuesta no es ok', () => vi.fn().mockResolvedValue({ ok: false, statusText: 'Error' })],
    ['fetch rechaza', () => vi.fn().mockRejectedValue(new TypeError('Failed to fetch'))],
  ])('error: muestra el mensaje de error cuando %s', async (_, crearFetch) => {
    vi.stubGlobal('fetch', crearFetch())
    montar()

    await llenarYEnviar()
    await flushPromises()

    expect(fetch).toHaveBeenCalledTimes(1)
    expect(error().exists()).toBe(true)
    expect(error().text()).toBe(t('contacto.formulario.error'))
    expect(exito().exists()).toBe(false)
    expect(boton().attributes('disabled')).toBeUndefined()
  })

  it.each([
    ['con endpoint', ENDPOINT],
    ['sin endpoint', ''],
  ])('honeypot (%s): no llama a fetch ni navega a mailto', async (_, endpoint) => {
    vi.stubEnv('VITE_FORMSPREE_ENDPOINT', endpoint)
    vi.stubGlobal('fetch', vi.fn())
    const location = stubLocation()
    montar()

    await llenarYEnviar({ empresa: 'Spam S.A.' })
    await flushPromises()

    expect(fetch).not.toHaveBeenCalled()
    expect(location.href).toBe('http://localhost/')
    expect(exito().exists()).toBe(false)
    expect(error().exists()).toBe(false)
  })

  it('sin endpoint: abre un mailto al correo del perfil', async () => {
    vi.stubEnv('VITE_FORMSPREE_ENDPOINT', '')
    vi.stubGlobal('fetch', vi.fn())
    const location = stubLocation()
    montar()

    await llenarYEnviar()
    await flushPromises()

    expect(fetch).not.toHaveBeenCalled()
    const url = new URL(location.href)
    expect(url.protocol).toBe('mailto:')
    expect(url.pathname).toBe(fixture.perfil.correo)
    expect(url.searchParams.get('subject')).toBe(t('contacto.formulario.asunto'))
    expect(url.searchParams.get('body')).toBe('Hola, ¿hablamos?\n\nAna <ana@example.com>')
  })
})
