import { describe, it, expect } from 'vitest'
import { LaraEsmeralda } from '@/theme'

// Código de la aplicación (sin pruebas), como texto.
const fuentes = import.meta.glob(['../**/*.{vue,js}', '!../**/__tests__/**'], {
  query: '?raw',
  import: 'default',
  eager: true,
})

describe('preset de PrimeVue', () => {
  it('incluye los tokens de cada componente de PrimeVue importado', () => {
    const importados = Object.values(fuentes).flatMap((codigo) =>
      [...codigo.matchAll(/from 'primevue\/(\w+)'/g)].map((m) => m[1]),
    )
    const componentes = importados.filter((nombre) => nombre !== 'config')

    expect(componentes).toContain('button')
    expect(Object.keys(LaraEsmeralda.components)).toEqual(expect.arrayContaining(componentes))
  })
})
