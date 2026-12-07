<script setup>
import { usePortfolio } from '@/composables/usePortfolio'

const { trayectoria } = usePortfolio()
</script>

<template>
  <section
    id="trayectoria"
    aria-labelledby="trayectoria-titulo"
    class="section-container section-anchor pb-12"
  >
    <h2 id="trayectoria-titulo" tabindex="-1" class="section-title focus:outline-none">
      {{ $t('trayectoria.titulo') }}
    </h2>
    <!-- Línea de tiempo: el borde izquierdo es la línea y cada punto se alinea con el año -->
    <div class="mt-4 max-w-3xl ps-1.5">
      <ol class="space-y-8 border-s-2 border-primary/40 pb-2">
        <li v-for="journey in trayectoria" :key="journey.year" class="relative ps-6 sm:ps-8">
          <span
            class="absolute top-1 -start-[7px] size-3 rounded-full bg-primary ring-4 ring-background"
            aria-hidden="true"
          ></span>
          <time
            :datetime="String(journey.year)"
            class="block font-mono text-sm leading-5 text-primary"
          >
            {{ journey.year }}
          </time>
          <h3 class="mt-1 text-lg leading-snug font-semibold text-foreground">
            {{ journey.title }}
          </h3>
          <p class="mt-2 text-base leading-relaxed text-muted-foreground">
            {{ journey.description }}
          </p>
        </li>
      </ol>
    </div>
  </section>
</template>
