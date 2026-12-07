<script setup>
import { usePortfolio } from '@/composables/usePortfolio'

const { proyectos } = usePortfolio()

// El cuerpo de la tarjeta crece para que el pie quede abajo y las alturas coincidan por fila.
// Un solo padding: el de la tarjeta (el cuerpo de PrimeVue va sin padding).
const cardPt = {
  body: { class: 'flex flex-1 flex-col p-0' },
  content: { class: 'flex-1' },
}
</script>

<template>
  <section id="proyectos" aria-labelledby="proyectos-titulo" class="section-container pb-12">
    <h2 id="proyectos-titulo" tabindex="-1" class="section-title focus:outline-none">
      {{ $t('proyectos.titulo') }}
    </h2>
    <p class="max-w-2xl text-sm text-muted-foreground">{{ $t('proyectos.enunciado') }}</p>
    <div class="mt-5 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
      <!-- Nombre accesible del enlace: título + aviso de pestaña nueva (no todo el texto de la tarjeta) -->
      <a
        v-for="(proyecto, i) in proyectos"
        :key="proyecto.enlace"
        :href="proyecto.enlace"
        :aria-labelledby="`proyecto-${i}-titulo proyecto-${i}-pestana`"
        target="_blank"
        rel="noopener noreferrer"
        class="block h-full min-w-0 rounded-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
      >
        <Card
          :pt="cardPt"
          class="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-border bg-card p-5 text-card-foreground transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:card-glow sm:p-6"
        >
          <template #title>
            <h3 :id="`proyecto-${i}-titulo`" class="wrap-break-word">{{ proyecto.nombre }}</h3>
          </template>
          <template #content>
            <p class="mt-2 text-sm wrap-break-word text-muted-foreground">
              {{ proyecto.descripcion }}
            </p>
          </template>
          <template #footer>
            <ul class="mt-3 flex flex-wrap gap-2">
              <li v-for="tecnologia in proyecto.tecnologias" :key="tecnologia">
                <Chip class="px-2.5 py-0.5 text-[11px] font-normal" :label="tecnologia" />
              </li>
            </ul>
            <div
              class="mt-4 inline-flex items-center gap-1.5 font-mono text-sm text-primary group-hover:underline"
            >
              {{ $t('proyectos.verRepositorio') }}
              <span class="pi pi-arrow-right text-xs" aria-hidden="true"></span>
              <span :id="`proyecto-${i}-pestana`" class="sr-only">
                {{ $t('proyectos.nuevaPestana') }}
              </span>
            </div>
          </template>
        </Card>
      </a>
    </div>
  </section>
</template>
