import { createApp } from 'vue'
import App from './App.vue'
import PrimeVue from 'primevue/config'
import { definePreset } from '@primeuix/themes'
import Lara from '@primeuix/themes/lara'
import Toolbar from 'primevue/toolbar'
import Button from 'primevue/button'
import { i18n } from './i18n'

import 'primeicons/primeicons.css'
import './style.css'
import Card from 'primevue/card'
import Chip from 'primevue/chip'
import Textarea from 'primevue/textarea'

// Lara con un primario esmeralda más oscuro en claro (emerald-700) para cumplir contraste AA;
// en oscuro emerald-400 con texto zinc-950. Coincide con los tokens de style.css.
const LaraEsmeralda = definePreset(Lara, {
  semantic: {
    primary: {
      color: 'light-dark({primary.700}, {primary.400})',
      contrastColor: 'light-dark(#ffffff, {zinc.950})',
      hoverColor: 'light-dark({primary.800}, {primary.300})',
      activeColor: 'light-dark({primary.900}, {primary.200})',
    },
  },
})

const app = createApp(App)

app.use(PrimeVue, {
  theme: {
    preset: LaraEsmeralda,
    options: {
      // El modo oscuro se activa con la clase "dark" en <html> (ver MyToolbar)
      darkModeSelector: '.dark',
      // Orden de capas CSS para que Tailwind pueda sobrescribir a PrimeVue
      cssLayer: { name: 'primevue', order: 'theme, base, primevue' },
    },
  },
})
app.use(i18n)
app.component('Button', Button)
app.component('Toolbar', Toolbar)
app.component('Card', Card)
app.component('Chip', Chip)
app.component('Textarea', Textarea)
app.mount('#app')
