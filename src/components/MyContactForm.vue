<script setup>
import { reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePortfolio } from '@/composables/usePortfolio'

const { t } = useI18n()
const { redes: profiles, perfil } = usePortfolio()

// Endpoint de Formspree (ver .env.example). Si no está definido se usa mailto.
const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT

const form = reactive({ nombre: '', correo: '', mensaje: '', empresa: '' }) // "empresa" = honeypot anti-spam
const estado = ref('idle') // idle | sending | success | error

async function enviar() {
  if (form.empresa) return // un bot llenó el campo oculto

  if (!endpoint) {
    const cuerpo = `${form.mensaje}\n\n${form.nombre} <${form.correo}>`
    window.location.href = `mailto:${perfil.value.correo}?subject=${encodeURIComponent(t('contacto.formulario.asunto'))}&body=${encodeURIComponent(cuerpo)}`
    return
  }

  estado.value = 'sending'
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name: form.nombre, email: form.correo, message: form.mensaje }),
    })
    if (!res.ok) throw new Error(res.statusText)
    estado.value = 'success'
    Object.assign(form, { nombre: '', correo: '', mensaje: '' })
  } catch {
    estado.value = 'error'
  }
}

// Los enlaces web se abren en una pestaña nueva; mailto: no (abriría una pestaña vacía).
const esExterno = (link) => /^https?:/.test(link)

// Clases comunes de los campos: mismo fondo y borde en input y textarea, alto mínimo de 44 px.
const claseCampo =
  'block min-h-11 w-full rounded-md border border-input bg-background px-3 py-2.5 text-base text-foreground shadow-xs transition-colors placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring sm:text-sm'
const claseLabel = 'mb-2 block text-sm font-medium text-foreground'
</script>

<template>
  <section id="contacto" aria-labelledby="contacto-titulo" class="section-container pb-16">
    <h2 id="contacto-titulo" tabindex="-1" class="section-title focus:outline-none">
      {{ $t('contacto.titulo') }}
    </h2>
    <p class="text-sm text-muted-foreground">
      {{ $t('contacto.enunciado') }}
    </p>

    <ul :aria-label="$t('contacto.redes')" class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
      <li v-for="profile in profiles" :key="profile.link" class="min-w-0">
        <a
          :href="profile.link"
          :target="esExterno(profile.link) ? '_blank' : undefined"
          :rel="esExterno(profile.link) ? 'noopener noreferrer' : undefined"
          class="group flex h-full min-h-11 items-center gap-3 rounded-xl border border-border bg-card p-4 text-card-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:card-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0"
        >
          <span
            class="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-primary"
            aria-hidden="true"
          >
            <span :class="profile.icon" class="text-lg"></span>
          </span>
          <span class="min-w-0 flex-1">
            <span class="block text-sm font-semibold tracking-wide uppercase">{{
              profile.name
            }}</span>
            <span class="mt-0.5 block text-xs break-all text-muted-foreground">
              {{ profile.description }}
            </span>
            <span v-if="esExterno(profile.link)" class="sr-only">
              {{ $t('contacto.nuevaPestana') }}
            </span>
          </span>
          <span
            v-if="esExterno(profile.link)"
            class="pi pi-arrow-up-right shrink-0 text-xs text-muted-foreground transition-colors group-hover:text-primary"
            aria-hidden="true"
          ></span>
        </a>
      </li>
    </ul>

    <form
      class="mt-12 rounded-xl border border-border bg-card p-5 text-card-foreground sm:p-8 md:p-10"
      :aria-busy="estado === 'sending'"
      aria-labelledby="contacto-form-titulo"
      @submit.prevent="enviar"
    >
      <h3
        id="contacto-form-titulo"
        class="mb-6 font-mono text-sm font-semibold tracking-wider uppercase"
      >
        {{ $t('contacto.formulario.titulo') }}
      </h3>
      <div class="mb-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div class="min-w-0">
          <label for="first_name" :class="claseLabel">{{ $t('contacto.formulario.nombre') }}</label>
          <input
            id="first_name"
            v-model.trim="form.nombre"
            type="text"
            name="name"
            autocomplete="name"
            maxlength="100"
            :class="claseCampo"
            :placeholder="$t('contacto.formulario.placeholderNombre')"
            required
          />
        </div>
        <div class="min-w-0">
          <label for="email" :class="claseLabel">{{ $t('contacto.formulario.correo') }}</label>
          <input
            id="email"
            v-model.trim="form.correo"
            type="email"
            name="email"
            autocomplete="email"
            maxlength="150"
            :class="claseCampo"
            :placeholder="$t('contacto.formulario.placeholderCorreo')"
            required
          />
        </div>
      </div>
      <div class="mb-6">
        <label for="message" :class="claseLabel">{{ $t('contacto.formulario.mensaje') }}</label>
        <!-- unstyled: sin los estilos de PrimeVue, el textarea usa las mismas clases que los inputs -->
        <Textarea
          id="message"
          v-model.trim="form.mensaje"
          unstyled
          name="message"
          rows="5"
          maxlength="2000"
          required
          :class="[claseCampo, 'resize-y']"
        />
      </div>
      <!-- honeypot: oculto para personas -->
      <input
        v-model="form.empresa"
        type="text"
        name="empresa"
        tabindex="-1"
        autocomplete="off"
        aria-hidden="true"
        class="hidden"
      />
      <button
        type="submit"
        :disabled="estado === 'sending'"
        class="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-primary bg-primary px-6 py-2.5 font-mono text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        <span
          class="pi"
          :class="estado === 'sending' ? 'pi-spin pi-spinner' : 'pi-send'"
          aria-hidden="true"
        ></span>
        {{
          estado === 'sending'
            ? $t('contacto.formulario.enviando')
            : $t('contacto.formulario.enviar')
        }}
      </button>
      <!-- Regiones vivas siempre montadas: solo cambia su contenido. Si la región naciera ya con
           el texto (v-if en el contenedor), los lectores de pantalla no siempre lo anuncian. -->
      <div role="status">
        <p
          v-if="estado === 'success'"
          class="mt-5 flex items-start gap-3 rounded-md border border-success/40 bg-success/10 p-3 text-sm text-foreground"
        >
          <span class="pi pi-check-circle mt-0.5 shrink-0 text-success" aria-hidden="true"></span>
          <span>{{ $t('contacto.formulario.exito') }}</span>
        </p>
      </div>
      <div role="alert">
        <p
          v-if="estado === 'error'"
          class="mt-5 flex items-start gap-3 rounded-md border border-danger/40 bg-danger/10 p-3 text-sm text-foreground"
        >
          <span
            class="pi pi-exclamation-circle mt-0.5 shrink-0 text-danger"
            aria-hidden="true"
          ></span>
          <span>{{ $t('contacto.formulario.error') }}</span>
        </p>
      </div>
    </form>
  </section>
</template>
