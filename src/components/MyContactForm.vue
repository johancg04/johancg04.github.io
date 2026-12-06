<script setup>
 import { reactive, ref } from "vue";
 import { useI18n } from "vue-i18n";
 import { usePortfolio } from "@/composables/usePortfolio";

 const { t } = useI18n();
 const { redes: profiles, perfil } = usePortfolio();

 // Endpoint de Formspree (ver .env.example). Si no está definido se usa mailto.
 const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

 const form = reactive({ nombre: "", correo: "", mensaje: "", empresa: "" }); // "empresa" = honeypot anti-spam
 const estado = ref("idle"); // idle | sending | success | error

 async function enviar() {
    if (form.empresa) return; // un bot llenó el campo oculto

    if (!endpoint) {
        const cuerpo = `${form.mensaje}\n\n${form.nombre} <${form.correo}>`;
        window.location.href = `mailto:${perfil.value.correo}?subject=${encodeURIComponent(t("contacto.formulario.asunto"))}&body=${encodeURIComponent(cuerpo)}`;
        return;
    }

    estado.value = "sending";
    try {
        const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ name: form.nombre, email: form.correo, message: form.mensaje }),
        });
        if (!res.ok) throw new Error(res.statusText);
        estado.value = "success";
        Object.assign(form, { nombre: "", correo: "", mensaje: "" });
    } catch {
        estado.value = "error";
    }
 }
</script>

<template>
    <div id="contacto"
        class="mx-auto max-w-5xl scroll-mt-24 px-6 pb-4 mb-15">
        <div class="mb-5">
            <div class="text-2xl font-semibold tracking-tight sm:text-3xl pb-4 border-t border-border pt-12">
                {{ $t('contacto.titulo') }}
            </div>
            <p class="text-sm text-muted-foreground">
                {{ $t('contacto.enunciado') }}
            </p>
            <div class="flex flex-wrap justify-center gap-7 mt-5">
                <a v-for="profile in profiles" :key="profile.name" :href="profile.link" target="_blank">
                    <Card style="width: 25rem; overflow: hidden" class="group flex h-full flex-col rounded-xl border border-border bg-card p-3 transition-all hover:-translate-y-0.5 hover:border-green-500 hover:card-glow">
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
            <form class="border border-border px-15 py-10 rounded-md" @submit.prevent="enviar">
                <p class="font-mono mb-7">{{ $t('contacto.formulario.titulo') }}</p>
                <div class="grid gap-6 mb-6 sm:grid-cols-2">
                    <div>
                    <label for="first_name" class="block mb-2.5 text-sm font-medium text-heading">{{ $t('contacto.formulario.nombre') }}</label>
                    <input v-model.trim="form.nombre" type="text" id="first_name" name="name" autocomplete="name" maxlength="100"
                        class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                        :placeholder="$t('contacto.formulario.placeholderNombre')" required />
                    </div>
                    <div>
                    <label for="email" class="block mb-2.5 text-sm font-medium text-heading">{{ $t('contacto.formulario.correo') }}</label>
                    <input v-model.trim="form.correo" type="email" id="email" name="email" autocomplete="email" maxlength="150"
                        class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                        :placeholder="$t('contacto.formulario.placeholderCorreo')" required />
                    </div>
                </div>
                <div class="mb-6">
                    <label for="message" class="block mb-2.5 text-sm font-medium text-heading">{{ $t('contacto.formulario.mensaje') }}</label>
                    <Textarea
                        v-model.trim="form.mensaje"
                        id="message"
                        name="message"
                        rows="5"
                        maxlength="2000"
                        required
                        class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                    />
                </div>
                <!-- honeypot: oculto para personas -->
                <input v-model="form.empresa" type="text" name="empresa" tabindex="-1" autocomplete="off" aria-hidden="true" class="hidden" />
                <button type="submit" :disabled="estado === 'sending'"
                    class="border-1 border-green-500 text-white bg-green-500 inline-flex items-center justify-center gap-2 font-medium cursor-pointer font-mono rounded-md h-9 px-4 py-2 text-xs disabled:opacity-50 disabled:cursor-not-allowed">
                    <span class="pi" :class="estado === 'sending' ? 'pi-spin pi-spinner' : 'pi-send'"></span>
                    {{ estado === 'sending' ? $t('contacto.formulario.enviando') : $t('contacto.formulario.enviar') }}
                </button>
                <p v-if="estado === 'success'" role="status" class="mt-4 text-sm text-green-500">{{ $t('contacto.formulario.exito') }}</p>
                <p v-if="estado === 'error'" role="alert" class="mt-4 text-sm text-red-500">{{ $t('contacto.formulario.error') }}</p>
            </form>
        </div>
    </div>
</template>

<style scoped>

</style>