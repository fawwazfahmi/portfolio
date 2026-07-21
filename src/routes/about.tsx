import React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { StructuredData, breadcrumbSchema } from '~/components/StructuredData'
import FadeIn from "~/components/FadeIn";
import SectionHeader from "~/components/SectionHeader";
import AsciiFrame from "~/components/AsciiFrame";
import { Badge } from "~/components/ui/badge";
import { experiences, getLocalizedExperience } from "~/lib/experiences";
import { skills } from "~/lib/constants";
import {
    Linkedin,
} from "lucide-react";
import { SiInstagram, SiGithub } from "@icons-pack/react-simple-icons";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";
import { seo, canonicalLink } from "~/utils/seo";

export const Route = createFileRoute("/about")({
    head: () => {
        const { meta } = seo({
            title: "About Fawwaz Fahmi | Developer in Shah Alam",
            description: "From 3D design to video production to coding. I build scheduling apps, booking systems, and business tools for Malaysian companies. See my work history and tech stack.",
            keywords: "fawwaz fahmi, developer shah alam, developer selangor, software engineer malaysia, flutter developer, react developer",
            url: "/about",
        });
        return {
            meta,
            links: [canonicalLink("/about")],
        };
    },
    component: About,
});

function About() {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

    const isActive = (periodStr: string) => {
        const lower = periodStr.toLowerCase();
        return lower.includes("present") || lower.includes("kini");
    };

    return (
        <div className="min-h-screen bg-background">

        <StructuredData

          data={breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'About', url: '/about' }])}

        />
            <div className="px-6 lg:px-[20vw] py-16">
                {/* Profile + System Overview - same row */}
                <div className="flex flex-col lg:flex-row gap-8 mb-16">
                    {/* Left - Profile */}
                    <div className="lg:w-1/3 space-y-6">
                        <FadeIn>
                            <AsciiFrame title="PROFILE_IMAGE">
                                <div className="p-2">
                                    <div className="relative aspect-square overflow-hidden bg-zinc-800 border border-foreground/10 group">
                                        <img
                                            alt="Fawwaz Fahmi"
                                            src="/me2.webp"
                                            loading="eager"
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    </div>
                                </div>
                            </AsciiFrame>

                            <div className="mt-6 space-y-4">
                                <h1 className="text-2xl font-press-start tracking-tighter uppercase leading-tight">
                                    {t("about.title")}
                                </h1>
                                <p className="text-lg font-mono text-pink-500 font-bold">
                                    {t("about.role")}
                                </p>

                                <div className="flex items-center gap-4 text-muted-foreground">
                                    <a href="https://linkedin.com/in/fwzfhmy" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 active:text-pink-500 transition-colors duration-[250ms]">
                                        <Linkedin size={20} />
                                    </a>
                                    <a href="https://github.com/fawwazfahmi" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 active:text-pink-500 transition-colors duration-[250ms]">
                                        <SiGithub size={20} />
                                    </a>
                                    <a href="https://instagram.com/wxziee" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 active:text-pink-500 transition-colors duration-[250ms]">
                                        <SiInstagram size={20} />
                                    </a>
                                </div>

                                <a
                                    href="/wazfahmi-resume.pdf?v=2026-07"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group/btn inline-flex items-center px-4 py-2 font-press-start text-[8px] bg-foreground text-background hover:bg-pink-500 hover:text-white active:bg-pink-500 active:text-white transition-all uppercase tracking-widest hover-glitch"
                                >
                                    <span className="mr-2 group-hover/btn:translate-x-1 transition-transform inline-block">{">>"}</span>
                                    {t("about.downloadResume")}
                                </a>
                            </div>
                        </FadeIn>
                    </div>

                    {/* Right - System Overview */}
                    <div className="lg:w-2/3">
                        <FadeIn delay={100}>
                            <AsciiFrame title="SYSTEM_OVERVIEW" className="h-full">
                                <div className="p-8 space-y-6">
                                    <h2 className="text-xl font-press-start text-foreground uppercase">
                                        {t("about.identify")}
                                    </h2>
                                    <p className="font-mono text-base leading-relaxed text-muted-foreground">
                                        {t("about.bio")}
                                    </p>
                                </div>
                            </AsciiFrame>
                        </FadeIn>
                    </div>
                </div>

                {/* Technical Skills */}
                <section className="space-y-8 mb-16">
                    <SectionHeader title={t("about.technicalSkills")} index="Bio.01" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <FadeIn delay={100}>
                            <AsciiFrame title={t("about.progLangs")}>
                                <div className="p-6 flex flex-wrap gap-2">
                                    {skills.programming.map(({ name }) => (
                                        <Badge key={name} variant="ascii">{name}</Badge>
                                    ))}
                                </div>
                            </AsciiFrame>
                        </FadeIn>
                        <FadeIn delay={200}>
                            <AsciiFrame title={t("about.toolsPlatforms")}>
                                <div className="p-6 flex flex-wrap gap-2">
                                    {skills.tools.map(({ name }) => (
                                        <Badge key={name} variant="ascii">{name}</Badge>
                                    ))}
                                </div>
                            </AsciiFrame>
                        </FadeIn>
                    </div>
                </section>

                {/* Professional Journey */}
                <section className="space-y-8">
                    <SectionHeader title={t("about.professionalJourney")} index="Bio.02" />

                    <div className="space-y-6">
                        {experiences.map((exp, idx) => {
                            const localized = getLocalizedExperience(exp, language);
                            const active = isActive(localized.period);

                            return (
                                <FadeIn key={exp.id} index={idx}>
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
            </div>
        </div>
    );
}

export default About;
