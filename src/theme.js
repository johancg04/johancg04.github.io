import { definePreset } from '@primeuix/themes'
// Solo los tokens de los componentes que se usan: importar Lara entero suma los de todos.
// Al usar otro componente de PrimeVue hay que añadir aquí su entrada.
import base from '@primeuix/themes/lara/base'
import badge from '@primeuix/themes/lara/badge' // lo usa Button
import button from '@primeuix/themes/lara/button'
import card from '@primeuix/themes/lara/card'
import chip from '@primeuix/themes/lara/chip'
import drawer from '@primeuix/themes/lara/drawer'
import ripple from '@primeuix/themes/lara/ripple' // directiva de Button
import textarea from '@primeuix/themes/lara/textarea'

const Lara = { ...base, components: { badge, button, card, chip, drawer, ripple, textarea } }

// Medidas de Lara 3 (la última con licencia MIT es la 2, que usa unas ligeramente mayores): se
// fijan para que el menú, las tarjetas y las etiquetas se vean igual que antes.
const medidas = {
  semantic: { iconSize: '0.875rem', overlay: { modal: { padding: '1.25rem' } } },
  components: {
    drawer: { title: { fontSize: '1.25rem' } },
    card: { body: { padding: '1.25rem', gap: '0.625rem' }, title: { fontSize: '1.125rem' } },
    chip: {
      paddingX: '0.75rem',
      paddingY: '0.5rem',
      image: { width: '1.75rem', height: '1.75rem' },
      icon: { size: '0.875rem' },
      removeIcon: { size: '0.875rem' },
    },
  },
}

// Lara con un primario esmeralda más oscuro en claro (emerald-700) para cumplir contraste AA;
// en oscuro emerald-400 con texto zinc-950. Coincide con los tokens de style.css.
export const LaraEsmeralda = definePreset(Lara, {
  ...medidas,
  semantic: {
    ...medidas.semantic,
    primary: {
      color: 'light-dark({primary.700}, {primary.400})',
      contrastColor: 'light-dark(#ffffff, {zinc.950})',
      hoverColor: 'light-dark({primary.800}, {primary.300})',
      activeColor: 'light-dark({primary.900}, {primary.200})',
    },
  },
})
