import React from "react";
import { experiences, getLocalizedExperience } from "~/lib/experiences";
import SectionHeader from "./SectionHeader";
import FadeIn from "./FadeIn";
import AsciiFrame from "./AsciiFrame";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";

export default function Experience({ index }: { index?: string }) {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

    const isActive = (periodStr: string) => {
        const lower = periodStr.toLowerCase();
        return lower.includes("present") || lower.includes("kini");
    };

    return (
        <section id="experience" className="py-32 px-6 lg:px-[20vw] relative bg-background">
            <SectionHeader
                title={t("section.experience")}
                ascii={`╔═══════════════╗\n║ JOURNEY.LOG   ║\n╚═══════════════╝`}
                index={index}
            />

            <div className="space-y-6">
                {experiences.map((exp, idx) => {
                    const localized = getLocalizedExperience(exp, language);
                    const active = isActive(localized.period);

                    return (
                        <FadeIn key={exp.id} delay={idx * 100}>
                            <AsciiFrame
                                title={`EXP.${String(idx + 1).padStart(2, "0")}`}
                                className="bg-background group/exp hover:border-pink-500/30 active:border-pink-500/30 transition-colors"
                            >
                                <div className="p-6 md:p-8 space-y-4">
                                    {/* Header */}
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                        <div className="flex items-center gap-3">
                                            <span className={`w-2 h-2 rounded-full ${active ? "bg-pink-500 animate-pulse" : "bg-muted-foreground/30"}`} />
                                            <h3 className="font-press-start text-sm uppercase group-hover/exp:text-pink-500 group-active/exp:text-pink-500 transition-colors">
                                                {localized.title}
                                            </h3>
                                        </div>
                                        <span className="font-mono text-xs text-muted-foreground">
                                            {localized.period.split("|")[1]?.trim() || localized.period}
                                        </span>
                                    </div>

                                    {/* Company */}
                                    <div className="font-mono text-sm text-pink-500/70">
                                        @ {localized.company}
                                    </div>

                                    {/* Description */}
                                    <p className="font-mono text-sm text-muted-foreground leading-relaxed">
                                        {localized.description}
                                    </p>

                                    {/* Highlights */}
                                    <div className="space-y-2 pt-2">
                                        {localized.highlights.slice(0, 3).map((highlight, i) => (
                                            <div key={i} className="flex gap-3 text-sm text-muted-foreground/80">
                                                <span className="text-pink-500/50 shrink-0">{">>"}</span>
                                                <span dangerouslySetInnerHTML={{
                                                    __html: highlight.replace(/\*\*(.*?)\*\*/g, '<span class="text-foreground">$1</span>')
                                                }} />
                                            </div>
                                        ))}
                                    </div>

                                    {/* Tech Stack */}
                                    <div className="flex flex-wrap gap-2 pt-4 border-t border-dashed border-foreground/10">
                                        {localized.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="font-mono text-xs text-muted-foreground/60 hover:text-pink-500 active:text-pink-500 transition-colors px-2 py-1 border border-foreground/10"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </AsciiFrame>
                        </FadeIn>
                    );
                })}
            </div>
        </section>
    );
}
