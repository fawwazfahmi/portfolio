/// <reference types="vite/client" />
import {
  HeadContent,
  Scripts,
  createRootRoute,
  Outlet,
  useLocation,
} from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import * as React from 'react'
import { ThemeProvider } from '~/components/ThemeProvider'
import { LanguageProvider } from '~/context/LanguageContext'
import Navbar from '~/components/Navbar'
import Footer from '~/components/Footer'
import IntroOverlay from '~/components/IntroOverlay'
import { Toaster } from 'sonner'
import appCss from '~/styles/app.css?url'
import { seo, SITE_URL } from '~/utils/seo'
import { StructuredData, personSchema, websiteSchema } from '~/components/StructuredData'

export const Route = createRootRoute({
  head: () => {
    const { meta } = seo({
      title: 'Fawwaz Fahmi | Freelance Developer in Malaysia',
      description: 'Freelance developer building Flutter apps, websites, and custom systems businesses depend on. Based in Shah Alam.',
    });
    return {
      meta: [
        { charSet: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        ...meta,
      ],
      links: [
        { rel: 'stylesheet', href: appCss },
        // Light/dark pair: browsers pick by the viewer's theme. The dark variant
        // must come first — Chrome takes the last matching <link>, so the
        // unconditional light one has to be the fallback.
        {
          rel: 'icon', type: 'image/svg+xml', href: '/favicon-dark.svg?v=3',
          media: '(prefers-color-scheme: dark)',
        },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg?v=3' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png?v=3' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png?v=3' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png?v=3' },
        { rel: 'manifest', href: '/site.webmanifest' },
        // Fonts are self-hosted from /public/fonts (declared in app.css) — no
        // third-party font CDN. Preload the two faces used above the fold.
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/space-grotesk-var-latin.woff2', crossOrigin: 'anonymous' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/ibm-plex-mono-400-latin.woff2', crossOrigin: 'anonymous' },
        // No hreflang: it only means anything when each language has its own URL.
        // All three entries pointed at the same address, which Google treats as
        // invalid, and the language toggle has since been removed anyway. If a
        // Malay URL ever ships (e.g. /ms), reinstate these pointing at real paths.
      ],
    };
  },
  shellComponent: RootDocument,
})

// Google Analytics 4 - Replace with your actual GA4 Measurement ID
const GA4_ID = import.meta.env.VITE_GA4_ID || 'G-XXXXXXXXXX';

function RootDocument({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation()

  React.useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        <StructuredData data={[personSchema, websiteSchema]} />
        {/* Google Analytics 4 - Only in production */}
        {import.meta.env.PROD && GA4_ID !== 'G-XXXXXXXXXX' && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA4_ID}');
                `,
              }}
            />
          </>
        )}
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          forcedTheme="light"
          disableTransitionOnChange
        >
          <LanguageProvider>
            {/* Skip Link for Accessibility */}
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[200] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-paper"
            >
              Skip to main content
            </a>
            <div className="relative min-h-screen flex flex-col font-mono bg-paper text-ink">
              <Navbar />
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
            {/* Layered on top of the fully rendered page — never in place of
                it — so SSR/no-JS visitors still get real content. */}
            <IntroOverlay />
            <Toaster position="top-center" richColors />
            {import.meta.env.DEV && <TanStackRouterDevtools position="bottom-right" />}
          </LanguageProvider>
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}
