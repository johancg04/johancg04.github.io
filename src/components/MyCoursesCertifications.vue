<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePortfolio } from '@/composables/usePortfolio'

const { t } = useI18n()
const { certificaciones } = usePortfolio()

const institutions = computed(() => [...new Set(certificaciones.value.map((c) => c.institucion))])

// Filtros especiales; los textos dependen del idioma. Por defecto se muestran los destacados.
const DESTACADOS = Symbol('destacados')
const TODAS = Symbol('todas')
const filtroActivo = ref(DESTACADOS)

const certificacionesFiltradas = computed(() => {
  if (filtroActivo.value === TODAS) return certificaciones.value
  if (filtroActivo.value === DESTACADOS) return certificaciones.value.filter((c) => c.destacado)
  return certificaciones.value.filter((c) => c.institucion === filtroActivo.value)
})
</script>

<template>
  <section id="cursos" class="section-container section-anchor pb-12">
    <h2 class="section-title">
      {{ $t('cursos.titulo') }}
    </h2>
    <div class="mt-2 flex flex-wrap gap-2">
      <button
        class="cursor-pointer ml-2 rounded-2xl focus-visible:ring-2 focus-visible:ring-ring"
        @click="filtroActivo = DESTACADOS"
      >
        <Chip
          :label="t('cursos.destacados')"
          icon="pi pi-star"
          class="px-3 py-1 justify-center font-normal text-[11px]"
          :class="
            filtroActivo === DESTACADOS
              ? 'bg-primary text-primary-foreground [&_.p-chip-icon]:text-primary-foreground'
              : ''
          "
        />
      </button>
      <button
        class="cursor-pointer ml-2 rounded-2xl focus-visible:ring-2 focus-visible:ring-ring"
        @click="filtroActivo = TODAS"
      >
        <Chip
          :label="t('cursos.todas')"
          class="px-3 py-1 justify-center font-normal text-[11px]"
          :class="
            filtroActivo === TODAS
              ? 'bg-primary text-primary-foreground [&_.p-chip-icon]:text-primary-foreground'
              : ''
          "
        />
      </button>
      <button
        v-for="institution in institutions"
        :key="institution"
        class="cursor-pointer ml-2 rounded-2xl focus-visible:ring-2 focus-visible:ring-ring"
        @click="filtroActivo = institution"
      >
        <Chip
          :label="institution"
          class="px-3 py-1 justify-center font-normal text-[11px]"
          :class="
            filtroActivo === institution
              ? 'bg-primary text-primary-foreground [&_.p-chip-icon]:text-primary-foreground'
              : ''
          "
        />
      </button>
    </div>
    <div class="flex flex-wrap justify-center gap-7 mt-5">
      <a
        v-for="certification in certificacionesFiltradas"
        :key="certification.enlace"
        :href="certification.enlace"
        target="_blank"
        rel="noopener noreferrer"
        class="w-full max-w-[25rem] rounded-xl focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Card
          class="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-border bg-card p-4 text-card-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:card-glow"
        >
          <template #title>
            <span class="text-lg"> {{ certification.nombre }} - {{ certification.anio }} </span>
          </template>
          <template #content>
            <p class="mt-2 text-sm text-muted-foreground">
              {{ certification.institucion }}
            </p>
          </template>
          <template #footer>
            <div class="mt-3 text-xs text-primary">
              <span class="font-mono">{{ $t('cursos.verCertificado') }}</span>
              <span class="ml-1">-></span>
            </div>
          </template>
        </Card>
      </a>
    </div>
  </section>
</template>

<style scoped></style>
