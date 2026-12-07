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
</script>

<template>
  <section id="contacto" class="section-container section-anchor pb-4 mb-15">
    <div class="mb-5">
      <h2 class="section-title">
        {{ $t('contacto.titulo') }}
      </h2>
      <p class="text-sm text-muted-foreground">
        {{ $t('contacto.enunciado') }}
      </p>
      <div class="flex flex-wrap justify-center gap-7 mt-5">
        <a
          v-for="profile in profiles"
          :key="profile.link"
          :href="profile.link"
          target="_blank"
          rel="noopener noreferrer"
          class="w-full max-w-[25rem] rounded-xl focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Card
            class="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-border bg-card p-3 text-card-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:card-glow"
          >
            <template #title>
              <span class="text-lg">{{ profile.name }}</span>
            </template>
            <template #header>
              <span :class="profile.icon" class="text-lg text-primary block text-center"></span>
            </template>
            <template #content>
              <p class="mt-2 text-xs text-muted-foreground">
                {{ profile.description }}
              </p>
            </template>
          </Card>
        </a>
      </div>
    </div>
    <div class="mt-15">
      <form class="border border-border bg-card px-15 py-10 rounded-md" @submit.prevent="enviar">
        <p class="font-mono mb-7">{{ $t('contacto.formulario.titulo') }}</p>
        <div class="grid gap-6 mb-6 sm:grid-cols-2">
          <div>
            <label for="first_name" class="block mb-2.5 text-sm font-medium text-foreground">{{
              $t('contacto.formulario.nombre')
            }}</label>
            <input
              id="first_name"
              v-model.trim="form.nombre"
              type="text"
              name="name"
              autocomplete="name"
              maxlength="100"
              class="bg-background border border-border text-foreground text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary block w-full px-3 py-2.5 shadow-xs placeholder:text-muted-foreground"
              :placeholder="$t('contacto.formulario.placeholderNombre')"
              required
            />
          </div>
          <div>
            <label for="email" class="block mb-2.5 text-sm font-medium text-foreground">{{
              $t('contacto.formulario.correo')
            }}</label>
            <input
              id="email"
              v-model.trim="form.correo"
              type="email"
              name="email"
              autocomplete="email"
              maxlength="150"
              class="bg-background border border-border text-foreground text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary block w-full px-3 py-2.5 shadow-xs placeholder:text-muted-foreground"
              :placeholder="$t('contacto.formulario.placeholderCorreo')"
              required
            />
          </div>
        </div>
        <div class="mb-6">
          <label for="message" class="block mb-2.5 text-sm font-medium text-foreground">{{
            $t('contacto.formulario.mensaje')
          }}</label>
          <Textarea
            id="message"
            v-model.trim="form.mensaje"
            name="message"
            rows="5"
            maxlength="2000"
            required
            class="bg-background border border-border text-foreground text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary block w-full px-3 py-2.5 shadow-xs placeholder:text-muted-foreground"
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
          class="border border-primary bg-primary text-primary-foreground inline-flex items-center justify-center gap-2 font-medium cursor-pointer font-mono rounded-md h-9 px-4 py-2 text-xs transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span class="pi" :class="estado === 'sending' ? 'pi-spin pi-spinner' : 'pi-send'"></span>
          {{
            estado === 'sending'
              ? $t('contacto.formulario.enviando')
              : $t('contacto.formulario.enviar')
          }}
        </button>
        <p v-if="estado === 'success'" role="status" class="mt-4 text-sm text-primary">
          {{ $t('contacto.formulario.exito') }}
        </p>
        <p v-if="estado === 'error'" role="alert" class="mt-4 text-sm text-danger">
          {{ $t('contacto.formulario.error') }}
        </p>
      </form>
    </div>
  </section>
</template>

<style scoped></style>
