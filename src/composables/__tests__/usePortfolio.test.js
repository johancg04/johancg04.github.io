import { describe, it, expect, vi } from 'vitest'
import { defineComponent, unref } from 'vue'
import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import { usePortfolio } from '@/composables/usePortfolio'

// Fixture propio: las pruebas no dependen del contenido real de portfolio.json.
const fixture = vi.hoisted(() => ({
  perfil: {
    nombre: 'Persona de Prueba',
    correo: 'prueba@example.com',
    cv: 'https://example.com/cv.pdf',
    ubicacion: { es: 'Ciudad (ES)', en: 'City (EN)' },
    habilidades: ['Python', { es: 'Algoritmos', en: 'Algorithms' }],
  },
  proyectos: [
    {
      nombre: 'Proyecto A',
      descripcion: { es: 'Descripción A', en: 'Description A' },
      tecnologias: ['Vue', 'Vite'],
      enlace: 'https://example.com/a',
    },
    {
      nombre: 'Proyecto B',
      descripcion: { es: 'Solo en español' },
      tecnologias: ['Java'],
      enlace: 'https://example.com/b',
    },
    {
      nombre: 'Proyecto C',
      descripcion: 'Texto no bilingüe',
      tecnologias: [],
      enlace: 'https://example.com/c',
    },
  ],
  trayectoria: [
    {
      year: '2024',
      title: { es: 'Título ES', en: 'Title EN' },
      description: { es: 'Descripción ES' },
    },
  ],
  certificaciones: [
    {
      nombre: { es: 'Certificado ES', en: 'Certificate EN' },
      institucion: 'Institución X',
      enlace: 'https://example.com/cert',
    },
  ],
  redes: [
    { name: 'GitHub', link: 'https://github.com/x', icon: 'pi pi-github', description: 'Código' },
  ],
}))

vi.mock('@/data/portfolio.json', () => ({ default: fixture }))

function montar(locale = 'es') {
  const i18n = createI18n({
    legacy: false,
    locale,
    fallbackLocale: 'es',
    messages: { es: {}, en: {} },
  })
  let portfolio
  const Prueba = defineComponent({
    setup() {
      portfolio = usePortfolio()
      return () => null
    },
  })
  const wrapper = mount(Prueba, { global: { plugins: [i18n] } })
  return { i18n, portfolio, wrapper }
}

describe('usePortfolio', () => {
  it('resuelve los campos bilingües en español', () => {
    const { portfolio } = montar('es')

    expect(portfolio.perfil.value.ubicacion).toBe('Ciudad (ES)')
    expect(portfolio.proyectos.value[0].descripcion).toBe('Descripción A')
    expect(portfolio.trayectoria.value[0].title).toBe('Título ES')
    expect(portfolio.certificaciones.value[0].nombre).toBe('Certificado ES')
  })

  it('resuelve los campos bilingües en inglés', () => {
    const { portfolio } = montar('en')

    expect(portfolio.perfil.value.ubicacion).toBe('City (EN)')
    expect(portfolio.proyectos.value[0].descripcion).toBe('Description A')
    expect(portfolio.trayectoria.value[0].title).toBe('Title EN')
    expect(portfolio.certificaciones.value[0].nombre).toBe('Certificate EN')
  })

  it('actualiza los computed al cambiar el locale', () => {
    const { i18n, portfolio } = montar('es')
    expect(portfolio.perfil.value.ubicacion).toBe('Ciudad (ES)')

    i18n.global.locale.value = 'en'
    expect(portfolio.perfil.value.ubicacion).toBe('City (EN)')
    expect(portfolio.proyectos.value[0].descripcion).toBe('Description A')
    expect(portfolio.trayectoria.value[0].title).toBe('Title EN')
    expect(portfolio.certificaciones.value[0].nombre).toBe('Certificate EN')

    i18n.global.locale.value = 'es'
    expect(portfolio.perfil.value.ubicacion).toBe('Ciudad (ES)')
    expect(portfolio.certificaciones.value[0].nombre).toBe('Certificado ES')
  })

  it('usa el texto en español cuando falta la traducción en inglés', () => {
    const { portfolio } = montar('en')

    expect(portfolio.proyectos.value[1].descripcion).toBe('Solo en español')
    expect(portfolio.trayectoria.value[0].description).toBe('Descripción ES')
  })

  it('deja iguales los campos no bilingües', () => {
    const { portfolio } = montar('en')

    expect(portfolio.perfil.value.nombre).toBe('Persona de Prueba')
    expect(portfolio.perfil.value.correo).toBe('prueba@example.com')
    expect(portfolio.perfil.value.cv).toBe('https://example.com/cv.pdf')
    expect(portfolio.proyectos.value[2].descripcion).toBe('Texto no bilingüe')
    expect(portfolio.proyectos.value[0]).toMatchObject({
      nombre: 'Proyecto A',
      tecnologias: ['Vue', 'Vite'],
      enlace: 'https://example.com/a',
    })
    expect(portfolio.trayectoria.value[0].year).toBe('2024')
    expect(portfolio.certificaciones.value[0]).toMatchObject({
      institucion: 'Institución X',
      enlace: 'https://example.com/cert',
    })
  })

  it('resuelve las habilidades del perfil según el locale', () => {
    const { i18n, portfolio } = montar('es')
    expect(portfolio.perfil.value.habilidades).toEqual(['Python', 'Algoritmos'])

    i18n.global.locale.value = 'en'
    expect(portfolio.perfil.value.habilidades).toEqual(['Python', 'Algorithms'])

    i18n.global.locale.value = 'es'
    expect(portfolio.perfil.value.habilidades).toEqual(['Python', 'Algoritmos'])
  })

  it('devuelve redes tal cual', () => {
    const { portfolio } = montar('en')

    // unref: funciona tanto si redes es un array como si es un computed.
    expect(unref(portfolio.redes)).toEqual(fixture.redes)
  })
})
