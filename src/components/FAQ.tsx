import React from "react";
import { faqData, getLocalizedFAQ } from "~/lib/faq";
import SectionHeader from "./SectionHeader";
import FadeIn from "./FadeIn";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";

export default function FAQ({ index }: { index?: string }) {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

    return (
        <section id="faq" className="border-t border-line-soft">
            <div className="mx-auto max-w-[1120px] px-[22px] py-12 nav:px-10 nav:py-[72px]">
                <SectionHeader title={t("section.faq")} index={index} />

                <div className="mt-[38px] flex flex-col">
                    {faqData.map((item, idx) => {
                        const localized = getLocalizedFAQ(item, language);
                        const isLast = idx === faqData.length - 1;
                        return (
                            <FadeIn key={localized.question} delay={idx * 80}>
                                <div className={`border-t border-line py-[26px] ${isLast ? "border-b" : ""}`}>
                                    <h3 className="font-display text-lg font-semibold text-ink">
                                        {`> ${localized.question}`}
                                    </h3>
                                    <p className="mt-3 max-w-[760px] font-mono text-sm leading-[1.65] text-body-soft">
                                        {localized.answer}
                                    </p>
                                </div>
                            </FadeIn>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
