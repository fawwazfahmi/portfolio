import { MapPin, Languages, Clock } from "lucide-react";
import SectionHeader from "./SectionHeader";
import FadeIn from "./FadeIn";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";

/**
 * [01] About — portrait left, prose right, with a mono meta strip underneath.
 * The design puts this first on the home page; the standalone /about route
 * still exists for the longer version.
 */
export default function About({ index }: { index?: string }) {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

    const meta = [
        { Icon: MapPin, text: t("aboutHome.metaLocation") },
        { Icon: Languages, text: t("aboutHome.metaLanguages") },
        { Icon: Clock, text: t("aboutHome.metaReply") },
    ];

    // The prototype alternates paper / band down the page; About is a band
    // section (#e9e5db), same as Work, Testimonials and History.
    return (
        <section id="about" className="border-y border-line-soft bg-band">
            <div className="mx-auto max-w-[1120px] px-[22px] py-12 nav:px-10 nav:py-[72px]">
            <SectionHeader title={t("aboutHome.title")} index={index} />

            <div className="mt-[38px] grid grid-cols-1 items-start gap-10 nav:grid-cols-[300px_1fr] nav:gap-14">
                <FadeIn>
                    <div className="relative">
                        {/* concentric rings, per the design's decorative motif */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -left-6 -top-6 h-28 w-28 rounded-full border border-line-warm/60"
                        />
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -left-2 -top-2 h-16 w-16 rounded-full border border-line-warm/40"
                        />
                        <img
                            src="/me2.webp"
                            alt={t("aboutHome.portraitAlt")}
                            width={300}
                            height={360}
                            loading="lazy"
                            decoding="async"
                            className="relative h-auto w-full rounded-xl border border-line-strong object-cover"
                        />
                    </div>
                </FadeIn>

                <div className="min-w-0">
                    <FadeIn index={1}>
                        <div className="max-w-[640px]">
                            <p className="font-display text-[24px] font-normal leading-[1.45] tracking-[-0.01em] text-ink text-pretty">
                                {t("aboutHome.p1")}
                            </p>
                            <p className="mt-[22px] text-sm leading-[1.75] text-body-soft">
                                {t("aboutHome.p2")}
                            </p>
                            <p className="mt-[22px] text-sm leading-[1.75] text-body-soft">
                                {t("aboutHome.p3")}
                            </p>
                        </div>
                    </FadeIn>

                    <FadeIn index={2}>
                        <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
                            {meta.map(({ Icon, text }) => (
                                <li key={text} className="flex items-center gap-2.5 text-[13px] text-body">
                                    <Icon
                                        aria-hidden="true"
                                        className="h-3.5 w-3.5 shrink-0 text-accent"
                                        strokeWidth={2.2}
                                    />
                                    {text}
                                </li>
                            ))}
                        </ul>
                    </FadeIn>
                </div>
            </div>
            </div>
        </section>
    );
}
