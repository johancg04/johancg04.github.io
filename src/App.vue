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
  <header class="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
    <MyToolbar />
  </header>

  <main>
    <MyPresentation />
    <MyProjects />
    <MyJourney />
    <MyCoursesCertifications />
    <MyContactForm />
  </main>

  <MyFooter />
</template>

<style scoped></style>
