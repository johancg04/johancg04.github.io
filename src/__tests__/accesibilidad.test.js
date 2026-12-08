import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import PrimeVue from 'primevue/config'
import Button from 'primevue/button'
import Card from 'primevue/card'
import Chip from 'primevue/chip'
import Textarea from 'primevue/textarea'
import axe from 'axe-core'
import App from '@/App.vue'
import { i18n } from '@/i18n'

// jsdom no calcula colores ni tamaños: estas reglas se revisan en el navegador (Lighthouse).
const opciones = {
  rules: { 'color-contrast': { enabled: false }, 'target-size': { enabled: false } },
}

let wrapper

// La página entera, con los datos y textos reales.
async function montar(idioma) {
  i18n.global.locale.value = idioma
  wrapper = mount(App, {
    attachTo: document.body,
    global: {
      plugins: [i18n, [PrimeVue, { unstyled: true }]],
      components: { Button, Card, Chip, Textarea },
      stubs: { transition: false },
    },
  })
  await flushPromises()
}

// Un resumen legible: si falla, dice qué regla y en qué elemento.
async function infracciones() {
  const { violations } = await axe.run(document, opciones)
  return violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)
}

// axe pide un canvas para reconocer iconos de fuente; jsdom no lo tiene y solo llena la salida.
beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
})

afterEach(() => {
  wrapper?.unmount()
  document.body.innerHTML = ''
  i18n.global.locale.value = 'es'
})

describe('accesibilidad (axe-core)', () => {
  it.each(['es', 'en'])('la página en %s no tiene infracciones', async (idioma) => {
    await montar(idioma)
    expect(document.querySelectorAll('main section').length).toBeGreaterThan(0)
    expect(await infracciones()).toEqual([])
  })

  it('el menú móvil abierto no tiene infracciones', async () => {
    await montar('es')
    await wrapper.find('button[aria-haspopup="dialog"]').trigger('click')
    await flushPromises()
    expect(document.querySelector('[role="dialog"]')).not.toBeNull()
    // El menú solo existe en móvil, donde la navegación de escritorio está oculta por CSS
    // (jsdom no lo aplica y vería dos navegaciones con el mismo nombre).
    document.querySelector('header nav').remove()
    expect(await infracciones()).toEqual([])
  })

  it('detecta una infracción introducida a propósito', async () => {
    await montar('es')
    document.querySelector('main').insertAdjacentHTML('beforeend', '<img src="x.png">')
    expect(await infracciones()).toEqual([expect.stringContaining('image-alt')])
  })
})
