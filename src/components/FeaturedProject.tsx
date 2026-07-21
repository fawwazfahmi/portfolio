import React from "react";
import { projects, getLocalizedProject, type Project } from "~/lib/projects";
import { Link } from "@tanstack/react-router";
import SectionHeader from "./SectionHeader";
import FadeIn from "./FadeIn";
import { techIcon } from "~/lib/constants";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation, type Language } from "~/lib/translations";

export function TechChip({ tech, compact = false }: { tech: string; compact?: boolean }) {
    const icon = techIcon(tech);
    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-[5px] border border-line-strong font-mono text-[11px] text-body-soft ${compact ? "px-2.5 py-[3px]" : "px-2.5 py-1"
                }`}
        >
            {icon && <img src={icon} alt="" aria-hidden="true" className="h-3.5 w-3.5" loading="lazy" />}
            {tech}
        </span>
    );
}

/** Striped placeholder shown when a project has no cover image yet. */
export function Placeholder({
    className,
    children,
}: {
    className?: string;
    /** Optional caption (e.g. "No cover image yet"). Purely decorative without it. */
    children?: React.ReactNode;
}) {
    return (
        <div
            aria-hidden={children ? undefined : "true"}
            className={`flex items-center justify-center bg-[repeating-linear-gradient(45deg,#e4e0d6,#e4e0d6_9px,#ded9cd_9px,#ded9cd_18px)] ${className ?? ""}`}
        >
            {children}
        </div>
    );
}

export function ProjectMeta({ project, idx, language }: { project: Project; idx: number; language: Language }) {
    const category = project.services[0]?.toUpperCase();
    return (
        <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[11px] tracking-[0.1em] text-accent">
                {`PRJ.${String(idx).padStart(2, "0")}`}
                {category ? ` · ${category}` : ""}
            </span>
            {project.tag && (
                <span className="rounded-[5px] border border-line-warm bg-[#e8e4da] px-[7px] py-0.5 font-mono text-[10px] tracking-[0.12em] text-muted-2">
                    {project.tag[language]}
                </span>
            )}
        </div>
    );
}

export default function FeaturedProject({ index }: { index?: string }) {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

    // The design's composition is one full-width feature plus a two-up row.
    // Featured projects come first; if there are fewer than three, the row is
    // topped up from the rest of the catalogue rather than left half-empty.
    const featuredFirst = [
        ...projects.filter((p) => p.featured),
        ...projects.filter((p) => !p.featured),
    ].slice(0, 3);
    const [lead, ...rest] = featuredFirst;
    const leadLocalized = lead ? getLocalizedProject(lead, language) : null;

    return (
        <section
            id="work"
            className="relative overflow-hidden border-y border-line-soft bg-band"
        >
            {/* Decorative dot grid, faded out away from the top-right corner. */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(rgba(60,58,51,0.07)_1px,transparent_1px)] bg-[size:26px_26px]"
                style={{
                    WebkitMaskImage: "radial-gradient(80% 80% at 100% 0%, #000, transparent 58%)",
                    maskImage: "radial-gradient(80% 80% at 100% 0%, #000, transparent 58%)",
                }}
            />

            <div className="relative z-10 mx-auto max-w-[1120px] px-[22px] py-12 nav:px-10 nav:py-[72px]">
                <SectionHeader
                    title={t("section.projects")}
                    subtitle={t("section.projects.subtitle")}
                    index={index}
                    action={
                        <Link
                            to="/projects"
                            className="font-mono text-xs tracking-[0.1em] text-accent no-underline hover:text-accent-dark"
                        >
                            {t("section.projects.viewAll")}
                        </Link>
                    }
                />

                <div className="mt-[38px] grid grid-cols-1 gap-[22px] nav:grid-cols-2">
                    {/* Featured card */}
                    {lead && leadLocalized && (
                        <FadeIn className="nav:col-span-2">
                            <Link
                                to="/projects"
                                className="group grid h-full grid-cols-1 overflow-hidden rounded-xl border border-line-warm bg-card no-underline transition-transform duration-[180ms] ease-out hover:-translate-y-[3px] nav:grid-cols-[1.05fr_1fr]"
                            >
                                {lead.coverImage ? (
                                    <div className="flex min-h-[260px] items-center justify-center bg-[repeating-linear-gradient(45deg,#e4e0d6,#e4e0d6_9px,#ded9cd_9px,#ded9cd_18px)] p-8">
                                        <img
                                            src={lead.coverImage}
                                            alt={lead.title}
                                            loading="lazy"
                                            className="max-h-[220px] w-full object-contain"
                                        />
                                    </div>
                                ) : (
                                    <Placeholder className="min-h-[260px]" />
                                )}

                                <div className="flex flex-col justify-center px-[34px] py-8">
                                    <ProjectMeta project={lead} idx={0} language={language} />
                                    <h3 className="mt-2.5 font-display text-[27px] font-semibold tracking-[-0.01em] text-ink">
                                        {lead.title}
                                    </h3>
                                    <p className="mt-3 font-mono text-[13.5px] leading-[1.65] text-body-soft">
                                        {leadLocalized.description}
                                    </p>
                                    <div className="mt-[18px] flex flex-wrap gap-2">
                                        {leadLocalized.stack.map((tech) => (
                                            <TechChip key={tech} tech={tech} />
                                        ))}
                                    </div>
                                </div>
                            </Link>
                        </FadeIn>
                    )}

                    {/* Two-up row */}
                    {rest.map((project, i) => {
                        const localized = getLocalizedProject(project, language);
                        return (
                            <FadeIn key={project.title} index={i + 1}>
                                <Link
                                    to="/projects"
                                    className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card no-underline transition-transform duration-[180ms] ease-out hover:-translate-y-[3px]"
                                >
                                    {project.coverImage ? (
                                        <div className="flex h-[200px] items-center justify-center bg-[repeating-linear-gradient(45deg,#e4e0d6,#e4e0d6_9px,#ded9cd_9px,#ded9cd_18px)] p-6">
                                            <img
                                                src={project.coverImage}
                                                alt={project.title}
                                                loading="lazy"
                                                className="max-h-full w-full object-contain"
                                            />
                                        </div>
                                    ) : (
                                        <Placeholder className="h-[200px]" />
                                    )}

                                    <div className="px-6 py-[22px]">
                                        <ProjectMeta project={project} idx={i + 1} language={language} />
                                        <h3 className="mt-2 font-display text-[22px] font-semibold text-ink">
                                            {project.title}
                                        </h3>
                                        <p className="mt-2.5 font-mono text-[13px] leading-relaxed text-muted">
                                            {localized.description}
                                        </p>
                                        <div className="mt-4 flex flex-wrap gap-2">
                                            {localized.stack.map((tech) => (
                                                <TechChip key={tech} tech={tech} />
                                            ))}
                                        </div>
                                    </div>
                                </Link>
                            </FadeIn>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
