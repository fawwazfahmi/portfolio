import React from "react";
import { faqData, getLocalizedFAQ } from "~/lib/faq";
import SectionHeader from "./SectionHeader";
import FadeIn from "./FadeIn";
import AsciiFrame from "./AsciiFrame";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";

export default function FAQ({ index }: { index?: string }) {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

    return (
        <section id="faq" className="py-32 px-6 lg:px-[20vw] bg-background">
            <SectionHeader
                title={t("section.faq")}
                subtitle={t("section.faq.subtitle")}
                ascii={`╔═════╗\n║ FAQ ║\n╚═════╝`}
                index={index}
            />

            <div className="mt-16 max-w-4xl mx-auto grid grid-cols-1 gap-6">
                {faqData.map((item, idx) => {
                    const localized = getLocalizedFAQ(item, language);
                    return (
                        <FadeIn key={idx} delay={idx * 100}>
                            <AsciiFrame title={`Q.0${idx + 1}`} className="bg-background group/faq">
                                <div className="p-8 space-y-4 font-mono">
                                    <h3 className="text-sm font-press-start uppercase leading-tight group-hover/faq:text-pink-500 group-active/faq:text-pink-500 transition-colors">
                                        {`> ${localized.question}`}
                                    </h3>
                                    <div className="h-px w-full border-t border-dashed border-foreground/20" />
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        <span className="text-pink-500 font-bold mr-2">{language === "en" ? "A:" : "J:"}</span>
                                        {localized.answer}
                                    </p>
                                </div>
                            </AsciiFrame>
                        </FadeIn>
                    );
                })}
            </div>
        </section>
    );
}
