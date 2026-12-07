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
  <div id="cursos" class="mx-auto max-w-5xl scroll-mt-16 px-6 pb-12">
    <div
      class="text-2xl font-semibold tracking-tight sm:text-3xl pb-4 border-t border-border pt-12"
    >
      <span>{{ $t('cursos.titulo') }}</span>
    </div>
    <div class="mt-2 flex flex-wrap gap-2">
      <button class="cursor-pointer ml-2" @click="filtroActivo = DESTACADOS">
        <Chip
          :label="t('cursos.destacados')"
          icon="pi pi-star"
          class="px-3 py-1 justify-center font-normal text-[11px]"
          :class="filtroActivo === DESTACADOS ? 'bg-green-500 text-white' : ''"
        />
      </button>
      <button class="cursor-pointer ml-2" @click="filtroActivo = TODAS">
        <Chip
          :label="t('cursos.todas')"
          class="px-3 py-1 justify-center font-normal text-[11px]"
          :class="filtroActivo === TODAS ? 'bg-green-500 text-white' : ''"
        />
      </button>
      <button
        v-for="institution in institutions"
        :key="institution"
        class="cursor-pointer ml-2"
        @click="filtroActivo = institution"
      >
        <Chip
          :label="institution"
          class="px-3 py-1 justify-center font-normal text-[11px]"
          :class="filtroActivo === institution ? 'bg-green-500 text-white' : ''"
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
      >
        <Card
          style="width: 25rem; overflow: hidden"
          class="group flex h-full flex-col rounded-xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-green-500 hover:card-glow"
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
            <div class="mt-3 text-xs text-primary text-green-500">
              <span class="font-mono">{{ $t('cursos.verCertificado') }}</span>
              <span class="ml-1">-></span>
            </div>
          </template>
        </Card>
      </a>
    </div>
  </div>
</template>

<style scoped></style>
