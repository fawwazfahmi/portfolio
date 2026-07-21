import React, { useCallback, useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { StructuredData, breadcrumbSchema } from '~/components/StructuredData'
import FadeIn from "~/components/FadeIn";
import { TechChip, Placeholder, ProjectMeta } from "~/components/FeaturedProject";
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

type FigmaTarget = { url: string; title: string; marker: string };

/**
 * The Figma embed, lifted into a paper-theme dialog.
 *
 * Only mounted while a project is open, so nothing here runs during SSR.
 * Escape closes it, focus moves to the close button on open and returns to the
 * trigger on close, and background scrolling is locked while it is up.
 */
function FigmaDialog({ target, onClose }: { target: FigmaTarget; onClose: () => void }) {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);
    const closeRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };
        // StrictMode double-mounts in dev: add/remove pair is symmetric, and the
        // original overflow is captured per-mount so it always restores cleanly.
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", onKeyDown);
        closeRef.current?.focus();

        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [onClose]);

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 nav:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="figma-dialog-title"
            onClick={onClose}
        >
            <div aria-hidden="true" className="absolute inset-0 bg-ink/70 backdrop-blur-[2px]" />

            <div
                className="relative flex h-full max-h-[92vh] w-full max-w-[1120px] flex-col overflow-hidden rounded-xl border border-line-strong bg-card shadow-[0_40px_90px_-40px_rgba(28,27,23,0.65)]"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="flex shrink-0 items-center gap-4 border-b border-line bg-panel px-4 py-3 nav:px-6">
                    <div className="min-w-0">
                        <p className="font-mono text-[11px] tracking-[0.12em] text-accent">
                            {target.marker} · {t("projects.designPreview")}
                        </p>
                        <h2
                            id="figma-dialog-title"
                            className="mt-0.5 truncate font-display text-[17px] font-semibold text-ink"
                        >
                            {target.title}
                        </h2>
                    </div>

                    <div className="ml-auto flex shrink-0 items-center gap-2">
                        <a
                            href={target.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hidden items-center gap-2 rounded-[7px] border border-line-strong px-3.5 py-2 font-mono text-[11px] tracking-[0.08em] text-body no-underline transition-colors hover:bg-band nav:inline-flex"
                        >
                            {t("projects.openInFigma")}
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                        <button
                            ref={closeRef}
                            type="button"
                            onClick={onClose}
                            aria-label={t("projects.closePreview")}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-[7px] border border-line-strong text-body transition-colors hover:bg-band hover:text-ink"
                        >
                            <X className="h-4 w-4" aria-hidden="true" />
                        </button>
                    </div>
                </div>

                <div className="min-h-0 flex-1 bg-band">
                    <iframe
                        src={target.url}
                        title={`${target.title} — ${t("projects.designPreview")}`}
                        className="h-full w-full border-0"
                        allowFullScreen
                    />
                </div>
            </div>
        </div>
    );
}

