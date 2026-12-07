<script setup>
import MyContactForm from './components/MyContactForm.vue'
import MyCoursesCertifications from './components/MyCoursesCertifications.vue'
import MyFooter from './components/MyFooter.vue'
import MyJourney from './components/MyJourney.vue'
import MyPresentation from './components/MyPresentation.vue'
import MyProjects from './components/MyProjects.vue'
import MyToolbar from './components/MyToolbar.vue'
import { useSeo } from './composables/useSeo'

useSeo()
</script>

<template>
  <!-- Enlace para saltar la cabecera: solo se ve al recibir el foco con el teclado -->
  <a
    href="#contenido"
    class="sr-only rounded-md bg-primary font-mono text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:px-4 focus:py-2.5 focus:top-2 focus:left-2 focus:z-60 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
  >
    {{ $t('nav.saltar') }}
  </a>

  <header class="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
    <MyToolbar />
  </header>

  <main id="contenido" tabindex="-1" class="focus:outline-none">
    <MyPresentation />
    <MyProjects />
    <MyJourney />
    <MyCoursesCertifications />
    <MyContactForm />
  </main>

  <MyFooter />
</template>

<style scoped></style>
