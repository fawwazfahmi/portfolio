import { createFileRoute } from '@tanstack/react-router'
import Hero from '~/components/Hero'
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
      description: 'Freelance developer building mobile apps and websites for startups and small businesses. 5+ years shipping real products. Based in Kuala Lumpur.',
      keywords: 'freelance developer malaysia, mobile app developer, website developer, flutter developer, react developer, kuala lumpur',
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
      <Services index="01" />
      <FeaturedProject index="02" />
      <Process index="03" />
      <Testimonials index="04" />
      <Skills index="05" />
      <Experience index="06" />
      <FAQ index="07" />
      <Contact index="08" />
    </div>
  )
}
