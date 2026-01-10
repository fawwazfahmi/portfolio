import React from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import FadeIn from "~/components/FadeIn";
import AsciiFrame from "~/components/AsciiFrame";
import { getPostBySlug, getLocalizedBlogPost } from "~/lib/blog";
import { Badge } from "~/components/ui/badge";
import { ArrowLeft, Clock } from "lucide-react";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";
import { seo, canonicalLink } from "~/utils/seo";

export const Route = createFileRoute("/blog/$slug")({
    loader: ({ params }) => {
        const post = getPostBySlug(params.slug);
        if (!post) {
            throw notFound();
        }
        return { post };
    },
    head: ({ loaderData }) => {
        const post = loaderData?.post;
        if (!post) {
            return { title: "Post Not Found | Fawwaz Fahmi" };
        }
        const { meta } = seo({
            title: `${post.title.en} | Blog`,
            description: post.excerpt.en,
            keywords: post.tags.en.join(", "),
            url: `/blog/${post.slug}`,
            image: post.image,
        });
        return {
            meta,
            links: [canonicalLink(`/blog/${post.slug}`)],
        };
    },
    component: BlogPost,
    notFoundComponent: () => {
        return (
            <div className="pt-24 min-h-screen bg-background flex items-center justify-center">
                <div className="text-center">
                    <h1 className="font-press-start text-2xl mb-4">POST_NOT_FOUND</h1>
                    <p className="text-muted-foreground mb-8">The blog post you're looking for doesn't exist.</p>
                    <Link
                        to="/blog"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-foreground text-background hover:bg-pink-500 hover:text-white active:bg-pink-500 active:text-white transition-all"
                    >
                        <ArrowLeft size={16} />
                        Back to Blog
                    </Link>
                </div>
            </div>
        );
    },
});

function BlogPost() {
    const { post } = Route.useLoaderData();
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);
    const localized = getLocalizedBlogPost(post, language);

    // Simple markdown-like rendering
    const renderContent = (content: string) => {
        return content.split("\n\n").map((paragraph, idx) => {
            // Headers
            if (paragraph.startsWith("### ")) {
                return (
                    <h3 key={idx} className="text-lg font-press-start text-foreground mt-8 mb-4">
                        {paragraph.replace("### ", "")}
                    </h3>
                );
            }
            if (paragraph.startsWith("## ")) {
                return (
                    <h2 key={idx} className="text-xl font-press-start text-foreground mt-10 mb-6">
                        {paragraph.replace("## ", "")}
                    </h2>
                );
            }

            // Horizontal rule
            if (paragraph.trim() === "---") {
                return <hr key={idx} className="my-8 border-foreground/10" />;
            }

            // Lists
            if (paragraph.includes("\n- ")) {
                const items = paragraph.split("\n- ").filter(Boolean);
                return (
                    <ul key={idx} className="my-4 space-y-2">
                        {items.map((item, i) => (
                            <li key={i} className="flex gap-3 text-muted-foreground">
                                <span className="text-pink-500 shrink-0">{">"}</span>
                                <span dangerouslySetInnerHTML={{
                                    __html: item.replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground">$1</strong>')
                                }} />
                            </li>
                        ))}
                    </ul>
                );
            }

            // Numbered lists
            if (/^\d+\.\s/.test(paragraph)) {
                const items = paragraph.split("\n").filter(Boolean);
                return (
                    <ol key={idx} className="my-4 space-y-2">
                        {items.map((item, i) => (
                            <li key={i} className="flex gap-3 text-muted-foreground">
                                <span className="text-pink-500 shrink-0 font-mono">{String(i + 1).padStart(2, "0")}.</span>
                                <span dangerouslySetInnerHTML={{
                                    __html: item.replace(/^\d+\.\s/, "").replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground">$1</strong>')
                                }} />
                            </li>
                        ))}
                    </ol>
                );
            }

            // Italic text (for placeholder notice)
            if (paragraph.startsWith("*") && paragraph.endsWith("*")) {
                return (
                    <p key={idx} className="my-4 text-sm text-muted-foreground/60 italic">
                        {paragraph.slice(1, -1).replace(/`([^`]+)`/g, '<code class="bg-foreground/10 px-1 rounded">$1</code>')}
                    </p>
                );
            }

            // Regular paragraphs with bold text support
            return (
                <p key={idx} className="my-4 text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{
                    __html: paragraph.replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground">$1</strong>')
                }} />
            );
        });
    };

    return (
        <div className="pt-24 min-h-screen bg-background">
            <main className="px-6 lg:px-[20vw] py-16">
                {/* Back Link */}
                <FadeIn>
                    <Link
                        to="/blog"
                        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-pink-500 active:text-pink-500 transition-colors mb-8 group"
                    >
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 group-active:-translate-x-1 transition-transform" />
                        {t("blog.backToBlog")}
                    </Link>
                </FadeIn>

                {/* Article */}
                <FadeIn delay={100}>
                    <article>
                        <AsciiFrame title={`POST.${post.id}`} className="bg-background">
                            {/* Hero Image */}
                            {localized.image && (
                                <div className="p-2 pb-0">
                                    <div className="aspect-video relative overflow-hidden bg-zinc-800 border border-foreground/10">
                                        <img
                                            src={localized.image}
                                            alt={localized.title}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                </div>
                            )}

                            <div className="p-8 lg:p-12">
                                {/* Meta */}
                                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
                                    <span className="font-mono">{">>"} {localized.date}</span>
                                    <span className="flex items-center gap-1">
                                        <Clock size={14} />
                                        {localized.readingTime} min read
                                    </span>
                                </div>

                                {/* Title */}
                                <h1 className="text-2xl lg:text-3xl font-press-start uppercase leading-tight mb-6">
                                    {localized.title}
                                </h1>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mb-8">
                                    {localized.tags.map(tag => (
                                        <Badge key={tag} variant="ascii">{tag}</Badge>
                                    ))}
                                </div>

                                {/* Content */}
                                <div className="font-mono text-base border-t border-foreground/10 pt-8">
                                    {renderContent(localized.content)}
                                </div>
                            </div>
                        </AsciiFrame>
                    </article>
                </FadeIn>

                {/* Back to Blog CTA */}
                <FadeIn delay={200}>
                    <div className="mt-12 text-center">
                        <Link
                            to="/blog"
                            className="group/btn inline-flex items-center gap-2 px-6 py-3 font-press-start text-[10px] bg-foreground text-background hover:bg-pink-500 hover:text-white active:bg-pink-500 active:text-white transition-all hover-glitch"
                        >
                            <span className="group-hover/btn:-translate-x-1 group-active/btn:-translate-x-1 transition-transform">{"<<"}</span>
                            {t("blog.viewAllPosts")}
                        </Link>
                    </div>
                </FadeIn>
            </main>
        </div>
    );
}
