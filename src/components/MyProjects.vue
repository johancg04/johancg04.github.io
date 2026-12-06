<script setup>
import { usePortfolio } from '@/composables/usePortfolio'

const { proyectos } = usePortfolio()
</script>

<template>
    <div id="proyectos"
        class="mx-auto max-w-5xl scroll-mt-16 px-6 pb-4">
        <div class="border-t border-border pt-12">
            <h2 class="text-2xl font-semibold tracking-tight sm:text-3xl">{{ $t('proyectos.titulo') }}</h2>
            <p class="mt-3 max-w-2xl text-sm text-muted-foreground">{{ $t('proyectos.enunciado') }}</p>
        </div>
        <div class="flex flex-wrap justify-center gap-7 mt-5">
            <a v-for="proyecto in proyectos" :key="proyecto.nombre" :href="proyecto.enlace" target="_blank">
                <Card style="width: 25rem; overflow: hidden" class="group flex h-full flex-col rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:card-glow">
                    <template #title>{{ proyecto.nombre }}</template>
                    <template #content>
                        <p class="mt-2 text-sm text-muted-foreground">
                            {{ proyecto.descripcion }}
                        </p>
                    </template>
                    <template #footer>
                        <div class="grid grid-cols-3 gap-2 mt-3">
                            <Chip class="px-2.5 py-0.5 justify-center font-normal text-[11px]" :label="tecnologia" v-for="tecnologia in proyecto.tecnologias" :key="tecnologia"/>
                        </div>
                        <div class="mt-4 text-xs text-primary text-green-500">
                            <span class="font-mono">{{ $t('proyectos.verRepositorio') }}</span>
                            <span class="ml-1">-></span>
                        </div>
                    </template>
                </Card>
            </a>
        </div>
    </div>
</template>

<style scoped>

</style>