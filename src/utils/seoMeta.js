import { useEffect } from 'react'
import { trackPageView } from './analytics'

const BASE_URL = 'https://trevotek.com'

export function useDocumentMeta({ title, description, keywords = '', path = '/', service = null }) {
  useEffect(() => {
    document.title = title

    let metaDesc = document.querySelector('meta[name="description"]')
    if (!metaDesc) {
      metaDesc = document.createElement('meta')
      metaDesc.name = 'description'
      document.head.appendChild(metaDesc)
    }
    metaDesc.content = description

    if (keywords) {
      let metaKeywords = document.querySelector('meta[name="keywords"]')
      if (!metaKeywords) {
        metaKeywords = document.createElement('meta')
        metaKeywords.name = 'keywords'
        document.head.appendChild(metaKeywords)
      }
      metaKeywords.content = keywords
    }

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = `${BASE_URL}${path}`

    const existingSchema = document.getElementById('trevotek-jsonld')
    if (existingSchema) {
      existingSchema.remove()
    }

    const graph = [
      {
        '@type': 'Organization',
        name: 'TREVOTEK',
        url: BASE_URL,
        email: 'info@trevotek.com',
        telephone: '+923472373293',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Business Bay',
          addressLocality: 'Dubai',
          addressCountry: 'AE',
        },
      },
    ]

    if (service) {
      graph.push({
        '@type': 'Service',
        name: service.name,
        description: service.metaDescription,
        provider: {
          '@type': 'Organization',
          name: 'TREVOTEK',
        },
        areaServed: ['Worldwide'],
      })

      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE_URL}/#services` },
          { '@type': 'ListItem', position: 3, name: service.name, item: `${BASE_URL}${path}` },
        ],
      })

      if (service.faqs?.length) {
        graph.push({
          '@type': 'FAQPage',
          mainEntity: service.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        })
      }
    }

    const script = document.createElement('script')
    script.id = 'trevotek-jsonld'
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    })
    document.head.appendChild(script)
    trackPageView(path, title)
  }, [title, description, keywords, path, service])
}