function Projects() {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);
    const [figmaTarget, setFigmaTarget] = useState<FigmaTarget | null>(null);
    // Focus is handed back to whichever button opened the dialog.
    const triggerRef = useRef<HTMLButtonElement | null>(null);

    const closeFigma = useCallback(() => {
        setFigmaTarget(null);
        triggerRef.current?.focus();
        triggerRef.current = null;
    }, []);

    return (
        <div className="min-h-screen bg-paper">
            <StructuredData
                data={breadcrumbSchema([
                    { name: "Home", url: "/" },
                    { name: "Projects", url: "/projects" },
                ])}
            />
            {figmaTarget && <FigmaDialog target={figmaTarget} onClose={closeFigma} />}

            <div>
                {/* Page header */}
                <section className="mx-auto max-w-[1120px] px-[22px] pt-[52px] pb-10 nav:px-10 nav:pt-[78px] nav:pb-12">
                    <FadeIn onMount index={0}>
                        <p className="font-mono text-xs tracking-[0.14em] text-accent">
                            {t("projectsPage.eyebrow")}
                        </p>
                    </FadeIn>

                    <FadeIn onMount index={1}>
                        <h1
                            className="mt-3.5 max-w-[820px] font-display text-[38px] font-semibold leading-[1.05] tracking-[-0.025em] text-ink nav:text-[60px]"
                            style={{ textWrap: "balance" } as React.CSSProperties}
                        >
                            {t("projectsPage.title")}
                        </h1>
                    </FadeIn>

                    <FadeIn onMount index={2}>
                        <p className="mt-6 max-w-[600px] font-mono text-[15px] leading-[1.75] text-body-soft">
                            {t("projectsPage.subtitle")}
                        </p>
                    </FadeIn>

                    <FadeIn onMount index={3}>
                        <p className="mt-8 border-t border-line pt-5 font-mono text-[11px] tracking-[0.16em] text-muted-2">
                            {String(projects.length).padStart(2, "0")} {t("projectsPage.countLabel")}
                        </p>
                    </FadeIn>
                </section>

                {/* Full catalogue */}
                <section className="border-t border-line-soft bg-band">
                    <div className="mx-auto max-w-[1120px] px-[22px] py-12 nav:px-10 nav:py-[72px]">
                        <div className="grid grid-cols-1 gap-[22px]">
                            {projects.map((project, idx) => {
                                const localized = getLocalizedProject(project, language);
                                const marker = `PRJ.${String(idx).padStart(2, "0")}`;

                                return (
                                    <FadeIn key={project.title} index={idx} as="article">
                                        <div className="grid h-full grid-cols-1 overflow-hidden rounded-xl border border-line bg-card nav:grid-cols-[0.85fr_1.15fr]">
                                            {project.coverImage ? (
                                                <div className="flex min-h-[220px] items-center justify-center bg-[repeating-linear-gradient(45deg,#e4e0d6,#e4e0d6_9px,#ded9cd_9px,#ded9cd_18px)] p-7">
                                                    <img
                                                        src={project.coverImage}
                                                        alt={project.title}
                                                        loading="lazy"
                                                        className="max-h-[240px] w-full object-contain"
                                                    />
                                                </div>
                                            ) : (
                                                <Placeholder className="min-h-[180px] nav:min-h-[220px]">
                                                    <span className="font-mono text-[11px] tracking-[0.14em] text-muted-2">
                                                        {t("projectsPage.noCover")}
                                                    </span>
                                                </Placeholder>
                                            )}

                                            <div className="flex min-w-0 flex-col px-6 py-7 nav:px-9 nav:py-9">
                                                <div className="flex flex-wrap items-center gap-2.5">
                                                    <ProjectMeta project={project} idx={idx} language={language} />
                                                    {project.featured && (
                                                        <span className="rounded-[5px] border border-line-strong px-[7px] py-0.5 font-mono text-[10px] tracking-[0.12em] text-muted-2">
                                                            {t("projectsPage.featured")}
                                                        </span>
                                                    )}
                                                </div>

                                                <h2 className="mt-2.5 font-display text-[24px] font-semibold tracking-[-0.01em] text-ink nav:text-[27px]">
                                                    {project.title}
                                                </h2>

                                                <p className="mt-3 font-mono text-[13.5px] leading-[1.65] text-body-soft">
                                                    {localized.description}
                                                </p>

                                                {localized.points && localized.points.length > 0 && (
                                                    <div className="mt-6">
                                                        <p className="font-mono text-[11px] tracking-[0.14em] text-muted-2">
                                                            {t("projects.keyFeatures")}
                                                        </p>
                                                        <ul className="mt-3 space-y-2">
                                                            {localized.points.map((point) => (
                                                                <li
                                                                    key={point}
                                                                    className="flex gap-2.5 font-mono text-[13px] leading-[1.6] text-muted"
                                                                >
                                                                    <span aria-hidden="true" className="shrink-0 text-accent">
                                                                        {"»"}
                                                                    </span>
                                                                    <span className="min-w-0">{point}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                )}

                                                <div className="mt-6 flex flex-wrap gap-2">
                                                    {localized.stack.map((tech) => (
                                                        <TechChip key={tech} tech={tech} />
                                                    ))}
                                                </div>

                                                {(project.figmaUrl || project.githubUrl) && (
                                                    <div className="mt-auto flex flex-wrap gap-3 pt-7">
                                                        {project.figmaUrl && (
                                                            <>
                                                                <button
                                                                    type="button"
                                                                    onClick={(event) => {
                                                                        triggerRef.current = event.currentTarget;
                                                                        setFigmaTarget({
                                                                            url: project.figmaUrl!,
                                                                            title: project.title,
                                                                            marker,
                                                                        });
                                                                    }}
                                                                    className="inline-flex items-center gap-2 rounded-[7px] bg-ink px-[18px] py-[11px] font-mono text-[12px] font-semibold tracking-[0.06em] text-paper transition-colors hover:bg-body"
                                                                >
                                                                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                                                                    {t("projects.previewDesign")}
                                                                </button>
                                                                <a
                                                                    href={project.figmaUrl}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="inline-flex items-center gap-2 rounded-[7px] border border-line-strong px-[18px] py-[11px] font-mono text-[12px] tracking-[0.06em] text-body no-underline transition-colors hover:bg-band hover:text-ink"
                                                                >
                                                                    {t("projects.openInFigma")}
                                                                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                                                </a>
                                                            </>
                                                        )}
                                                        {project.githubUrl && (
                                                            <a
                                                                href={project.githubUrl}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="inline-flex items-center gap-2 rounded-[7px] border border-line-strong px-[18px] py-[11px] font-mono text-[12px] tracking-[0.06em] text-body no-underline transition-colors hover:bg-band hover:text-ink"
                                                            >
                                                                {t("projects.sourceCode")}
                                                                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                                                            </a>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </FadeIn>
                                );
                            })}
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
