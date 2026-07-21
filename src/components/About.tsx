import SectionHeader from "./SectionHeader";
import FadeIn from "./FadeIn";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";

/**
 * Solid glyphs, matching the prototype's `fa-solid` marks. lucide is
 * stroke-based, so its icons read as outlines here. These are Heroicons v2
 * solid paths (MIT), inlined to avoid another icon dependency. The inner
 * shapes are evenodd holes, so they stay correct on any background.
 */
type IconProps = { className?: string };

const SolidIcon = ({ className, d }: IconProps & { d: string }) => (
    <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
        className={className}
    >
        <path fillRule="evenodd" clipRule="evenodd" d={d} />
    </svg>
);

const MapPinSolid = (p: IconProps) => (
    <SolidIcon
        {...p}
        d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
    />
);

const LanguageSolid = (p: IconProps) => (
    <SolidIcon
        {...p}
        d="M9 2.25a.75.75 0 0 1 .75.75v1.506a49.384 49.384 0 0 1 5.343.371.75.75 0 1 1-.186 1.489c-.66-.083-1.323-.151-1.99-.206a18.67 18.67 0 0 1-2.97 6.323c.318.384.65.756.995 1.114a.75.75 0 1 1-1.08 1.04c-.318-.33-.626-.67-.922-1.021a18.677 18.677 0 0 1-3.827 3.126.75.75 0 1 1-.771-1.287A17.182 17.182 0 0 0 8.09 12.63a18.472 18.472 0 0 1-1.634-2.828.75.75 0 1 1 1.36-.63A16.97 16.97 0 0 0 9 11.454a16.973 16.973 0 0 0 2.34-5.245 49.16 49.16 0 0 0-5.594.161.75.75 0 0 1-.13-1.494 50.61 50.61 0 0 1 3.634-.232V3A.75.75 0 0 1 9 2.25ZM15.75 9a.75.75 0 0 1 .68.433l5.25 11.25a.75.75 0 1 1-1.36.634l-1.198-2.567h-6.744l-1.198 2.567a.75.75 0 0 1-1.36-.634l5.25-11.25A.75.75 0 0 1 15.75 9Zm-2.672 8.25h5.344l-2.672-5.726-2.672 5.726Z"
    />
);

const ClockSolid = (p: IconProps) => (
    <SolidIcon
        {...p}
        d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 6a.75.75 0 0 0-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 0 0 0-1.5h-3.75V6Z"
    />
);

/**
 * [01] About — portrait left, prose right, with a mono meta strip underneath.
 * The design puts this first on the home page; the standalone /about route
 * still exists for the longer version.
 */
export default function About({ index }: { index?: string }) {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

    const meta = [
        { Icon: MapPinSolid, text: t("aboutHome.metaLocation") },
        { Icon: LanguageSolid, text: t("aboutHome.metaLanguages") },
        { Icon: ClockSolid, text: t("aboutHome.metaReply") },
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
                                    <Icon className="h-3.5 w-3.5 shrink-0 text-accent" />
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
