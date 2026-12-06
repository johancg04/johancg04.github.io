<script setup>
import { usePortfolio } from '@/composables/usePortfolio'

const { trayectoria } = usePortfolio()
</script>

<template>
    <div id="trayectoria"
        class="mx-auto max-w-5xl scroll-mt-16 px-6 pt-5 pb-5">
        <div class="text-2xl font-semibold tracking-tight sm:text-3xl pb-7 border-t border-border pt-12">
            <h2>{{ $t('trayectoria.titulo') }}</h2>
        </div>
        <div class="flex justify-center grid grid-flow auto-rows-auto mx-auto gap-4 max-w-5xl pb-2">
            <ol class="relative border-s border-green-500">                  
                <li class="mb-10 ms-4" v-for="journey in trayectoria" :key="journey.year">
                    <div class="absolute w-3 h-3 bg-green-500 rounded-full mt-1.5 -start-1.5 border border-green-500"></div>
                    <time class="text-sm font-mono leading-none text-body text-green-500">{{ journey.year }}</time>
                    <h3 class="text-lg font-semibold text-heading my-2">{{ journey.title }}</h3>
                    <p class="mb-4 text-base font-normal text-body">{{ journey.description }}</p>
                </li>
            </ol>
        </div>
    </div>
</template>

<style scoped>
</style>