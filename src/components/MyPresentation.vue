<script setup>
import { computed } from 'vue'
import { usePortfolio } from '@/composables/usePortfolio'

const { perfil, certificaciones } = usePortfolio()
const name = computed(() => perfil.value.nombre)
const location = computed(() => perfil.value.ubicacion)
const totalCertificaciones = computed(() => certificaciones.value.length)
const totalInstituciones = computed(
  () => new Set(certificaciones.value.map((c) => c.institucion)).size,
)
const ultimoAnio = computed(() => Math.max(...certificaciones.value.map((c) => c.anio)))
</script>

<template>
  <section class="section-container flex flex-col gap-4 pb-12">
    <div>
      <img src="../assets/images/banner.png" alt="Johan.Dev" class="w-75 h-48 mb-4 mt-3" />
      <span class="font-mono text-xs text-primary tracking-[0.3em] flex items-center gap-2">
        <span class="pi pi-code"></span>
        {{ $t('presentacion.etiqueta') }}
      </span>
      <h1 class="leading-tight font-bold text-4xl mt-2 tracking-tight sm:text-6xl">
        {{ name }}
      </h1>
      <p class="max-w-5xl text-base text-muted-foreground sm:text-lg font-mono">
        {{ $t('presentacion.descripcion', { correo: perfil.correo }) }}
      </p>
    </div>
    <div class="mt-3 flex flex-wrap gap-3">
      <Button
        icon="pi pi-download"
        :label="$t('presentacion.botonesPresentation.descargarCV')"
        class="border border-primary bg-primary text-primary-foreground inline-flex items-center justify-center gap-2 font-medium cursor-pointer font-mono rounded-md h-9 px-4 py-2 text-xs focus-visible:ring-2 focus-visible:ring-ring"
      ></Button>
      <Button
        icon="pi pi-envelope"
        :label="$t('presentacion.botonesPresentation.contactame')"
        class="border border-primary bg-transparent text-primary rounded-md hover:bg-primary hover:text-primary-foreground inline-flex items-center justify-center gap-2 font-medium cursor-pointer font-mono h-9 px-4 py-2 text-xs focus-visible:ring-2 focus-visible:ring-ring"
      ></Button>
    </div>
    <div class="mt-3 flex flex-wrap items-center gap-3 font-mono text-sm text-muted-foreground">
      <span
        class="inline-flex items-center gap-2 rounded-md border border-border bg-card px-2 py-1.5"
      >
        <span class="pi pi-graduation-cap"></span>
        {{ $t('presentacion.universidad') }}
      </span>
      <span
        class="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5"
      >
        <span class="pi pi-map-marker"></span>
        {{ location }}
      </span>
    </div>
    <div class="mt-2 gap-2 font-mono flex flex-wrap">
      <div
        v-for="(label, index) in perfil.habilidades"
        :key="index"
        class="border border-border inline-flex items-center gap-2 rounded-md px-2.5 py-0.5 text-xs bg-muted text-foreground/80"
      >
        {{ label }}
      </div>
    </div>
    <div class="mt-3 flex flex-wrap items-center justify-center gap-4 sm:gap-8">
      <div
        class="border border-border bg-card rounded-md inline-flex flex-col gap-2 px-4 py-4 sm:px-8 sm:py-6"
      >
        <span class="font-mono text-[15px] text-muted-foreground uppercase">
          {{ $t('presentacion.detalles.certificaciones') }}
        </span>
        <span class="font-semibold mt-1 text-2xl text-primary">
          {{ totalCertificaciones }}
        </span>
      </div>
      <div
        class="border border-border bg-card rounded-md inline-flex flex-col gap-2 px-4 py-4 sm:px-8 sm:py-6 font-mono"
      >
        <span class="font-mono text-[15px] text-muted-foreground uppercase">
          {{ $t('presentacion.detalles.instituciones') }}
        </span>
        <span class="font-semibold mt-1 text-2xl text-primary">
          {{ totalInstituciones }}
        </span>
      </div>
      <div
        class="border border-border bg-card rounded-md inline-flex flex-col gap-2 px-4 py-4 sm:px-8 sm:py-6"
      >
        <span class="font-mono text-[15px] text-muted-foreground uppercase">
          {{ $t('presentacion.detalles.ultimoAnio') }}
        </span>
        <span class="font-semibold mt-1 text-2xl text-primary">
          {{ ultimoAnio }}
        </span>
      </div>
      <div
        class="border border-border bg-card rounded-md inline-flex flex-col gap-2 px-4 py-4 sm:px-8 sm:py-6"
      >
        <span class="font-mono text-[15px] text-muted-foreground uppercase">
          {{ $t('presentacion.detalles.universidadDetail') }}
        </span>
        <span class="font-semibold mt-1 text-2xl text-primary"> UPC </span>
      </div>
    </div>
  </section>
</template>

<style scoped></style>
