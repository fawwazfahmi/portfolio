import React, { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import FadeIn from "~/components/FadeIn";
import SectionHeader from "~/components/SectionHeader";
import AsciiFrame from "~/components/AsciiFrame";
import { projects, getLocalizedProject } from "~/lib/projects";
import { ExternalLink, Github, Play, X } from "lucide-react";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";
import { seo, canonicalLink } from "~/utils/seo";

export const Route = createFileRoute("/projects")({
    head: () => {
        const { meta } = seo({
            title: "Projects | Fawwaz Fahmi",
            description: "Scheduling apps, booking systems, inventory tools, learning platforms. Real client projects with Figma designs and live demos. Built with Flutter, React, and Firebase.",
            keywords: "flutter apps, react projects, mobile app portfolio, software projects malaysia, firebase apps",
            url: "/projects",
        });
        return {
            meta,
            links: [canonicalLink("/projects")],
        };
    },
    component: Projects,
});

function Projects() {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);
    const [figmaModal, setFigmaModal] = useState<{ url: string; title: string } | null>(null);

    return (
        <div className="min-h-screen bg-background">
            {/* Figma Modal */}
            {figmaModal && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
                    onClick={() => setFigmaModal(null)}
                >
                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

                    {/* Modal Content */}
                    <div
                        className="relative flex flex-col w-full max-w-[95vw] h-[90vh] bg-background border border-foreground/20 overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Modal Header */}
                        <div className="flex-shrink-0 flex items-center justify-between p-4 border-b border-foreground/10 bg-zinc-900">
                            <div className="flex items-center gap-3">
                                <span className="font-mono text-xs text-pink-500">{">"}</span>
                                <span className="font-press-start text-[10px] text-foreground uppercase">
                                    {figmaModal.title}
                                </span>
                            </div>
                            <button
                                onClick={() => setFigmaModal(null)}
                                className="p-2 text-muted-foreground hover:text-pink-500 hover:bg-foreground/5 active:text-pink-500 active:bg-foreground/5 transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Figma Embed */}
                        <div className="flex-1 min-h-0">
                            <iframe
                                src={figmaModal.url}
                                className="w-full h-full border-0"
                                allowFullScreen
                            />
                        </div>
                    </div>
                </div>
            )}
            <main className="px-6 lg:px-[20vw] py-16">
                <SectionHeader
                    title={t("section.projects")}
                    subtitle={t("section.projects.subtitle")}
                    ascii={`╔════════════╗\n║ PROJECTS   ║\n╚════════════╝`}
                />

                <div className="mt-16 space-y-8">
                    {projects.map((project, idx) => {
                        const localized = getLocalizedProject(project, language);

                        return (
                            <FadeIn key={project.title} delay={idx * 100}>
                                <AsciiFrame
                                    tint={idx}
                                    title={`PRJ.${String(idx + 1).padStart(2, "0")}`}
                                    className="bg-background group/project hover:border-pink-500/30 active:border-pink-500/30 transition-colors"
                                >
                                    {/* Cover Image - Full Width with padding */}
                                    {project.coverImage && (
                                        <div className="p-2 pb-0">
                                            <div className="aspect-[2800/1080] overflow-hidden border border-foreground/10 bg-zinc-800 flex items-center justify-center">
                                                <img
                                                    src={project.coverImage}
                                                    alt={project.title}
                                                    loading="lazy"
                                                    className="w-full h-full object-contain grayscale group-hover/project:grayscale-0 group-active/project:grayscale-0 transition-all duration-500"
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {/* Content */}
                                    <div className="p-6 md:p-8 space-y-4">
                                        {/* Title */}
                                        <div className="flex items-center justify-between gap-4">
                                            <h3 className="font-press-start text-lg uppercase group-hover/project:text-pink-500 group-active/project:text-pink-500 transition-colors">
                                                {project.title}
                                            </h3>
                                            {project.featured && (
                                                <span className="font-mono text-[10px] text-pink-500 border border-pink-500/30 px-2 py-0.5 shrink-0">
                                                    FEATURED
                                                </span>
                                            )}
                                        </div>

                                        {/* Description */}
                                        <p className="font-mono text-sm text-muted-foreground leading-relaxed">
                                            {localized.description}
                                        </p>

                                        {/* Key Features */}
                                        {localized.points && localized.points.length > 0 && (
                                            <div className="space-y-2 pt-2">
                                                <span className="font-mono text-xs text-muted-foreground/50">
                                                    {t("projects.keyFeatures")}
                                                </span>
                                                {localized.points.map((point, i) => (
                                                    <div key={i} className="flex gap-3 text-sm text-muted-foreground/80">
                                                        <span className="text-pink-500/50 shrink-0">{">>"}</span>
                                                        <span>{point}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {/* Tech Stack */}
                                        <div className="flex flex-wrap gap-2 pt-4 border-t border-dashed border-foreground/10">
                                            {localized.stack.map((tech) => (
                                                <span
                                                    key={tech}
                                                    className="font-mono text-xs text-muted-foreground/60 hover:text-pink-500 active:text-pink-500 transition-colors px-2 py-1 border border-foreground/10"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>

                                        {/* Actions */}
                                        {(project.figmaUrl || project.githubUrl) && (
                                            <div className="flex flex-wrap gap-3 pt-4">
                                                {project.figmaUrl && (
                                                    <>
                                                        <button
                                                            onClick={() => setFigmaModal({ url: project.figmaUrl!, title: project.title })}
                                                            className="inline-flex items-center gap-2 font-press-start text-[10px] bg-foreground text-background hover:bg-pink-500 hover:text-white active:bg-pink-500 active:text-white px-4 py-2 transition-colors"
                                                        >
                                                            <Play size={12} />
                                                            {language === "en" ? "INTERACTIVE" : "INTERAKTIF"}
                                                        </button>
                                                        <a
                                                            href={project.figmaUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center gap-2 font-press-start text-[10px] border border-foreground/20 hover:border-pink-500 hover:text-pink-500 active:border-pink-500 active:text-pink-500 px-4 py-2 transition-colors"
                                                        >
                                                            {language === "en" ? "OPEN_FIGMA" : "BUKA_FIGMA"}
                                                            <ExternalLink size={12} />
                                                        </a>
                                                    </>
                                                )}
                                                {project.githubUrl && (
                                                    <a
                                                        href={project.githubUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-2 font-press-start text-[10px] border border-foreground/20 hover:border-pink-500 hover:text-pink-500 active:border-pink-500 active:text-pink-500 px-4 py-2 transition-colors"
                                                    >
                                                        {t("projects.sourceCode")}
                                                        <Github size={12} />
                                                    </a>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </AsciiFrame>
                            </FadeIn>
                        );
                    })}
                </div>
            </main>
        </div>
    );
}
