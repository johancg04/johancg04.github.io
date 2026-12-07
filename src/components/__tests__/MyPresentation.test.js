import { describe, it, expect, vi, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import MyPresentation from '@/components/MyPresentation.vue'
import es from '@/locales/es.json'
import en from '@/locales/en.json'

// Fixture propio: las pruebas no dependen del contenido real de portfolio.json.
const fixture = vi.hoisted(() => ({
  perfil: {
    nombre: 'Persona de Prueba',
    correo: 'perfil@example.com',
    cv: 'https://example.com/cv.pdf',
    ubicacion: { es: 'Ciudad', en: 'City' },
    habilidades: ['Vue', { es: 'Pruebas', en: 'Testing' }],
  },
  proyectos: [],
  trayectoria: [],
  certificaciones: [
    { nombre: 'A', institucion: 'X', anio: 2024 },
    { nombre: 'B', institucion: 'Y', anio: 2025 },
  ],
  redes: [],
}))

vi.mock('@/data/portfolio.json', () => ({ default: fixture }))

let wrapper

function montar(locale = 'es') {
  const i18n = createI18n({ legacy: false, locale, fallbackLocale: 'es', messages: { es, en } })
  wrapper = mount(MyPresentation, { global: { plugins: [i18n] } })
  return { wrapper, t: i18n.global.t }
}

describe('MyPresentation', () => {
  afterEach(() => {
    wrapper?.unmount()
    wrapper = undefined
    fixture.perfil.cv = 'https://example.com/cv.pdf'
  })

  it('el botón de CV abre perfil.cv en una pestaña nueva', () => {
    const { t } = montar()
    const cv = wrapper.find('[data-test="boton-cv"]')

    expect(cv.exists()).toBe(true)
    expect(cv.attributes('href')).toBe(fixture.perfil.cv)
    expect(cv.attributes('target')).toBe('_blank')
    expect(cv.attributes('rel')).toBe('noopener noreferrer')
    // Texto visible + aviso de pestaña nueva solo para lectores de pantalla.
    expect(cv.text()).toBe(
      `${t('presentacion.botonesPresentation.descargarCV')} ${t('presentacion.nuevaPestana')}`,
    )
    expect(cv.find('.sr-only').text()).toBe(t('presentacion.nuevaPestana'))
  })

  it('oculta el botón de CV si perfil.cv está vacío', () => {
    fixture.perfil.cv = ''
    montar()

    expect(wrapper.find('[data-test="boton-cv"]').exists()).toBe(false)
  })

  it('Contáctame lleva a la sección #contacto', () => {
    const { t } = montar()
    const contacto = wrapper.find('[data-test="boton-contacto"]')

    expect(contacto.attributes('href')).toBe('#contacto')
    expect(contacto.text()).toBe(t('presentacion.botonesPresentation.contactame'))
  })

  it('muestra las estadísticas y el valor de universidad traducido', () => {
    const { t } = montar('en')
    const valores = wrapper.findAll('dd').map((dd) => dd.text())

    expect(valores).toEqual(['2', '2', '2025', t('presentacion.detalles.universidadValor')])
  })
})
