import React from "react";
import { projects, getLocalizedProject } from "~/lib/projects";
import { Link } from "@tanstack/react-router";
import SectionHeader from "./SectionHeader";
import FadeIn from "./FadeIn";
import AsciiFrame from "./AsciiFrame";
import { cn } from "~/lib/utils";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";

export default function FeaturedProject({ index }: { index?: string }) {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);
    const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

    return (
        <section className="py-32 px-6 lg:px-[20vw]">
            <SectionHeader
                title={t("section.projects")}
                ascii={`╔════════════════╗\n║ PROJECTS.EXE   ║\n╚════════════════╝`}
                index={index}
            />

            <div className={cn(
                "grid grid-cols-1 gap-8",
                featuredProjects.length === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"
            )}>
                {featuredProjects.map((project, idx) => {
                    const localized = getLocalizedProject(project, language);
                    return (
                        <FadeIn key={project.title} delay={idx * 150}>
                            <Link to="/projects" className="block h-full">
                                <AsciiFrame
                                    title={`PRJ.${String(idx + 1).padStart(2, "0")}`}
                                    className="h-full bg-background group/card hover:border-pink-500/30 active:border-pink-500/30 transition-colors"
                                >
                                    <div className="flex flex-col h-full">
                                        {/* Image */}
                                        {project.coverImage && (
                                            <div className="p-2 pb-0">
                                                <div className="aspect-[16/10] overflow-hidden border border-foreground/10 bg-zinc-800 flex items-center justify-center">
                                                    <img
                                                        src={project.coverImage}
                                                        alt={project.title}
                                                        loading="lazy"
                                                        className="max-w-full max-h-full object-contain grayscale group-hover/card:grayscale-0 group-active/card:grayscale-0 transition-all duration-300"
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        <div className="p-6 flex flex-col flex-grow gap-4">
                                            <h4 className="font-press-start text-sm uppercase leading-tight group-hover/card:text-pink-500 group-active/card:text-pink-500 transition-colors">
                                                {project.title}
                                            </h4>

                                            <p className="font-mono text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                                                {localized.description}
                                            </p>

                                            {/* Tech Stack */}
                                            <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-dashed border-foreground/10">
                                                {localized.stack.slice(0, 3).map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="font-mono text-[10px] text-muted-foreground/60 px-2 py-0.5 border border-foreground/10"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                                {localized.stack.length > 3 && (
                                                    <span className="font-mono text-[10px] text-muted-foreground/40">
                                                        +{localized.stack.length - 3}
                                                    </span>
                                                )}
                                            </div>

                                            {/* View link */}
                                            <div className="font-press-start text-[8px] text-muted-foreground group-hover/card:text-pink-500 group-active/card:text-pink-500 transition-colors">
                                                {">>"} {language === "en" ? "VIEW_DETAILS" : "LIHAT_BUTIRAN"}
                                            </div>
                                        </div>
                                    </div>
                                </AsciiFrame>
                            </Link>
                        </FadeIn>
                    );
                })}
            </div>

            <div className="mt-12 text-center">
                <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 font-press-start text-[10px] text-muted-foreground hover:text-pink-500 active:text-pink-500 transition-colors"
                >
                    <span className="opacity-30">────</span>
                    {language === "en" ? "[ VIEW_ALL_PROJECTS ]" : "[ LIHAT_SEMUA_PROJEK ]"}
                    <span className="opacity-30">────</span>
                </Link>
            </div>
        </section>
    );
}
