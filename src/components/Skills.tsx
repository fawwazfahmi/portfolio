import React from "react";
import { skillCategories, getLocalizedSkillCategory } from "~/lib/skills";
import SectionHeader from "./SectionHeader";
import FadeIn from "./FadeIn";
import AsciiFrame from "./AsciiFrame";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";

export default function Skills({ index }: { index?: string }) {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

    return (
        <section id="skills" className="py-32 px-6 lg:px-[20vw] bg-background">
            <SectionHeader
                title={t("section.skills")}
                subtitle={language === "en"
                    ? "My tech stack is focused on modern, high-performance, and scalable solutions."
                    : "Tumpuan teknologi saya pada penyelesaian moden, berprestasi tinggi, dan berskala."}
                ascii={`[ SKILLS_DB ]\n[ ========= ]`}
                index={index}
            />

            <AsciiFrame title="TECHNICAL_STACK">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 p-8">
                    {skillCategories.map((cat, catIndex) => {
                        const localized = getLocalizedSkillCategory(cat, language);
                        return (
                            <FadeIn key={localized.category} delay={catIndex * 150} className="space-y-8">
                                <div className="space-y-2">
                                    <h4 className="text-xl font-press-start text-[11px] text-pink-500 uppercase tracking-tighter">
                                        {`> ${localized.category}`}
                                    </h4>
                                    <div className="h-0.5 w-full bg-pink-500/10" />
                                </div>

                                <div className="space-y-6">
                                    {localized.skills.map((skill) => (
                                        <div key={skill.name} className="space-y-2 group/skill font-mono">
                                            <div className="flex justify-between items-end">
                                                <span className="font-bold text-sm group-hover/skill:text-pink-500 group-active/skill:text-pink-500 transition-colors duration-[250ms]">
                                                    {skill.name}
                                                </span>
                                                <span className="font-press-start text-[6px] text-muted-foreground/60">
                                                    {`[ ${skill.level}% ]`}
                                                </span>
                                            </div>

                                            <div className="h-1.5 w-full bg-border/40 overflow-hidden border border-border/50">
                                                <div
                                                    className="h-full bg-pink-500 shadow-[0_0_8px_rgba(236,72,153,0.5)] transition-all duration-1000 ease-out"
                                                    style={{ width: `${skill.level}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </FadeIn>
                        );
                    })}
                </div>
            </AsciiFrame>
        </section>
    );
}
