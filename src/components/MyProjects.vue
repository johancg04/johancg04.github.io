<script setup>
import { usePortfolio } from '@/composables/usePortfolio'

const { proyectos } = usePortfolio()
</script>

<template>
  <section id="proyectos" class="section-container section-anchor pb-4">
    <h2 class="section-title">
      {{ $t('proyectos.titulo') }}
    </h2>
    <p class="max-w-2xl text-sm text-muted-foreground">{{ $t('proyectos.enunciado') }}</p>
    <div class="flex flex-wrap justify-center gap-7 mt-5">
      <a
        v-for="proyecto in proyectos"
        :key="proyecto.enlace"
        :href="proyecto.enlace"
        target="_blank"
        rel="noopener noreferrer"
        class="w-full max-w-[25rem] rounded-xl focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Card
          class="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-border bg-card p-5 text-card-foreground transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:card-glow"
        >
          <template #title>{{ proyecto.nombre }}</template>
          <template #content>
            <p class="mt-2 text-sm text-muted-foreground">
              {{ proyecto.descripcion }}
            </p>
          </template>
          <template #footer>
            <div class="grid grid-cols-3 gap-2 mt-3">
              <Chip
                v-for="tecnologia in proyecto.tecnologias"
                :key="tecnologia"
                class="px-2.5 py-0.5 justify-center font-normal text-[11px]"
                :label="tecnologia"
              />
            </div>
            <div class="mt-4 text-xs text-primary">
              <span class="font-mono">{{ $t('proyectos.verRepositorio') }}</span>
              <span class="ml-1">-></span>
            </div>
          </template>
        </Card>
      </a>
    </div>
  </section>
</template>

<style scoped></style>
