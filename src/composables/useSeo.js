import { watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'

function setMeta(selector, value) {
  document.head.querySelector(selector)?.setAttribute('content', value)
}

// Mantiene <html lang>, <title> y las meta etiquetas sincronizadas con el idioma activo.
export function useSeo() {
  const { t, locale } = useI18n()

  watchEffect(() => {
    const titulo = t('meta.titulo')
    const descripcion = t('meta.descripcion')

    document.documentElement.lang = locale.value
    document.title = titulo
    setMeta('meta[name="description"]', descripcion)
    setMeta('meta[property="og:title"]', titulo)
    setMeta('meta[property="og:description"]', descripcion)
    setMeta('meta[property="og:locale"]', locale.value === 'es' ? 'es_PE' : 'en_US')
    setMeta('meta[name="twitter:title"]', titulo)
    setMeta('meta[name="twitter:description"]', descripcion)
  })
}
