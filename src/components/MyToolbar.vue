<script setup>
import { computed, ref, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import Drawer from 'primevue/drawer'
import { usePortfolio } from '@/composables/usePortfolio'

const { t, locale } = useI18n()
const { perfil } = usePortfolio()

// El Drawer solo existe en el DOM mientras está abierto: aria-controls se pone solo entonces,
// para no apuntar a un id inexistente.
const MENU_ID = 'menu-movil'

const secciones = [
  { key: 'nav.proyectos', target: 'proyectos' },
  { key: 'nav.trayectoria', target: 'trayectoria' },
  { key: 'nav.cursos', target: 'cursos' },
  { key: 'nav.contacto', target: 'contacto' },
]

const cv = computed(() => perfil.value.cv)

// Idioma: se guarda en localStorage ('locale'); i18n.js lo lee al iniciar.
function toggleLanguage() {
  locale.value = locale.value === 'es' ? 'en' : 'es'
  localStorage.setItem('locale', locale.value)
}

// Tema: clase "dark" en <html> y preferencia en localStorage ('darkMode'). El tema inicial lo
// aplica el script de index.html antes de que monte Vue.
const isDarkMode = ref(false)

function applyTheme(dark) {
  document.documentElement.classList.toggle('dark', dark)
}

function toggleDarkMode() {
  isDarkMode.value = !isDarkMode.value
  applyTheme(isDarkMode.value)
  localStorage.setItem('darkMode', isDarkMode.value ? '1' : '0')
}

const temaIcono = computed(() => (isDarkMode.value ? 'pi pi-sun' : 'pi pi-moon'))
const temaLabel = computed(() => (isDarkMode.value ? t('botones.claro') : t('botones.oscuro')))
const temaAria = computed(() =>
  isDarkMode.value ? t('botones.temaClaroAria') : t('botones.temaOscuroAria'),
)

// Navegación: scrollIntoView respeta el scroll-padding-top de <html> (style.css). Después el foco
// pasa al h2 de la sección (tabindex="-1"), para que el siguiente Tab siga desde allí.
function comportamientoScroll() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
}

function scrollToSection(target) {
  const seccion = document.getElementById(target)
  if (!seccion) return
  seccion.scrollIntoView({ behavior: comportamientoScroll(), block: 'start' })
  document.getElementById(`${target}-titulo`)?.focus({ preventScroll: true })
  history.replaceState(null, '', `#${target}`)
}

function irAlInicio() {
  window.scrollTo({ top: 0, behavior: comportamientoScroll() })
}

// Menú móvil (Drawer): el foco vuelve al botón que lo abrió al cerrarse (Escape, clic fuera,
// botón cerrar). Si se cerró al elegir un enlace, el foco va a la sección elegida.
const menuAbierto = ref(false)
const botonMenu = ref(null)
let seccionElegida = null

function abrirMenu() {
  menuAbierto.value = true
}

function cerrarMenu() {
  menuAbierto.value = false
}

async function devolverFoco() {
  if (seccionElegida) {
    const target = seccionElegida
    seccionElegida = null
    await nextTick()
    scrollToSection(target)
    return
  }
  const el = botonMenu.value?.$el ?? botonMenu.value
  el?.focus({ preventScroll: true })
}

function elegirSeccion(target) {
  seccionElegida = target
  cerrarMenu()
}

// Al pasar a escritorio con el menú abierto, se cierra.
let mqEscritorio = null
function alCambiarAncho(e) {
  if (e.matches) cerrarMenu()
}

// Sin preferencia guardada, el tema sigue los cambios del sistema.
let mqOscuro = null
function alCambiarSistema(e) {
  if (localStorage.getItem('darkMode') !== null) return
  isDarkMode.value = e.matches
  applyTheme(e.matches)
}

// Sección activa: la última (en orden) que cruza la franja superior de la ventana (bajo la
// cabecera y hasta el 35 % del alto). Así, al llegar a una sección, el final de la anterior que
// aún asoma arriba no la sigue marcando.
const seccionActiva = ref('')
const visibles = new Set()
let observer = null

function observarSecciones() {
  if (!('IntersectionObserver' in window)) return
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visibles.add(entry.target.id)
        else visibles.delete(entry.target.id)
      }
      seccionActiva.value = secciones.findLast((s) => visibles.has(s.target))?.target ?? ''
    },
    { rootMargin: '-64px 0px -65% 0px' },
  )
  for (const { target } of secciones) {
    const el = document.getElementById(target)
    if (el) observer.observe(el)
  }
}

onMounted(() => {
  isDarkMode.value = document.documentElement.classList.contains('dark')
  mqOscuro = window.matchMedia?.('(prefers-color-scheme: dark)') ?? null
  mqOscuro?.addEventListener('change', alCambiarSistema)

  observarSecciones()

  mqEscritorio = window.matchMedia?.('(min-width: 768px)') ?? null
  mqEscritorio?.addEventListener('change', alCambiarAncho)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  observer = null
  mqEscritorio?.removeEventListener('change', alCambiarAncho)
  mqOscuro?.removeEventListener('change', alCambiarSistema)
})

const claseFoco =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'

const claseEnlace = (target) => [
  'rounded-md font-mono text-xs transition-colors hover:bg-accent hover:text-accent-foreground',
  claseFoco,
  seccionActiva.value === target ? 'bg-accent text-primary' : 'text-muted-foreground',
]

