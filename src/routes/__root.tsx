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
import { Toaster } from 'sonner'
import appCss from '~/styles/app.css?url'
import { seo, SITE_URL } from '~/utils/seo'
import { StructuredData, personSchema, websiteSchema } from '~/components/StructuredData'

export const Route = createRootRoute({
  head: () => {
    const { meta } = seo({
      title: 'Fawwaz Fahmi | Freelance Developer in Malaysia',
      description: 'Freelance developer building mobile apps and websites for startups and small businesses. Based in Kuala Lumpur.',
    });
    return {
      meta: [
        { charSet: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        ...meta,
      ],
      links: [
        { rel: 'stylesheet', href: appCss },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Quicksand:wght@300;400;600;700&family=Noto+Sans:wght@300;400;500;600;700&display=swap' },
        // hreflang for bilingual support
        { rel: 'alternate', hrefLang: 'en', href: SITE_URL },
        { rel: 'alternate', hrefLang: 'ms', href: SITE_URL },
        { rel: 'alternate', hrefLang: 'x-default', href: SITE_URL },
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
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            {/* Skip Link for Accessibility */}
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-pink-500 focus:text-white focus:font-press-start focus:text-xs"
            >
              Skip to main content
            </a>
            <div className="relative min-h-screen flex flex-col font-noto-sans scanlines">
              <Navbar />
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
            <Toaster position="top-center" richColors />
            {import.meta.env.DEV && <TanStackRouterDevtools position="bottom-right" />}
          </LanguageProvider>
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}
