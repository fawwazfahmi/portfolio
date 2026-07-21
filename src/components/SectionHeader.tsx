import React from "react";
import FadeIn from "./FadeIn";

interface SectionHeaderProps {
    title: string;
    subtitle?: string;
    /**
     * Retained so the pre-redesign call sites keep type-checking. The refined
     * terminal design replaces the ASCII art blocks with the `[ 0X ]` marker,
     * so this is intentionally not rendered.
     */
    ascii?: string;
    index?: string;
    /** Optional right-aligned action, e.g. the "ALL PROJECTS →" link. */
    action?: React.ReactNode;
}

export default function SectionHeader({ title, subtitle, index, action }: SectionHeaderProps) {
    return (
        <FadeIn>
            <div className="w-full">
                <div className="flex flex-wrap items-baseline gap-4">
                    {index && (
                        <span className="font-mono text-[11px] tracking-[0.2em] text-muted-2">
                            {`[ ${index} ]`}
                        </span>
                    )}
                    <h2 className="m-0 font-display text-[34px] font-semibold leading-tight tracking-[-0.02em] text-ink">
                        {title}
                    </h2>
                    {action && <div className="ml-auto">{action}</div>}
                </div>

                {subtitle && (
                    <p className="mt-3.5 max-w-[560px] font-mono text-sm leading-relaxed text-muted">
                        {subtitle}
                    </p>
                )}
            </div>
        </FadeIn>
    );
}
