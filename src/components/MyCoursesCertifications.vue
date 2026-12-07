<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePortfolio } from '@/composables/usePortfolio'

const { t } = useI18n()
const { certificaciones } = usePortfolio()

const institutions = computed(() => [...new Set(certificaciones.value.map((c) => c.institucion))])

// Filtros especiales; los textos dependen del idioma. Por defecto se muestran los destacados.
const DESTACADOS = Symbol('destacados')
const TODAS = Symbol('todas')
const filtroActivo = ref(DESTACADOS)

const filtros = computed(() => [
  { id: DESTACADOS, label: t('cursos.destacados'), icon: 'pi pi-star' },
  { id: TODAS, label: t('cursos.todas') },
  ...institutions.value.map((institucion) => ({ id: institucion, label: institucion })),
])

const certificacionesFiltradas = computed(() => {
  if (filtroActivo.value === TODAS) return certificaciones.value
  if (filtroActivo.value === DESTACADOS) return certificaciones.value.filter((c) => c.destacado)
  return certificaciones.value.filter((c) => c.institucion === filtroActivo.value)
})

// Tarjetas de 6 en 6: múltiplo de las columnas de la grilla (1, 2 y 3), así las filas
// quedan completas en todos los anchos, y coincide con el número de destacados.
const PASO = 6
const limite = ref(PASO)
watch(filtroActivo, () => (limite.value = PASO))

const total = computed(() => certificacionesFiltradas.value.length)
const visibles = computed(() => certificacionesFiltradas.value.slice(0, limite.value))
const hayMas = computed(() => limite.value < total.value)
// "Mostrando X de Y" con claves sin parámetros (la prueba de integridad de los locales
// solo admite el parámetro {correo}).
const contador = computed(
  () => `${t('cursos.mostrando')} ${visibles.value.length} ${t('cursos.de')} ${total.value}`,
)
const puedeVerMenos = computed(() => limite.value > PASO && total.value > PASO)

const grilla = ref(null)

// Al revelar más tarjetas, el foco pasa a la primera nueva para que teclado y lector sigan el hilo.
async function verMas() {
  const primeraNueva = limite.value
  limite.value += PASO
  await nextTick()
  grilla.value?.querySelectorAll('a')[primeraNueva]?.focus()
}

function verMenos() {
  limite.value = PASO
}
</script>

<template>
  <section id="cursos" class="section-container section-anchor pb-12">
    <h2 class="section-title">
      {{ $t('cursos.titulo') }}
    </h2>

    <!-- Filtros: una fila con scroll horizontal en móvil; en md+ envuelven en varias filas -->
    <div class="relative -mx-4 mt-2 sm:-mx-6 md:mx-0">
      <div
        role="group"
        :aria-label="t('cursos.filtros')"
        class="flex snap-x snap-mandatory scroll-px-4 gap-2 overflow-x-auto px-4 py-2 pe-12 [scrollbar-width:none] sm:scroll-px-6 sm:px-6 md:flex-wrap md:overflow-visible md:px-0 md:pe-0 [&::-webkit-scrollbar]:hidden"
      >
        <button
          v-for="filtro in filtros"
          :key="filtro.id"
          type="button"
          :aria-pressed="filtroActivo === filtro.id"
          class="inline-flex min-h-11 shrink-0 cursor-pointer snap-start items-center gap-2 rounded-full border px-4 text-sm whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none md:min-h-9"
          :class="
            filtroActivo === filtro.id
              ? 'border-primary bg-primary text-primary-foreground'
              : 'border-border bg-muted text-foreground hover:border-primary'
          "
          @click="filtroActivo = filtro.id"
        >
          <i v-if="filtro.icon" :class="filtro.icon" class="text-xs" aria-hidden="true"></i>
          {{ filtro.label }}
        </button>
      </div>
      <!-- Degradado en el borde derecho: indica que hay más filtros al deslizar -->
      <div
        class="pointer-events-none absolute inset-y-0 end-0 w-12 bg-linear-to-l from-background to-transparent md:hidden"
        aria-hidden="true"
      ></div>
    </div>

    <ul ref="grilla" class="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      <li v-for="certification in visibles" :key="certification.enlace" class="min-w-0">
        <a
          :href="certification.enlace"
          target="_blank"
          rel="noopener noreferrer"
          class="block h-full rounded-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
        >
          <Card
            class="group flex h-full flex-col rounded-xl border border-border bg-card p-4 text-card-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:card-glow [&_.p-card-body]:flex-1 [&_.p-card-content]:flex-1"
          >
            <template #title>
              <h3 class="text-lg leading-snug font-semibold break-words">
                {{ certification.nombre }}
              </h3>
            </template>
            <template #content>
              <p class="mt-2 flex flex-wrap gap-x-2 text-sm text-muted-foreground">
                <span class="break-words">{{ certification.institucion }}</span>
                <time :datetime="String(certification.anio)" class="font-mono">
                  {{ certification.anio }}
                </time>
              </p>
            </template>
            <template #footer>
              <div class="mt-3 text-xs text-primary">
                <span class="font-mono">{{ $t('cursos.verCertificado') }}</span>
                <span class="ml-1" aria-hidden="true">-></span>
              </div>
            </template>
          </Card>
        </a>
      </li>
    </ul>

    <div class="mt-6 flex flex-col items-center gap-3">
      <p class="text-sm text-muted-foreground" aria-live="polite">
        {{ contador }}
      </p>
      <div v-if="hayMas || puedeVerMenos" class="flex flex-wrap justify-center gap-3">
        <Button
          v-if="hayMas"
          :label="t('cursos.verMas')"
          icon="pi pi-chevron-down"
          severity="secondary"
          outlined
          class="min-h-11"
          @click="verMas"
        />
        <Button
          v-if="puedeVerMenos"
          :label="t('cursos.verMenos')"
          icon="pi pi-chevron-up"
          severity="secondary"
          text
          class="min-h-11"
          @click="verMenos"
        />
      </div>
    </div>
  </section>
</template>
