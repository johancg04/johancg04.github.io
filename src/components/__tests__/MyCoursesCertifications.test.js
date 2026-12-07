import { describe, it, expect, vi, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import PrimeVue from 'primevue/config'
import Card from 'primevue/card'
import Button from 'primevue/button'
import MyCoursesCertifications from '@/components/MyCoursesCertifications.vue'
import es from '@/locales/es.json'
import en from '@/locales/en.json'

// Fixture propio: 14 certificaciones (3 destacadas) repartidas en dos instituciones.
const fixture = vi.hoisted(() => ({
  perfil: { nombre: 'Persona de Prueba', correo: 'perfil@example.com', ubicacion: 'Ciudad' },
  proyectos: [],
  trayectoria: [],
  certificaciones: Array.from({ length: 14 }, (_, i) => ({
    nombre: { es: `Curso ${i + 1}`, en: `Course ${i + 1}` },
    institucion: i < 10 ? 'Instituto A' : 'Instituto B',
    enlace: `https://example.com/cert/${i + 1}`,
    anio: 2020 + (i % 5),
    destacado: i < 3,
  })),
  redes: [],
}))

vi.mock('@/data/portfolio.json', () => ({ default: fixture }))

let wrapper
let i18n

function montar() {
  i18n = createI18n({ legacy: false, locale: 'es', fallbackLocale: 'es', messages: { es, en } })
  wrapper = mount(MyCoursesCertifications, {
    attachTo: document.body,
    global: {
      plugins: [i18n, [PrimeVue, { unstyled: true }]],
      components: { Card, Button },
    },
  })
  return wrapper
}

const t = (clave, params) => i18n.global.t(clave, params ?? {})
const mostrando = (visibles, total) => t('cursos.mostrando', { visibles, total })
const tarjetas = () => wrapper.findAll('ul a')
const contador = () => wrapper.find('[aria-live="polite"]')
const filtro = (texto) =>
  wrapper.findAll('[role="group"] button').find((b) => b.text().trim() === texto)
const botonTexto = (texto) => wrapper.findAll('button').find((b) => b.text().includes(texto))

describe('MyCoursesCertifications', () => {
  afterEach(() => {
    wrapper?.unmount()
    wrapper = undefined
  })

  it('muestra por defecto los destacados con el filtro marcado', () => {
    montar()

    expect(tarjetas()).toHaveLength(3)
    expect(filtro(t('cursos.destacados')).attributes('aria-pressed')).toBe('true')
    expect(filtro(t('cursos.todas')).attributes('aria-pressed')).toBe('false')
    expect(contador().text()).toBe(mostrando(3, 3))
    expect(botonTexto(t('cursos.verMas'))).toBeUndefined()
  })

  it('"Ver más" revela 6 tarjetas más, mueve el foco y actualiza el contador', async () => {
    montar()
    await filtro(t('cursos.todas')).trigger('click')

    expect(tarjetas()).toHaveLength(6)
    expect(contador().text()).toBe(mostrando(6, 14))

    await botonTexto(t('cursos.verMas')).trigger('click')
    await new Promise((r) => setTimeout(r))

    expect(tarjetas()).toHaveLength(12)
    expect(document.activeElement).toBe(tarjetas()[6].element)
    expect(contador().text()).toBe(mostrando(12, 14))

    await botonTexto(t('cursos.verMas')).trigger('click')
    expect(tarjetas()).toHaveLength(14)
    expect(botonTexto(t('cursos.verMas'))).toBeUndefined()

    await botonTexto(t('cursos.verMenos')).trigger('click')
    expect(tarjetas()).toHaveLength(6)
  })

  it('"Ver menos" lleva la sección a la vista y deja el foco en "Ver más"', async () => {
    const scroll = vi.fn()
    Element.prototype.scrollIntoView = scroll
    montar()
    await filtro(t('cursos.todas')).trigger('click')
    await botonTexto(t('cursos.verMas')).trigger('click')

    await botonTexto(t('cursos.verMenos')).trigger('click')
    await new Promise((r) => setTimeout(r))

    expect(tarjetas()).toHaveLength(6)
    expect(scroll).toHaveBeenCalledTimes(1)
    expect(scroll.mock.contexts[0]).toBe(wrapper.find('section').element)
    expect(document.activeElement).toBe(botonTexto(t('cursos.verMas')).element)
    delete Element.prototype.scrollIntoView
  })

  it('la sección se nombra con su h2, que puede recibir el foco', () => {
    montar()
    const h2 = wrapper.find('h2')
    expect(wrapper.find('section').attributes('aria-labelledby')).toBe(h2.attributes('id'))
    expect(h2.attributes('tabindex')).toBe('-1')
  })

  it('el nombre accesible de cada tarjeta es su título y el aviso de pestaña nueva', () => {
    montar()

    for (const tarjeta of tarjetas()) {
      const ids = tarjeta.attributes('aria-labelledby').split(' ')
      const nombre = ids.map((id) => document.getElementById(id)?.textContent.trim()).join(' ')
      expect(nombre).toBe(`${tarjeta.find('h3').text()} ${t('cursos.nuevaPestana')}`)
    }
  })

  it('cambiar de filtro reinicia el límite', async () => {
    montar()
    await filtro(t('cursos.todas')).trigger('click')
    await botonTexto(t('cursos.verMas')).trigger('click')
    expect(tarjetas()).toHaveLength(12)

    await filtro('Instituto A').trigger('click')
    expect(filtro('Instituto A').attributes('aria-pressed')).toBe('true')
    expect(tarjetas()).toHaveLength(6)
    expect(contador().text()).toBe(mostrando(6, 10))
  })
})
