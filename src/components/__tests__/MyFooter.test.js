import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import MyFooter from '@/components/MyFooter.vue'
import es from '@/locales/es.json'
import en from '@/locales/en.json'

// Fixture propio: las pruebas no dependen del contenido real de portfolio.json.
const fixture = vi.hoisted(() => ({
  perfil: { nombre: 'Persona de Prueba', correo: 'perfil@example.com' },
  proyectos: [],
  trayectoria: [],
  certificaciones: [],
  redes: [
    { name: 'GitHub', link: 'https://github.com/x', icon: 'pi pi-github', description: 'x' },
    {
      name: { es: 'CORREO', en: 'EMAIL' },
      link: 'mailto:perfil@example.com',
      icon: 'pi pi-envelope',
      description: 'perfil@example.com',
    },
  ],
}))

vi.mock('@/data/portfolio.json', () => ({ default: fixture }))

function montar(locale = 'es') {
  const i18n = createI18n({ legacy: false, locale, fallbackLocale: 'es', messages: { es, en } })
  return { wrapper: mount(MyFooter, { global: { plugins: [i18n] } }), t: i18n.global.t }
}

describe('MyFooter', () => {
  it('muestra el año actual, el nombre del perfil y el texto traducido', () => {
    const { wrapper, t } = montar()
    const texto = wrapper.find('p').text()

    expect(texto).toContain(String(new Date().getFullYear()))
    expect(texto).toContain(fixture.perfil.nombre)
    expect(texto).toContain(t('footer.derechos'))
  })

  it('enlaza cada red con aria-label; solo los enlaces web abren pestaña nueva', () => {
    const { wrapper, t } = montar('en')
    const enlaces = wrapper.findAll('nav a')

    expect(wrapper.find('nav').attributes('aria-label')).toBe(t('footer.redes'))
    expect(enlaces).toHaveLength(2)

    const [web, correo] = enlaces
    expect(web.attributes('href')).toBe('https://github.com/x')
    expect(web.attributes('target')).toBe('_blank')
    expect(web.attributes('rel')).toBe('noopener noreferrer')
    expect(web.attributes('aria-label')).toBe(`GitHub ${t('footer.nuevaPestana')}`)

    expect(correo.attributes('href')).toBe('mailto:perfil@example.com')
    expect(correo.attributes('target')).toBeUndefined()
    expect(correo.attributes('aria-label')).toBe('EMAIL')
  })
})
