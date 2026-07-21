import { SITE_URL } from "~/utils/seo";

// Person Schema - for homepage and about page
export const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Fawwaz Fahmi",
    jobTitle: "Web & Mobile Developer",
    url: SITE_URL,
    sameAs: [
        "https://linkedin.com/in/fwzfhmy",
        "https://github.com/fawwazfahmi",
        "https://instagram.com/wxziee",
    ],
    knowsAbout: [
        "Web Development",
        "Mobile Development",
        "React",
        "Flutter",
        "TypeScript",
        "Full-Stack Development",
    ],
    address: {
        "@type": "PostalAddress",
        addressLocality: "Shah Alam",
        addressRegion: "Selangor",
        addressCountry: "MY",
    },
};

// WebSite Schema - for the root/homepage
export const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Fawwaz Fahmi - Portfolio",
    url: SITE_URL,
    description: "Web & mobile developer helping businesses and individuals go from idea to launch with modern, result-driven solutions.",
    author: {
        "@type": "Person",
        name: "Fawwaz Fahmi",
    },
};

// Generate BreadcrumbList schema
export const breadcrumbSchema = (items: { name: string; url: string }[]) => ({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: `${SITE_URL}${item.url}`,
    })),
});

// Component to render structured data as script tag
/**
 * FAQPage, generated from the same data the FAQ section renders so the two can
 * never drift — Google requires the markup to match visible page content.
 *
 * Note: since Aug 2023 Google only *displays* FAQ rich results for authoritative
 * government and health sites. This still validates and helps Google understand
 * the page, but do not expect FAQ snippets in the SERP for a portfolio.
 */
export const faqSchema = (items: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((i) => ({
    "@type": "Question",
    name: i.question,
    acceptedAnswer: { "@type": "Answer", text: i.answer },
  })),
});

export function StructuredData({ data }: { data: object | object[] }) {
    const schemas = Array.isArray(data) ? data : [data];

    return (
        <>
            {schemas.map((schema, index) => (
                <script
                    key={index}
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
                />
            ))}
        </>
    );
}
