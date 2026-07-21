import React, { useEffect } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { cn } from "~/lib/utils";
import { useLanguage } from "~/context/LanguageContext";
import { LanguageToggle } from "./ToggleButtons";
import { getTranslation } from "~/lib/translations";
import { navLinks } from "./Navbar";

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
}

/**
 * The sub-860px navigation. The prototype used a pure-CSS checkbox hack; here
 * it is React state owned by <Navbar>, rendered as a dropdown that hangs off
 * the sticky header's bottom border.
 */
export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
    const location = useLocation();
    const { language } = useLanguage();

    const t = (key: string) => getTranslation(language, key as any);

    // Escape closes the dropdown, matching the expectation for any disclosure.
    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <nav
            id="primary-navigation"
            aria-label="Primary"
            className="absolute inset-x-0 top-full z-50 flex flex-col items-start gap-5 border-b border-line bg-paper px-6 pt-5 pb-[26px] font-mono text-[15px] nav:hidden"
        >
            {navLinks.map(({ to, labelKey }) => {
                const isActive = location.pathname === to;
                return (
                    <Link
                        key={to}
                        to={to}
                        onClick={onClose}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                            "group/nav no-underline transition-colors hover:text-ink",
                            isActive ? "text-ink" : "text-muted",
                        )}
                    >
                        <span className="text-accent transition-colors group-hover/nav:text-ink">/</span>
                        {t(labelKey).toLowerCase()}
                    </Link>
                );
            })}

            <LanguageToggle variant="text" />

            <Link
                to="/"
                hash="contact-me"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-[7px] bg-ink px-4 py-[9px] text-xs font-medium tracking-[0.04em] text-paper no-underline transition-colors hover:bg-body"
            >
                <ChevronRight className="h-[11px] w-[11px] text-accent-light" />
                {t("nav.startProject")}
            </Link>
        </nav>
    );
}
