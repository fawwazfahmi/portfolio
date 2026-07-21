import React from "react";
import { processSteps, getLocalizedProcessStep } from "~/lib/process";
import SectionHeader from "./SectionHeader";
import FadeIn from "./FadeIn";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";

export default function Process({ index }: { index?: string }) {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

    return (
        <section id="process" className="mx-auto max-w-[1120px] px-[22px] py-12 nav:px-10 nav:py-[72px]">
            <SectionHeader
                title={t("section.process")}
                subtitle={t("section.process.subtitle")}
                index={index}
            />

            <div className="mt-[38px] grid grid-cols-1 gap-[2px] overflow-hidden rounded-xl border border-line bg-line nav:grid-cols-4">
                {processSteps.map((step, idx) => {
                    const localized = getLocalizedProcessStep(step, language);
                    return (
                        <FadeIn key={step.id} delay={idx * 80} className="bg-card">
                            <div className="h-full px-[22px] py-[26px]">
                                <div className="font-mono text-[11px] tracking-[0.12em] text-accent">
                                    {`PHASE.${localized.id}`}
                                </div>
                                <h3 className="mt-3 font-display text-[19px] font-semibold text-ink">
                                    {localized.title}
                                </h3>
                                <p className="mt-2.5 font-mono text-[13px] leading-relaxed text-muted">
                                    {localized.description}
                                </p>
                            </div>
                        </FadeIn>
                    );
                })}
            </div>
        </section>
    );
}