const claseAccion = [
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-border bg-background font-mono text-xs font-medium text-foreground shadow-sm transition-colors hover:border-primary hover:bg-accent hover:text-accent-foreground',
  claseFoco,
]
</script>

<template>
  <div class="section-container flex h-14 items-center justify-between gap-2 md:h-16 lg:gap-3">
    <a
      href="#"
      :aria-label="$t('nav.inicio')"
      :class="[
        'inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md font-mono text-sm font-semibold text-foreground',
        claseFoco,
      ]"
      @click.prevent="irAlInicio"
    >
      <img src="/johan-dev-logo-64.webp" alt="" width="49" height="64" class="h-7 w-auto" />
      <span class="md:max-lg:sr-only">{{ $t('nav.marca') }}</span>
    </a>

    <!-- Escritorio: enlaces y acciones en una fila -->
    <nav :aria-label="$t('nav.etiqueta')" class="hidden md:block">
      <ul class="flex items-center gap-0.5 lg:gap-1">
        <li v-for="seccion in secciones" :key="seccion.target">
          <a
            :href="`#${seccion.target}`"
            :aria-current="seccionActiva === seccion.target ? 'true' : undefined"
            :class="[
              claseEnlace(seccion.target),
              'inline-flex h-9 items-center whitespace-nowrap px-1.5 lg:px-2.5',
            ]"
            @click.prevent="scrollToSection(seccion.target)"
          >
            {{ $t(seccion.key) }}
          </a>
        </li>
      </ul>
    </nav>

    <div class="hidden shrink-0 items-center gap-2 md:flex">
      <a
        v-if="cv"
        :href="cv"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="$t('botones.cvAria')"
        :class="[claseAccion, 'h-9 min-w-9 px-2.5']"
      >
        <i class="pi pi-download" aria-hidden="true" />
        <span class="md:max-lg:sr-only">{{ $t('botones.cv') }}</span>
      </a>
      <Button
        unstyled
        :aria-label="$t('botones.idiomaAria')"
        :class="[claseAccion, 'h-9 min-w-9 cursor-pointer px-2.5']"
        @click="toggleLanguage"
      >
        <i class="pi pi-language" aria-hidden="true" />
        <span class="md:max-lg:sr-only">{{ $t('botones.idioma') }}</span>
      </Button>
      <Button
        unstyled
        :aria-label="temaAria"
        :class="[claseAccion, 'h-9 min-w-9 cursor-pointer px-2.5']"
        @click="toggleDarkMode"
      >
        <i :class="temaIcono" aria-hidden="true" />
        <span class="md:max-lg:sr-only">{{ temaLabel }}</span>
      </Button>
    </div>

    <!-- Móvil: botón hamburguesa que abre el Drawer -->
    <Button
      ref="botonMenu"
      unstyled
      :aria-label="$t('nav.abrirMenu')"
      :aria-expanded="menuAbierto ? 'true' : 'false'"
      :aria-controls="menuAbierto ? MENU_ID : undefined"
      aria-haspopup="dialog"
      :class="[
        'inline-flex size-11 cursor-pointer items-center justify-center rounded-md text-foreground transition-colors hover:bg-accent md:hidden',
        claseFoco,
      ]"
      @click="abrirMenu"
    >
      <i class="pi pi-bars text-lg" aria-hidden="true" />
    </Button>

    <Drawer
      :id="MENU_ID"
      v-model:visible="menuAbierto"
      position="right"
      :header="$t('nav.menu')"
      :block-scroll="true"
      :aria-label="$t('nav.menu')"
      :close-button-props="{
        severity: 'secondary',
        text: true,
        rounded: true,
        'aria-label': $t('nav.cerrarMenu'),
        class: 'size-11',
      }"
      class="w-80 max-w-[85vw] border-l border-border bg-background text-foreground"
      @after-hide="devolverFoco"
    >
      <nav :aria-label="$t('nav.etiqueta')">
        <ul class="flex flex-col gap-1">
          <li v-for="seccion in secciones" :key="seccion.target">
            <a
              :href="`#${seccion.target}`"
              :aria-current="seccionActiva === seccion.target ? 'true' : undefined"
              :class="[claseEnlace(seccion.target), 'flex min-h-11 items-center px-3 text-sm']"
              @click.prevent="elegirSeccion(seccion.target)"
            >
              {{ $t(seccion.key) }}
            </a>
          </li>
        </ul>
      </nav>

      <div class="mt-6 flex flex-wrap gap-2 border-t border-border pt-6">
        <a
          v-if="cv"
          :href="cv"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="$t('botones.cvAria')"
          :class="[claseAccion, 'min-h-11 px-4']"
        >
          <i class="pi pi-download" aria-hidden="true" />
          {{ $t('botones.cv') }}
        </a>
        <Button
          unstyled
          :aria-label="$t('botones.idiomaAria')"
          :class="[claseAccion, 'min-h-11 cursor-pointer px-4']"
          @click="toggleLanguage"
        >
          <i class="pi pi-language" aria-hidden="true" />
          {{ $t('botones.idioma') }}
        </Button>
        <Button
          unstyled
          :aria-label="temaAria"
          :class="[claseAccion, 'min-h-11 cursor-pointer px-4']"
          @click="toggleDarkMode"
        >
          <i :class="temaIcono" aria-hidden="true" />
          {{ temaLabel }}
        </Button>
      </div>
    </Drawer>
  </div>
</template>
