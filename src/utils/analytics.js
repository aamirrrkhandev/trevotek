const GTM_ID = import.meta.env.VITE_GTM_ID?.trim() || 'GTM-P2G6S2B5'
const GA4_ID = import.meta.env.VITE_GA4_MEASUREMENT_ID?.trim() || 'G-T4Z6PKLKWS'
const GSC_TOKEN = import.meta.env.VITE_GSC_VERIFICATION?.trim()

let initialized = false

export function initAnalytics() {
  if (initialized || typeof window === 'undefined') return
  initialized = true

  window.dataLayer = window.dataLayer || []

  if (GSC_TOKEN) {
    let gscMeta = document.querySelector('meta[name="google-site-verification"]')
    if (!gscMeta) {
      gscMeta = document.createElement('meta')
      gscMeta.name = 'google-site-verification'
      document.head.appendChild(gscMeta)
    }
    gscMeta.content = GSC_TOKEN
  }

  if (GTM_ID && !document.querySelector(`script[src*="gtm.js?id=${GTM_ID}"]`)) {
    window.dataLayer.push({
      'gtm.start': new Date().getTime(),
      event: 'gtm.js',
    })
    const gtmScript = document.createElement('script')
    gtmScript.async = true
    gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`
    document.head.appendChild(gtmScript)
  }

  if (GA4_ID && !document.querySelector(`script[src*="gtag/js?id=${GA4_ID}"]`)) {
    const gaScript = document.createElement('script')
    gaScript.async = true
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`
    document.head.appendChild(gaScript)

    window.gtag = function gtag() {
      window.dataLayer.push(arguments)
    }
    window.gtag('js', new Date())
    window.gtag('config', GA4_ID)
  }
}

export function trackPageView(path, title) {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({
    event: 'page_view',
    page_path: path,
    page_title: title,
  })
  if (typeof window.gtag === 'function' && GA4_ID) {
    window.gtag('config', GA4_ID, {
      page_path: path,
      page_title: title,
    })
  }
}
