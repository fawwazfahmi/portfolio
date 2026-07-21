import React from "react";
import { Languages } from "lucide-react";
import { useLanguage } from "~/context/LanguageContext";
import { cn } from "~/lib/utils";

interface ToggleButtonsProps {
    variant?: "icon" | "text" | "compact";
    className?: string;
    showLabels?: boolean;
}

export function LanguageToggle({ variant = "icon", className, showLabels = false }: ToggleButtonsProps) {
    const { language, toggleLanguage } = useLanguage();

    if (variant === "text") {
        return (
            <button
                onClick={toggleLanguage}
                className={cn(
                    "flex items-center gap-1.5 font-mono text-[13px] tracking-[0.02em] text-muted transition-colors hover:text-ink",
                    className
                )}
                title={language === "en" ? "Tukar ke Bahasa Melayu" : "Switch to English"}
            >
                <span className={cn(language === "en" ? "text-accent" : "text-muted-3")}>EN</span>
                <span className="text-line-strong">/</span>
                <span className={cn(language === "my" ? "text-accent" : "text-muted-3")}>MY</span>
                {showLabels && (
                    <span className="ml-2 text-muted-3">
                        {language === "en" ? "Language" : "Bahasa"}
                    </span>
                )}
            </button>
        );
    }

    if (variant === "compact") {
        return (
            <button
                onClick={toggleLanguage}
                className={cn(
                    "rounded-[5px] border border-line-strong px-2 py-1 font-mono text-[11px] tracking-[0.12em] text-muted transition-colors hover:bg-band hover:text-ink",
                    className
                )}
                title={language === "en" ? "Tukar ke Bahasa Melayu" : "Switch to English"}
            >
                {language.toUpperCase()}
            </button>
        );
    }

    // Icon variant (default)
    return (
        <button
            onClick={toggleLanguage}
            className={cn(
                "flex items-center gap-1.5 p-2 text-muted transition-colors hover:text-ink",
                className
            )}
            title={language === "en" ? "Tukar ke Bahasa Melayu" : "Switch to English"}
        >
            <Languages className="w-4 h-4" />
            <span className="font-mono text-[11px] tracking-[0.12em]">{language.toUpperCase()}</span>
        </button>
    );
}

// Toggle group for footer (only language now)
export function ToggleGroup({ className }: { className?: string }) {
    return (
        <div className={cn("flex items-center gap-4", className)}>
            <LanguageToggle variant="text" />
        </div>
    );
}
