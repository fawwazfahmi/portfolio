import React from "react";
import FadeIn from "./FadeIn";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";

interface SectionHeaderProps {
    title: string;
    subtitle?: string;
    ascii?: string;
    index?: string;
}

export default function SectionHeader({ title, ascii, index }: SectionHeaderProps) {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

    return (
        <div className="mb-20 space-y-4 w-full">
            <FadeIn>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 w-full">
                    <div className="space-y-4 max-w-2xl">
                        {index && (
                            <div className="font-press-start text-[10px] text-pink-500/60 mb-2">
                                {`[ ${index} ]`}
                            </div>
                        )}
                        <h2 className="text-4xl md:text-6xl font-press-start tracking-tighter uppercase leading-none">
                            {title}
                        </h2>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                        {ascii && (
                            <div className="hidden lg:block">
                                <pre className="font-mono text-[10px] leading-tight text-pink-500/20 select-none">
                                    {ascii}
                                </pre>
                            </div>
                        )}
                        <div className="font-mono text-[8px] text-muted-foreground/30 flex gap-4 uppercase tracking-[0.2em] select-none">
                            <span>{t("section.sectionStart")}</span>
                            <span className="animate-pulse">{t("section.locked")}</span>
                            <span className="hidden sm:inline">// {title.toUpperCase()}</span>
                        </div>
                    </div>
                </div>
            </FadeIn>
        </div>
    );
}
