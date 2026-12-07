import { useEffect } from 'react'
import { trackPageView } from './analytics'

const BASE_URL = 'https://trevotek.com'

function upsertMeta(attrName, attrValue, content) {
  let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attrName, attrValue)
    document.head.appendChild(tag)
  }
  tag.content = content
}

export function useDocumentMeta({
  title,
  description,
  keywords = '',
  path = '/',
  service = null,
  solution = null,
}) {
  useEffect(() => {
    document.title = title

    upsertMeta('name', 'description', description)
    if (keywords) {
      upsertMeta('name', 'keywords', keywords)
    }

    const canonicalUrl = `${BASE_URL}${path}`
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', canonicalUrl)

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = canonicalUrl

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
        areaServed: 'Worldwide',
      },
    ]

    if (solution) {
      graph.push({
        '@type': 'Service',
        name: solution.name,
        serviceType: solution.primaryKeyword,
        description: solution.metaDescription,
        provider: {
          '@type': 'Organization',
          name: 'TREVOTEK',
          url: BASE_URL,
        },
        areaServed: ['Worldwide'],
      })

      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Solutions', item: `${BASE_URL}/solutions/` },
          { '@type': 'ListItem', position: 3, name: solution.name, item: canonicalUrl },
        ],
      })

      if (solution.faqs?.length) {
        graph.push({
          '@type': 'FAQPage',
          mainEntity: solution.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        })
      }
    } else if (service) {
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
          { '@type': 'ListItem', position: 3, name: service.name, item: canonicalUrl },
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
  }, [title, description, keywords, path, service, solution])
}
