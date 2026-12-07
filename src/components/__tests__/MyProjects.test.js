import { describe, it, expect, vi, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import PrimeVue from 'primevue/config'
import Card from 'primevue/card'
import Chip from 'primevue/chip'
import MyProjects from '@/components/MyProjects.vue'
import es from '@/locales/es.json'
import en from '@/locales/en.json'

// Fixture propio: las pruebas no dependen del contenido real de portfolio.json.
const fixture = vi.hoisted(() => ({
  perfil: { nombre: 'Persona de Prueba', correo: 'perfil@example.com', ubicacion: 'Ciudad' },
  proyectos: [
    {
      nombre: 'Proyecto A',
      descripcion: { es: 'Descripción larga A', en: 'Long description A' },
      enlace: 'https://example.com/a',
      tecnologias: ['Vue'],
    },
    {
      nombre: { es: 'Proyecto B', en: 'Project B' },
      descripcion: { es: 'Descripción larga B', en: 'Long description B' },
      enlace: 'https://example.com/b',
      tecnologias: ['Node'],
    },
  ],
  trayectoria: [],
  certificaciones: [],
  redes: [],
}))

vi.mock('@/data/portfolio.json', () => ({ default: fixture }))

let wrapper

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
})

describe('MyProjects', () => {
  it('el nombre accesible de cada tarjeta es su título y el aviso de pestaña nueva', () => {
    const i18n = createI18n({
      legacy: false,
      locale: 'es',
      fallbackLocale: 'es',
      messages: { es, en },
    })
    wrapper = mount(MyProjects, {
      attachTo: document.body,
      global: { plugins: [i18n, [PrimeVue, { unstyled: true }]], components: { Card, Chip } },
    })

    const enlaces = wrapper.findAll('a')
    expect(enlaces).toHaveLength(2)
    for (const enlace of enlaces) {
      const ids = enlace.attributes('aria-labelledby').split(' ')
      const nombre = ids.map((id) => document.getElementById(id)?.textContent.trim()).join(' ')
      expect(nombre).toBe(`${enlace.find('h3').text()} ${i18n.global.t('proyectos.nuevaPestana')}`)
      expect(nombre).not.toContain('Descripción')
    }
  })
})
