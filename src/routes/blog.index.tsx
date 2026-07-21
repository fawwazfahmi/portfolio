import React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { StructuredData, breadcrumbSchema } from '~/components/StructuredData'
import FadeIn from "~/components/FadeIn";
import SectionHeader from "~/components/SectionHeader";
import AsciiFrame from "~/components/AsciiFrame";
import { blogPosts, getLocalizedBlogPost } from "~/lib/blog";
import { Badge } from "~/components/ui/badge";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";
import { seo, canonicalLink } from "~/utils/seo";

export const Route = createFileRoute("/blog/")({
    head: () => {
        const { meta } = seo({
            title: "Blog | Fawwaz Fahmi",
            description: "Tech insights, development tutorials, and thoughts on web and mobile development from a Malaysian developer.",
            keywords: "tech blog, web development, mobile development, programming tutorials, developer blog",
            url: "/blog",
        });
        return {
            meta,
            links: [canonicalLink("/blog")],
        };
    },
    component: Blog,
});

function Blog() {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

    return (
        <div className="min-h-screen bg-background">

        <StructuredData

          data={breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blog' }])}

        />
            <div className="px-6 lg:px-[20vw] py-16">
                <SectionHeader
                    title={t("section.blog")}
                    subtitle={t("section.blog.subtitle")}
                    ascii={`╔══════════╗\n║ THE_BLOG ║\n╚══════════╝`}
                />

                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogPosts.map((post, idx) => {
                        const localized = getLocalizedBlogPost(post, language);
                        return (
                            <FadeIn key={post.id} index={idx}>
                                <Link to="/blog/$slug" params={{ slug: post.slug }} className="group block h-full">
                                    <AsciiFrame title={`POST.${post.id}`} tint={idx} className="h-full bg-background flex flex-col group-hover:border-pink-500/50 group-active:border-pink-500/50 transition-colors">
                                        {post.image && (
                                            <div className="p-2 pb-0">
                                                <div className="aspect-video relative overflow-hidden bg-zinc-800 border border-foreground/10">
                                                    <img src={post.image} alt={localized.title} loading="lazy" className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-active:grayscale-0 transition-all duration-[250ms]" />
                                                </div>
                                            </div>
                                        )}
                                        <div className="p-8 space-y-4 flex-grow flex flex-col">
                                            <div className="flex justify-between items-center text-[8px] font-press-start text-muted-foreground/50">
                                                <span>{">>"} {localized.date}</span>
                                                <div className="flex gap-2">
                                                    {localized.tags.map(tag => (
                                                        <span key={tag}>[{tag.toUpperCase()}]</span>
                                                    ))}
                                                </div>
                                            </div>
                                            <h3 className="text-lg font-press-start uppercase leading-tight group-hover:text-pink-500 group-active:text-pink-500 transition-colors">
                                                {localized.title}
                                            </h3>
                                            <p className="font-mono text-sm text-muted-foreground leading-relaxed line-clamp-3">
                                                {localized.excerpt}
                                            </p>
                                            <div className="pt-6 mt-auto border-t border-dashed border-foreground/10">
                                                <span className="inline-flex items-center text-[8px] font-press-start bg-foreground text-background group-hover:bg-pink-500 group-hover:text-white group-active:bg-pink-500 group-active:text-white py-2 px-3 transition-all hover-glitch">
                                                    <span className="mr-2 group-hover:translate-x-1 group-active:translate-x-1 transition-transform inline-block">{">>"}</span>
                                                    {t("blog.readMore")}
                                                </span>
                                            </div>
                                        </div>
                                    </AsciiFrame>
                                </Link>
                            </FadeIn>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
