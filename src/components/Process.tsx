import React from "react";
import { processSteps, getLocalizedProcessStep } from "~/lib/process";
import SectionHeader from "./SectionHeader";
import FadeIn from "./FadeIn";
import AsciiFrame from "./AsciiFrame";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";

export default function Process({ index }: { index?: string }) {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

    return (
        <section id="process" className="py-32 px-6 lg:px-[20vw] bg-background">
            <SectionHeader
                title={t("section.process")}
                subtitle={t("section.process.subtitle")}
                ascii={`╔═════════╗\n║ PROCESS ║\n╚═════════╝`}
                index={index}
            />

            <div className="mt-16 relative max-w-5xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {processSteps.map((step, idx) => {
                        const localized = getLocalizedProcessStep(step, language);
                        return (
                            <FadeIn key={step.id} delay={idx * 150} direction="left">
                                <AsciiFrame title={`PHASE.${localized.id}`} className="h-full bg-background flex flex-col group/phase">
                                    <div className="p-8 space-y-4 flex-grow">
                                        <h3 className="text-lg font-press-start uppercase leading-tight text-foreground group-hover/phase:text-pink-500 group-active/phase:text-pink-500 transition-colors">
                                            {localized.title}
                                        </h3>
                                        <p className="font-mono text-xs text-muted-foreground leading-relaxed">
                                            {localized.description}
                                        </p>
                                    </div>
                                    <div className="p-4 border-t border-dashed border-foreground/10 text-center">
                                        <div className="font-press-start text-[10px] opacity-20 group-hover:opacity-100 group-active:opacity-100 transition-opacity">
                                            {idx < processSteps.length - 1 ? ">>>>" : (language === "en" ? "DONE" : "SIAP")}
                                        </div>
                                    </div>
                                </AsciiFrame>
                            </FadeIn>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
