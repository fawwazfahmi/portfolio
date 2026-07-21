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
  // Every page gets a share image unless one is passed explicitly — without it,
  // links shared on WhatsApp or LinkedIn render as bare text.
  const shareImage = image ?? `${SITE_URL}/og.png?v=3`;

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
    { property: 'og:locale', content: 'en_MY' },
    // Twitter Card (basic, no creator/site)
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { property: 'og:image', content: shareImage },
    { property: 'og:image:width', content: '2400' },
    { property: 'og:image:height', content: '1260' },
    { property: 'og:image:alt', content: title },
    { name: 'twitter:image', content: shareImage },
  ].filter(tag => 'title' in tag || tag.content !== undefined)

  return { meta }
}

export const canonicalLink = (url: string) => ({
  rel: 'canonical',
  href: `${SITE_URL}${url}`,
})

export { SITE_URL }
