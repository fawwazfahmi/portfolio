import { createFileRoute } from '@tanstack/react-router'
import { StructuredData, faqSchema } from '~/components/StructuredData'
import { faqData, getLocalizedFAQ } from '~/lib/faq'
import Hero from '~/components/Hero'
import About from '~/components/About'
import Services from '~/components/Services'
import Skills from '~/components/Skills'
import FeaturedProject from '~/components/FeaturedProject'
import Experience from '~/components/Experience'
import Testimonials from '~/components/Testimonials'
import Contact from '~/components/Contact'
import Process from '~/components/Process'
import FAQ from '~/components/FAQ'
import { seo, canonicalLink } from '~/utils/seo'

export const Route = createFileRoute('/')({
  head: () => {
    const { meta } = seo({
      title: 'Fawwaz Fahmi | Freelance Developer in Malaysia',
      description: 'Freelance developer building Flutter apps, websites, and custom systems businesses depend on. 5+ years shipping real products. Based in Shah Alam.',
      keywords: 'freelance developer malaysia, flutter developer, mobile app developer, web developer, custom systems, shah alam, selangor, klang valley',
      url: '/',
    });
    return {
      meta,
      links: [canonicalLink('/')],
    };
  },
  component: Home,
})

function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      {/* Mirrors the visible FAQ section; Google requires markup to match content. */}
      <StructuredData
        data={faqSchema(
          faqData.map((f) => {
            const l = getLocalizedFAQ(f, 'en')
            return { question: l.question, answer: l.answer }
          })
        )}
      />
      <About index="01" />
      <Services index="02" />
      <FeaturedProject index="03" />
      <Process index="04" />
      <Testimonials index="05" />
      <Skills index="06" />
      <Experience index="07" />
      <FAQ index="08" />
      <Contact />
    </div>
  )
}
