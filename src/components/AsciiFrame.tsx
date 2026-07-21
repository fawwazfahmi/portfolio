import React from "react";
import { cn } from "~/lib/utils";

interface AsciiFrameProps {
    children: React.ReactNode;
    title?: string;
    className?: string;
    titleClassName?: string;
    /**
     * Legacy hook from the multi-hue ASCII design. The refined-terminal system
     * is single-accent, so this is still accepted (call sites across the
     * non-home routes pass it) but no longer changes the colour.
     */
    tint?: number | string;
    showHandle?: boolean;
}

/**
 * A plain paper card: hairline border, warm card fill, soft radius. The old
 * ASCII corner glyphs and per-card rainbow tints are gone; what survives is
 * the mono `LABEL` header, which now reads as a terminal-style tag sitting
 * inside the card rather than a chip straddling the border.
 */
export default function AsciiFrame({
    children,
    title,
    className,
    titleClassName,
    showHandle = false,
}: AsciiFrameProps) {
    return (
        <div className={cn("relative rounded-xl border border-line bg-card", className)}>
            {title && (
                <div
                    className={cn(
                        "select-none px-6 pt-5 font-mono text-[11px] tracking-[0.12em] text-accent",
                        titleClassName,
                    )}
                >
                    {title}
                </div>
            )}

            {children}

            {showHandle && (
                <span className="pointer-events-none absolute bottom-3 right-5 select-none font-mono text-[10px] leading-none text-muted-3">
                    ──
                </span>
            )}
        </div>
    );
}
