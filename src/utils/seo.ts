// The portfolio moved to its own subdomain on 21 Jul 2026 — the apex (wazfahmi.site)
// now serves the Tuju studio site. Pointing canonicals at the apex would tell Google
// this content belongs to a page with entirely different content.
const SITE_URL = 'https://portfolio.wazfahmi.site';

export const seo = ({
  title,
  description,
  keywords,
  image,
  url,
}: {
  title: string
  description?: string
  image?: string
  keywords?: string
  url?: string
}) => {
  const fullUrl = url ? `${SITE_URL}${url}` : SITE_URL;

  // TanStack Start expects title inside meta array as { title: '...' }
  const meta = [
    { title },
    { name: 'description', content: description },
    { name: 'keywords', content: keywords },
    // Open Graph
    { property: 'og:type', content: 'website' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: fullUrl },
    { property: 'og:site_name', content: 'Fawwaz Fahmi' },
    { property: 'og:locale', content: 'en_US' },
    // Twitter Card (basic, no creator/site)
    { name: 'twitter:card', content: image ? 'summary_large_image' : 'summary' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    ...(image
      ? [
          { property: 'og:image', content: image },
          { name: 'twitter:image', content: image },
        ]
      : []),
  ].filter(tag => 'title' in tag || tag.content !== undefined)

  return { meta }
}

export const canonicalLink = (url: string) => ({
  rel: 'canonical',
  href: `${SITE_URL}${url}`,
})

export { SITE_URL }
