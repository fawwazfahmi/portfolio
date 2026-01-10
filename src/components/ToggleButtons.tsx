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
                    "flex items-center gap-2 font-press-start text-[8px] text-muted-foreground hover:text-pink-500 active:text-pink-500 transition-colors duration-[250ms]",
                    className
                )}
                title={language === "en" ? "Tukar ke Bahasa Melayu" : "Switch to English"}
            >
                <span className={cn(language === "en" && "text-pink-500")}>EN</span>
                <span className="text-foreground/30">|</span>
                <span className={cn(language === "my" && "text-pink-500")}>MY</span>
                {showLabels && (
                    <span className="text-muted-foreground/50 ml-2">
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
                    "p-2 font-press-start text-[10px] bg-foreground text-background hover:bg-pink-500 hover:text-white active:bg-pink-500 active:text-white transition-all duration-[250ms] hover-glitch",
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
                "p-2 text-muted-foreground hover:text-pink-500 active:text-pink-500 transition-colors duration-[250ms] flex items-center gap-1.5",
                className
            )}
            title={language === "en" ? "Tukar ke Bahasa Melayu" : "Switch to English"}
        >
            <Languages className="w-4 h-4" />
            <span className="font-press-start text-[8px]">{language.toUpperCase()}</span>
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
