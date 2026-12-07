import { describe, it, expect, vi, afterEach } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import PrimeVue from 'primevue/config'
import Button from 'primevue/button'
import MyToolbar from '@/components/MyToolbar.vue'
import es from '@/locales/es.json'
import en from '@/locales/en.json'

// Fixture propio: las pruebas no dependen del contenido real de portfolio.json.
const fixture = vi.hoisted(() => ({
  perfil: {
    nombre: 'Persona de Prueba',
    correo: 'perfil@example.com',
    cv: 'https://example.com/cv.pdf',
    ubicacion: { es: 'Ciudad', en: 'City' },
  },
  proyectos: [],
  trayectoria: [],
  certificaciones: [],
  redes: [],
}))

vi.mock('@/data/portfolio.json', () => ({ default: fixture }))

let wrapper
let i18n

function montar() {
  i18n = createI18n({ legacy: false, locale: 'es', fallbackLocale: 'es', messages: { es, en } })
  wrapper = mount(MyToolbar, {
    attachTo: document.body,
    global: {
      plugins: [i18n, [PrimeVue, { unstyled: true }]],
      components: { Button },
      // Transición real: el Drawer registra Escape en su hook @enter.
      stubs: { transition: false },
    },
  })
  return wrapper
}

const t = (clave) => i18n.global.t(clave)
const botonMenu = () => wrapper.find(`button[aria-label="${t('nav.abrirMenu')}"]`)
const dialogo = () => document.body.querySelector('[role="dialog"]')

afterEach(() => {
  wrapper?.unmount()
  document.body.innerHTML = ''
  localStorage.clear()
  document.documentElement.classList.remove('dark')
  fixture.perfil.cv = 'https://example.com/cv.pdf'
})

describe('MyToolbar', () => {
  it('el botón de menú indica su estado y abre el menú', async () => {
    montar()
    const boton = botonMenu()
    expect(boton.attributes('aria-expanded')).toBe('false')
    // Cerrado, el Drawer no está en el DOM: aria-controls no debe apuntar a un id inexistente.
    expect(boton.attributes('aria-controls')).toBeUndefined()
    expect(dialogo()).toBeNull()

    await boton.trigger('click')
    await flushPromises()

    expect(boton.attributes('aria-expanded')).toBe('true')
    expect(boton.attributes('aria-controls')).toBe('menu-movil')
    const menu = dialogo()
    expect(menu).not.toBeNull()
    expect(menu.id).toBe('menu-movil')
    expect(menu.querySelectorAll('nav a')).toHaveLength(4)
  })

  it('cierra el menú con Escape', async () => {
    montar()
    await botonMenu().trigger('click')
    await flushPromises()
    await new Promise((r) => setTimeout(r, 50))
    expect(dialogo()).not.toBeNull()

    document.dispatchEvent(new KeyboardEvent('keydown', { code: 'Escape', key: 'Escape' }))
    await flushPromises()

    expect(botonMenu().attributes('aria-expanded')).toBe('false')
  })

  it('cierra el menú al elegir un enlace', async () => {
    montar()
    await botonMenu().trigger('click')
    await flushPromises()

    dialogo().querySelector('nav a').click()
    await flushPromises()

    expect(botonMenu().attributes('aria-expanded')).toBe('false')
  })

  it('al elegir una sección en el menú, el foco pasa a su h2 y no al botón', async () => {
    const scroll = vi.fn()
    Element.prototype.scrollIntoView = scroll
    document.body.insertAdjacentHTML(
      'beforeend',
      '<section id="proyectos"><h2 id="proyectos-titulo" tabindex="-1">P</h2></section>',
    )
    montar()
    await botonMenu().trigger('click')
    await flushPromises()

    dialogo().querySelector('nav a[href="#proyectos"]').click()
    await flushPromises()
    await new Promise((r) => setTimeout(r, 50))

    expect(scroll).toHaveBeenCalled()
    expect(document.activeElement?.id).toBe('proyectos-titulo')
    delete Element.prototype.scrollIntoView
  })

  it('al cerrar el menú con Escape, el foco vuelve al botón de menú', async () => {
    montar()
    await botonMenu().trigger('click')
    await flushPromises()
    await new Promise((r) => setTimeout(r, 50))

    document.dispatchEvent(new KeyboardEvent('keydown', { code: 'Escape', key: 'Escape' }))
    await flushPromises()
    await new Promise((r) => setTimeout(r, 50))

    expect(document.activeElement).toBe(botonMenu().element)
  })

  it('enlaza el CV en una pestaña nueva con etiqueta accesible', () => {
    montar()
    const cv = wrapper.find('a[href="https://example.com/cv.pdf"]')
    expect(cv.exists()).toBe(true)
    expect(cv.attributes('target')).toBe('_blank')
    expect(cv.attributes('rel')).toBe('noopener noreferrer')
    expect(cv.attributes('aria-label')).toBe(t('botones.cvAria'))
  })

  it('no muestra el CV si no hay enlace', () => {
    fixture.perfil.cv = ''
    montar()
    expect(wrapper.find(`a[aria-label="${t('botones.cvAria')}"]`).exists()).toBe(false)
  })

  it('alterna el tema y el idioma guardándolos en localStorage', async () => {
    montar()
    await wrapper.find(`button[aria-label="${t('botones.temaOscuroAria')}"]`).trigger('click')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(localStorage.getItem('darkMode')).toBe('1')

    await wrapper.find(`button[aria-label="${t('botones.idiomaAria')}"]`).trigger('click')
    expect(i18n.global.locale.value).toBe('en')
    expect(localStorage.getItem('locale')).toBe('en')
  })
})
