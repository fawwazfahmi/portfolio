import React, { useRef } from "react";
import { Card, CardContent } from "./ui/card";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from "./ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { testimonials, getLocalizedTestimonial } from "~/lib/testimonials";
import SectionHeader from "./SectionHeader";
import FadeIn from "./FadeIn";
import AsciiFrame from "./AsciiFrame";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";

export default function Testimonials({ index }: { index?: string }) {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

    const plugin = useRef(
        Autoplay({
            delay: 8000,
            stopOnInteraction: false,
        })
    );

    return (
        <section className="py-32 px-6 lg:px-[20vw] bg-background">
            <SectionHeader
                title={t("section.testimonials")}
                subtitle={t("section.testimonials.subtitle")}
                ascii={`[ TESTIMONIALS ]\n[ ============ ]`}
                index={index}
            />

            <div className="relative">
                <Carousel
                    opts={{
                        align: "start",
                        loop: true,
                    }}
                    plugins={[plugin.current]}
                    className="w-full"
                    orientation="horizontal"
                >
                    <CarouselContent className="-ml-6">
                        {testimonials.map((testimonial, idx) => {
                            const localized = getLocalizedTestimonial(testimonial, language);
                            return (
                                <CarouselItem key={idx} className="pl-6 basis-full md:basis-1/2 lg:basis-1/3">
                                    <FadeIn delay={idx * 100}>
                                        <AsciiFrame
                                            title={`FEEDBACK.0${idx + 1}`}
                                            className="h-full bg-background group/testimonial hover:border-pink-500/30 active:border-pink-500/30 transition-colors"
                                        >
                                            <div className="p-8 flex flex-col justify-between h-full gap-8 font-mono">
                                                <div className="space-y-4">
                                                    <p className="text-sm text-foreground leading-relaxed group-hover/testimonial:text-pink-50 group-active/testimonial:text-pink-50 transition-colors">
                                                        {`> "${localized.description}"`}
                                                    </p>
                                                </div>

                                                <div className="flex items-center gap-4 pt-6 border-t border-dashed border-foreground/20 group-hover/testimonial:border-pink-500/30 group-active/testimonial:border-pink-500/30 transition-colors">
                                                    <div className="flex flex-col">
                                                        <span className="font-press-start text-[8px] text-foreground group-hover/testimonial:text-pink-500 group-active/testimonial:text-pink-500 transition-colors">
                                                            {localized.name}
                                                        </span>
                                                        <span className="font-mono text-[7px] text-muted-foreground uppercase tracking-widest mt-1">
                                                            {language === "en" ? `// VERIFIED_CLIENT` : `// PELANGGAN_DISAHKAN`}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </AsciiFrame>
                                    </FadeIn>
                                </CarouselItem>
                            );
                        })}
                    </CarouselContent>
                </Carousel>
            </div>
        </section>
    );
}
