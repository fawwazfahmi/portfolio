import React from "react";
import { services, getLocalizedService } from "~/lib/services";
import SectionHeader from "./SectionHeader";
import FadeIn from "./FadeIn";
import AsciiFrame from "./AsciiFrame";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";

export default function Services({ index }: { index?: string }) {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

    return (
        <section id="services" className="py-32 px-6 lg:px-[20vw]">
            <SectionHeader
                title={t("section.services")}
                ascii={`╔══════════╗\n║ SERVICES ║\n╚══════════╝`}
                index={index}
            />

            <AsciiFrame title="SERVICES_CATALOG">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-4">
                    {services.map((service, idx) => {
                        const localized = getLocalizedService(service, language);
                        const Icon = service.icon;
                        return (
                            <FadeIn key={service.id} delay={idx * 100}>
                                <AsciiFrame
                                    className="h-full bg-background group/card"
                                    title={`SVC.0${idx + 1}`}
                                >
                                    <div className="p-8 flex flex-col items-start gap-6 h-full font-mono">
                                        <div className="p-3 bg-foreground text-background transition-all duration-[250ms] border border-foreground">
                                            <Icon className="w-8 h-8" />
                                        </div>

                                        <div className="space-y-4 flex-1">
                                            <h4 className="text-sm font-press-start tracking-tight uppercase group-hover/card:text-pink-500 group-active/card:text-pink-500 transition-colors duration-[250ms]">
                                                {localized.title}
                                            </h4>
                                            <p className="text-muted-foreground text-[10px] leading-relaxed">
                                                {localized.description}
                                            </p>
                                        </div>

                                        <div className="w-full pt-6 border-t border-dashed border-foreground/20 text-[8px] text-muted-foreground/40 uppercase tracking-widest">
                                            {t("services.status")} <span className="text-pink-500">{t("services.active")}</span>
                                        </div>
                                    </div>
                                </AsciiFrame>
                            </FadeIn>
                        );
                    })}
                </div>
            </AsciiFrame>
        </section>
    );
}
