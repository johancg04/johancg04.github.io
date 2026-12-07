<script setup>
import { usePortfolio } from '@/composables/usePortfolio'

const { trayectoria } = usePortfolio()
</script>

<template>
  <section id="trayectoria" class="section-container section-anchor pt-5 pb-5">
    <h2 class="section-title pb-7">
      {{ $t('trayectoria.titulo') }}
    </h2>
    <div class="flex justify-center grid auto-rows-auto mx-auto gap-4 max-w-5xl pb-2">
      <ol class="relative border-s border-primary">
        <li v-for="journey in trayectoria" :key="journey.year" class="mb-10 ms-4">
          <div
            class="absolute w-3 h-3 bg-primary rounded-full mt-1.5 -start-1.5 border border-primary"
          ></div>
          <time class="text-sm font-mono leading-none text-primary">{{ journey.year }}</time>
          <h3 class="text-lg font-semibold text-foreground my-2">{{ journey.title }}</h3>
          <p class="mb-4 text-base font-normal text-muted-foreground">{{ journey.description }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped></style>
