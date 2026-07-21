import React from "react";
import { services, getLocalizedService } from "~/lib/services";
import SectionHeader from "./SectionHeader";
import FadeIn from "./FadeIn";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";

export default function Services({ index }: { index?: string }) {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

    return (
        <section id="services" className="mx-auto max-w-[1120px] px-[22px] pt-12 pb-12 nav:px-10 nav:pt-16 nav:pb-[72px]">
            <SectionHeader
                title={t("section.services")}
                subtitle={t("section.services.subtitle")}
                index={index}
            />

            {/* The 2px gap over a border-coloured background is what draws the
                thin inner gridlines between cards. */}
            <div className="mt-[38px] grid grid-cols-1 gap-[2px] overflow-hidden rounded-xl border border-line bg-line nav:grid-cols-2">
                {services.map((service, idx) => {
                    const localized = getLocalizedService(service, language);
                    const Icon = service.icon;
                    return (
                        <FadeIn key={service.id} delay={idx * 80} className="bg-card">
                            <div className="h-full px-7 py-[30px]">
                                <div className="flex items-center gap-3">
                                    <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                                    <span className="font-mono text-[11px] tracking-[0.12em] text-accent">
                                        {`SVC.0${idx + 1}`}
                                    </span>
                                </div>

                                <h3 className="mt-3.5 font-display text-[21px] font-semibold text-ink">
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
