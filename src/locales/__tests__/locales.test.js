import { describe, it, expect, vi } from 'vitest'
import { createI18n } from 'vue-i18n'
import es from '@/locales/es.json'
import en from '@/locales/en.json'

// Valor de prueba para cualquier parámetro con nombre ({correo}, {total}...).
const VALOR = 'x'
const parametros = (crudo) =>
  Object.fromEntries([...crudo.matchAll(/\{(\w+)\}/g)].map(([, nombre]) => [nombre, VALOR]))

// Lista [clave, valor] de todas las hojas del objeto de mensajes.
function hojas(obj, prefijo = '') {
  return Object.entries(obj).flatMap(([k, v]) => {
    const clave = prefijo ? `${prefijo}.${k}` : k
    return v && typeof v === 'object' ? hojas(v, clave) : [[clave, v]]
  })
}

const claves = (obj) => hojas(obj).map(([clave]) => clave)

// Texto que debería producir t(): literales {'x'} resueltos y parámetros {nombre} sustituidos.
const textoEsperado = (crudo) =>
  crudo.replace(/\{'([^']*)'\}|\{\w+\}/g, (_, literal) => literal ?? VALOR)

// Traduce cada hoja y devuelve la lista de problemas encontrados (vacía si todo está bien).
function problemas(messages, locale) {
  const i18n = createI18n({
    legacy: false,
    locale,
    fallbackLocale: locale,
    messages: { [locale]: messages },
  })
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
  const error = vi.spyOn(console, 'error').mockImplementation(() => {})
  const encontrados = []

  try {
    for (const [clave, crudo] of hojas(messages)) {
      const id = `${locale}:${clave}`
      if (typeof crudo !== 'string') {
        encontrados.push(`${id}: el valor no es texto`)
        continue
      }
      warn.mockClear()
      error.mockClear()
      let salida
      try {
        salida = i18n.global.t(clave, parametros(crudo))
      } catch (e) {
        encontrados.push(`${id}: t() lanzó "${e.message.split('\n')[0]}"`)
        continue
      }
      const avisos = [...warn.mock.calls, ...error.mock.calls]
      if (avisos.length) {
        encontrados.push(`${id}: avisos de vue-i18n: ${avisos.map((a) => a.join(' ')).join(' / ')}`)
      }
      const esperado = textoEsperado(crudo)
      if (salida !== esperado) {
        encontrados.push(`${id}: se esperaba "${esperado}" y t() devolvió "${salida}"`)
      }
    }
  } finally {
    warn.mockRestore()
    error.mockRestore()
  }
  return encontrados
}

describe('integridad de los locales', () => {
  it('es.json y en.json tienen exactamente las mismas claves', () => {
    const clavesEs = claves(es).sort()
    const clavesEn = claves(en).sort()

    expect(
      clavesEs.filter((c) => !clavesEn.includes(c)),
      'claves que faltan en en.json',
    ).toEqual([])
    expect(
      clavesEn.filter((c) => !clavesEs.includes(c)),
      'claves que faltan en es.json',
    ).toEqual([])
    expect(clavesEs).toEqual(clavesEn)
  })

  it.each([
    ['es', es],
    ['en', en],
  ])('todas las claves de %s.json compilan y se traducen al texto esperado', (locale, messages) => {
    expect(hojas(messages).length).toBeGreaterThan(0)
    expect(problemas(messages, locale)).toEqual([])
  })

  describe('detecta caracteres especiales sin escapar (copias de prueba, no los archivos reales)', () => {
    const copia = () => structuredClone(es)

    it('un "|" sin escapar (separador de plurales) recorta el texto', () => {
      const mensajes = copia()
      mensajes.meta.titulo = 'Johan.Dev | Estudiante de Ingeniería de Software'

      const encontrados = problemas(mensajes, 'es')
      expect(encontrados).toHaveLength(1)
      expect(encontrados[0]).toMatch(/^es:meta\.titulo: /)
      expect(encontrados[0]).toContain('t() devolvió "Johan.Dev"')
    })

    it('un "@" sin escapar (mensaje enlazado) rompe la compilación', () => {
      const mensajes = copia()
      mensajes.contacto.formulario.placeholderCorreo = 'usuario@gmail.com'

      const encontrados = problemas(mensajes, 'es')
      expect(encontrados).toHaveLength(1)
      expect(encontrados[0]).toMatch(/^es:contacto\.formulario\.placeholderCorreo: /)
      expect(encontrados[0]).toContain('Message compilation error')
    })

    it('las versiones escapadas pasan la comprobación', () => {
      const mensajes = copia()
      mensajes.meta.titulo = "A {'|'} B"
      mensajes.contacto.formulario.placeholderCorreo = "a{'@'}b.com"

      expect(problemas(mensajes, 'es')).toEqual([])
    })
  })
})
