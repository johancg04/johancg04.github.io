// Plugin de Vite para el SEO que depende del dominio (VITE_SITE_URL).
// - Sin dominio: index.html queda igual, robots.txt sin Sitemap y sin sitemap.xml.
// - Con dominio: canonical, og:url, og:image/twitter:image absolutas, sitemap.xml y
//   la linea Sitemap en robots.txt.

const OG_IMAGE = '/johan-dev-logo.png'

// Valida y normaliza la URL del sitio (sin barra final). Devuelve '' si no hay dominio.
export function normalizarSiteUrl(valor) {
  const crudo = (valor ?? '').trim()
  if (!crudo) return ''

  let url
  try {
    url = new URL(crudo)
  } catch {
    url = null
  }
  if (!url || !['http:', 'https:'].includes(url.protocol) || !url.hostname) {
    throw new Error(
      `VITE_SITE_URL no es una URL http(s) valida: "${crudo}". ` +
        'Usa algo como https://example.com o deja la variable vacia.',
    )
  }
  if (url.search || url.hash || url.username || url.password) {
    throw new Error(
      `VITE_SITE_URL no debe llevar query, hash ni credenciales: "${crudo}". ` +
        'Usa solo el origen, por ejemplo https://example.com',
    )
  }
  return url.href.replace(/\/+$/, '')
}

function escaparXml(texto) {
  return texto
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function robotsTxt(siteUrl) {
  const lineas = ['User-agent: *', 'Allow: /']
  if (siteUrl) lineas.push('', `Sitemap: ${siteUrl}/sitemap.xml`)
  return lineas.join('\n') + '\n'
}

function sitemapXml(siteUrl) {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '  <url>',
    `    <loc>${escaparXml(`${siteUrl}/`)}</loc>`,
    '  </url>',
    '</urlset>',
    '',
  ].join('\n')
}

export default function seoPlugin(valorSiteUrl) {
  const siteUrl = normalizarSiteUrl(valorSiteUrl)

  return {
    name: 'mi-web:seo',

    // Sirve robots.txt en desarrollo (en build se emite como asset).
    configureServer(server) {
      server.middlewares.use('/robots.txt', (_req, res) => {
        res.setHeader('Content-Type', 'text/plain; charset=utf-8')
        res.end(robotsTxt(siteUrl))
      })
    },

    transformIndexHtml(html) {
      if (!siteUrl) return html

      const raiz = `${siteUrl}/`
      const imagen = `${siteUrl}${OG_IMAGE}`
      const ogImage = /(<meta\s+property="og:image"\s+content=")[^"]*(")/
      if (!ogImage.test(html)) {
        throw new Error('seoPlugin: no se encontro <meta property="og:image"> en index.html')
      }

      return {
        html: html.replace(ogImage, `$1${escaparXml(imagen)}$2`),
        tags: [
          { tag: 'link', attrs: { rel: 'canonical', href: raiz }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:url', content: raiz }, injectTo: 'head' },
          { tag: 'meta', attrs: { name: 'twitter:image', content: imagen }, injectTo: 'head' },
        ],
      }
    },

    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robotsTxt(siteUrl) })
      if (siteUrl) {
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemapXml(siteUrl) })
      }
    },
  }
}
