<script setup>
import { computed } from 'vue'
import { usePortfolio } from '@/composables/usePortfolio'
import banner1376 from '@/assets/images/banner-1376.webp'
import banner688 from '@/assets/images/banner-688.webp'

const { perfil, certificaciones } = usePortfolio()
const name = computed(() => perfil.value.nombre)
const location = computed(() => perfil.value.ubicacion)
const cv = computed(() => perfil.value.cv)
const totalCertificaciones = computed(() => certificaciones.value.length)
const totalInstituciones = computed(
  () => new Set(certificaciones.value.map((c) => c.institucion)).size,
)
const ultimoAnio = computed(() => Math.max(...certificaciones.value.map((c) => c.anio)))

// Tarjetas de estadísticas: clave i18n de la etiqueta y valor mostrado.
const estadisticas = computed(() => [
  { clave: 'certificaciones', valor: totalCertificaciones.value },
  { clave: 'instituciones', valor: totalInstituciones.value },
  { clave: 'ultimoAnio', valor: ultimoAnio.value },
  { clave: 'universidadDetail', valor: null },
])

// Banner (LCP): WebP en dos anchos; sizes sigue el layout (ancho útil en móvil, máx. 28 rem
// hasta sm, 32 rem en sm-md y columna de 24 rem en lg).
const bannerSrcset = `${banner688} 688w, ${banner1376} 1376w`
const bannerSizes =
  '(min-width: 1024px) 24rem, (min-width: 640px) 32rem, min(28rem, calc(100vw - 2rem))'

// Clases comunes de los botones de acción (alto mínimo de 44 px y foco visible).
const boton =
  'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-primary px-5 py-2 font-mono text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto'
</script>

<template>
  <section class="section-container flex flex-col gap-6 pt-6 pb-12 sm:pt-10">
    <div class="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-10">
      <img
        :src="banner1376"
        :srcset="bannerSrcset"
        :sizes="bannerSizes"
        fetchpriority="high"
        :alt="$t('presentacion.bannerAlt')"
        width="1376"
        height="768"
        class="aspect-[43/24] h-auto w-full max-w-md rounded-xl border border-border object-cover sm:max-w-lg lg:order-last lg:max-w-none"
      />
      <div class="flex min-w-0 flex-col gap-4">
        <span
          class="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-primary sm:tracking-[0.3em]"
        >
          <span class="pi pi-code" aria-hidden="true"></span>
          {{ $t('presentacion.etiqueta') }}
        </span>
        <h1
          class="text-3xl leading-tight font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
        >
          {{ name }}
        </h1>
        <p
          class="max-w-prose font-mono text-sm leading-relaxed wrap-break-word text-muted-foreground sm:text-base"
        >
          {{ $t('presentacion.descripcion', { correo: perfil.correo }) }}
        </p>
        <div class="mt-2 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            v-if="cv"
            :href="cv"
            target="_blank"
            rel="noopener noreferrer"
            data-test="boton-cv"
            :class="[boton, 'bg-primary text-primary-foreground hover:bg-primary/90']"
          >
            <span class="pi pi-download" aria-hidden="true"></span>
            {{ $t('presentacion.botonesPresentation.descargarCV') }}
            <span class="sr-only">{{ $t('presentacion.nuevaPestana') }}</span>
          </a>
          <a
            href="#contacto"
            data-test="boton-contacto"
            :class="[boton, 'text-primary hover:bg-primary hover:text-primary-foreground']"
          >
            <span class="pi pi-envelope" aria-hidden="true"></span>
            {{ $t('presentacion.botonesPresentation.contactame') }}
          </a>
        </div>
      </div>
    </div>

    <ul class="flex flex-wrap gap-3 font-mono text-sm text-muted-foreground">
      <li
        class="inline-flex max-w-full min-w-0 items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5"
      >
        <span class="pi pi-graduation-cap shrink-0" aria-hidden="true"></span>
        <span class="min-w-0 wrap-break-word">{{ $t('presentacion.universidad') }}</span>
      </li>
      <li
        class="inline-flex max-w-full min-w-0 items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5"
      >
        <span class="pi pi-map-marker shrink-0" aria-hidden="true"></span>
        <span class="min-w-0 wrap-break-word">{{ location }}</span>
      </li>
    </ul>

    <ul class="flex flex-wrap gap-2 font-mono">
      <li
        v-for="(label, index) in perfil.habilidades"
        :key="index"
        class="inline-flex max-w-full items-center rounded-md border border-border bg-muted px-2.5 py-1 text-xs wrap-break-word text-foreground/80"
      >
        {{ label }}
      </li>
    </ul>

    <dl class="grid auto-rows-fr grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
      <div
        v-for="estadistica in estadisticas"
        :key="estadistica.clave"
        class="flex min-w-0 flex-col justify-between gap-2 rounded-md border border-border bg-card p-3 sm:p-6"
      >
        <dt
          class="font-mono text-[11px] wrap-anywhere text-muted-foreground uppercase sm:text-xs sm:tracking-wide"
        >
          {{ $t(`presentacion.detalles.${estadistica.clave}`) }}
        </dt>
        <dd class="text-2xl font-semibold text-primary">
          {{ estadistica.valor ?? $t('presentacion.detalles.universidadValor') }}
        </dd>
      </div>
    </dl>
  </section>
</template>
