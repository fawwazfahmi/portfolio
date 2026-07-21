import React from "react";
import { experiences, getLocalizedExperience } from "~/lib/experiences";
import SectionHeader from "./SectionHeader";
import FadeIn from "./FadeIn";
import { techIcon } from "~/lib/constants";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";

export default function Experience({ index }: { index?: string }) {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

    return (
        <section id="history" className="border-y border-line-soft bg-band">
            <div className="mx-auto max-w-[1120px] px-[22px] py-12 nav:px-10 nav:py-[72px]">
                <SectionHeader title={t("section.experience")} index={index} />

                <div className="mt-[38px] flex flex-col">
                    {experiences.map((exp, idx) => {
                        const localized = getLocalizedExperience(exp, language);
                        // "Freelance | June 2020 - Present" -> "JUNE 2020 - PRESENT"
                        const dates = (localized.period.split("|")[1] ?? localized.period).trim();
                        const isLast = idx === experiences.length - 1;

                        return (
                            <FadeIn key={exp.id} delay={idx * 80}>
                                <div
                                    className={`grid grid-cols-1 gap-8 border-t border-line py-7 transition-colors duration-150 hover:bg-[#e4e0d6] nav:grid-cols-[200px_1fr] ${isLast ? "border-b" : ""
                                        }`}
                                >
                                    <div>
                                        <div className="font-mono text-[11px] tracking-[0.1em] text-accent">
                                            {`EXP.${String(idx + 1).padStart(2, "0")} · ${dates.toUpperCase()}`}
                                        </div>
                                        <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                                            {localized.title}
                                        </h3>
                                        <div className="mt-1 font-mono text-xs text-muted-2">
                                            @ {localized.company}
                                        </div>
                                    </div>

                                    <div>
                                        <p className="m-0 font-mono text-sm leading-[1.65] text-body-soft">
                                            {localized.description}
                                        </p>

                                        <div className="mt-3.5 flex flex-wrap gap-2">
                                            {localized.technologies.map((tech) => {
                                                const icon = techIcon(tech);
                                                return (
                                                    <span
                                                        key={tech}
                                                        className="inline-flex items-center gap-1.5 rounded-[5px] border border-line-strong px-2.5 py-[3px] font-mono text-[11px] text-body-soft"
                                                    >
                                                        {icon && (
                                                            <img
                                                                src={icon}
                                                                alt=""
                                                                aria-hidden="true"
                                                                loading="lazy"
                                                                className="h-3.5 w-3.5"
                                                            />
                                                        )}
                                                        {tech}
                                                    </span>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>
                            </FadeIn>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
