<script setup>
import { useI18n } from 'vue-i18n'
import { usePortfolio } from '@/composables/usePortfolio'

const { t } = useI18n()
const { perfil, redes } = usePortfolio()

const anio = new Date().getFullYear()

// Los enlaces web se abren en una pestaña nueva; mailto: no (abriría una pestaña vacía).
const esExterno = (link) => /^https?:/.test(link)
const etiqueta = (red) =>
  esExterno(red.link) ? `${red.name} ${t('footer.nuevaPestana')}` : red.name
</script>

<template>
  <footer class="border-t border-border py-6">
    <div
      class="section-container flex flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left"
    >
      <p class="font-mono text-xs text-muted-foreground">
        &copy; {{ anio }} {{ perfil.nombre }}. {{ $t('footer.derechos') }}
      </p>
      <nav :aria-label="$t('footer.redes')">
        <ul class="flex flex-wrap items-center justify-center gap-1">
          <li v-for="red in redes" :key="red.link">
            <a
              :href="red.link"
              :target="esExterno(red.link) ? '_blank' : undefined"
              :rel="esExterno(red.link) ? 'noopener noreferrer' : undefined"
              :aria-label="etiqueta(red)"
              :title="red.name"
              class="flex size-11 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span :class="red.icon" class="text-lg" aria-hidden="true"></span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </footer>
</template>
