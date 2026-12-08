import { describe, it, expect, vi, afterEach } from 'vitest'
import html from '../../index.html?raw'

// Se ejecuta el mismo script en línea que se publica (el único <script> sin atributos).
const codigo = html.match(/<script>([\s\S]*?)<\/script>/)[1]

function arrancar({ sistema, guardado }) {
  vi.stubGlobal('matchMedia', (consulta) => ({
    matches: consulta === '(prefers-color-scheme: dark)' && sistema === 'oscuro',
  }))
  if (guardado !== undefined) localStorage.setItem('darkMode', guardado)
  new Function(codigo)()
  return document.documentElement.classList.contains('dark') ? 'oscuro' : 'claro'
}

afterEach(() => {
  localStorage.clear()
  document.documentElement.classList.remove('dark')
})

describe('tema inicial (index.html)', () => {
  it.each([
    { sistema: 'oscuro', guardado: undefined, esperado: 'oscuro' },
    { sistema: 'claro', guardado: undefined, esperado: 'claro' },
    { sistema: 'oscuro', guardado: '0', esperado: 'claro' },
    { sistema: 'claro', guardado: '1', esperado: 'oscuro' },
  ])('sistema $sistema y guardado $guardado → $esperado', ({ esperado, ...caso }) => {
    expect(arrancar(caso)).toBe(esperado)
  })

  it('sigue al sistema si localStorage está bloqueado', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('bloqueado')
    })
    expect(arrancar({ sistema: 'oscuro' })).toBe('oscuro')
  })

  it('va en <head>, antes de cargar la aplicación', () => {
    expect(html.indexOf('<script>')).toBeLessThan(html.indexOf('</head>'))
  })
})
