import React from "react";
import { Quote } from "lucide-react";
import { testimonials, getLocalizedTestimonial } from "~/lib/testimonials";
import SectionHeader from "./SectionHeader";
import FadeIn from "./FadeIn";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";

export default function Testimonials({ index }: { index?: string }) {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

    return (
        <section className="relative overflow-hidden border-y border-line-soft bg-band">
            {/* Decorative rotated squares bleeding off the bottom-left corner. */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-[150px] -left-[70px] z-0 h-[380px] w-[380px] rotate-45 border border-accent/[0.13]"
            >
                <div className="absolute inset-[52px] border border-accent/10" />
            </div>

            <div className="relative z-10 mx-auto max-w-[1120px] px-[22px] py-12 nav:px-10 nav:py-[72px]">
                <SectionHeader title={t("section.testimonials")} index={index} />

                <div className="mt-[38px] grid grid-cols-1 gap-[22px] nav:grid-cols-3">
                    {testimonials.map((testimonial, idx) => {
                        const localized = getLocalizedTestimonial(testimonial, language);
                        return (
                            <FadeIn key={localized.name} index={idx} className="h-full">
                                <figure className="flex h-full flex-col rounded-xl border border-line bg-card px-[26px] py-7">
                                    <Quote
                                        className="h-[18px] w-[18px] rotate-180 text-[#c3bdae]"
                                        fill="currentColor"
                                        strokeWidth={0}
                                        aria-hidden="true"
                                    />

                                    <blockquote className="mt-4 flex-1 font-mono text-sm leading-[1.7] text-body">
                                        {localized.description}
                                    </blockquote>

                                    <figcaption className="mt-5 border-t border-line-soft pt-4">
                                        <div className="font-display text-sm font-semibold text-ink">
                                            {localized.name}
                                        </div>
                                        <div className="mt-[3px] font-mono text-[10px] tracking-[0.12em] text-accent">
                                            {language === "en" ? "// VERIFIED_CLIENT" : "// PELANGGAN_DISAHKAN"}
                                        </div>
                                    </figcaption>
                                </figure>
                            </FadeIn>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
