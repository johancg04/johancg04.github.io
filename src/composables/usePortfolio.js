import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import portfolio from '@/data/portfolio.json'

// Devuelve el valor en el idioma activo; si el campo no es bilingüe lo deja igual.
const pick = (value, lang) =>
  value && typeof value === 'object' ? (value[lang] ?? value.es) : value

export function usePortfolio() {
  const { locale } = useI18n()
  const lang = () => locale.value

  const perfil = computed(() => ({
    nombre: portfolio.perfil.nombre,
    correo: portfolio.perfil.correo,
    cv: portfolio.perfil.cv ?? '',
    ubicacion: pick(portfolio.perfil.ubicacion, lang()),
    habilidades: (portfolio.perfil.habilidades ?? []).map((h) => pick(h, lang())),
  }))

  const proyectos = computed(() =>
    portfolio.proyectos.map((p) => ({
      ...p,
      nombre: pick(p.nombre, lang()),
      descripcion: pick(p.descripcion, lang()),
    })),
  )

  const trayectoria = computed(() =>
    portfolio.trayectoria.map((t) => ({
      year: t.year,
      title: pick(t.title, lang()),
      description: pick(t.description, lang()),
    })),
  )

  const certificaciones = computed(() =>
    portfolio.certificaciones.map((c) => ({ ...c, nombre: pick(c.nombre, lang()) })),
  )

  const redes = computed(() =>
    portfolio.redes.map((r) => ({
      ...r,
      name: pick(r.name, lang()),
      description: pick(r.description, lang()),
    })),
  )

  return { perfil, proyectos, trayectoria, certificaciones, redes }
}
