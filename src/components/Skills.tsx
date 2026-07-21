import React from "react";
import { skillCategories, getLocalizedSkillCategory } from "~/lib/skills";
import SectionHeader from "./SectionHeader";
import FadeIn from "./FadeIn";
import { techIcon } from "~/lib/constants";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";

export default function Skills({ index }: { index?: string }) {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

    return (
        <section id="stack" className="mx-auto max-w-[1120px] px-[22px] py-12 nav:px-10 nav:py-[72px]">
            <SectionHeader
                title={t("section.skills")}
                subtitle={t("section.skills.subtitle")}
                index={index}
            />

            <div className="mt-[38px] grid grid-cols-1 gap-[22px] nav:grid-cols-3">
                {skillCategories.map((cat, catIndex) => {
                    const localized = getLocalizedSkillCategory(cat, language);
                    return (
                        <FadeIn key={localized.category} delay={catIndex * 100} className="h-full">
                            <div className="h-full rounded-xl border border-line bg-card px-6 py-[26px]">
                                <h3 className="font-mono text-[11px] tracking-[0.12em] text-accent">
                                    {`> ${localized.category.toUpperCase()}`}
                                </h3>

                                <ul className="mt-4 flex flex-wrap gap-2">
                                    {localized.skills.map((skill) => {
                                        const icon = techIcon(skill.name);
                                        return (
                                            <li
                                                key={skill.name}
                                                className="inline-flex items-center gap-[7px] rounded-md border border-line-strong bg-paper px-[11px] py-1.5 font-mono text-xs text-body"
                                            >
                                                {icon && (
                                                    <img
                                                        src={icon}
                                                        alt=""
                                                        aria-hidden="true"
                                                        loading="lazy"
                                                        className="h-[15px] w-[15px]"
                                                    />
                                                )}
                                                {skill.name}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        </FadeIn>
                    );
                })}
            </div>
        </section>
    );
}
