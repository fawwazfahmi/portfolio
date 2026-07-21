import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronRight, Terminal } from "lucide-react";
import { cn } from "~/lib/utils";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";
import MobileMenu from "./MobileMenu";

/**
 * Same-page anchors, matching the prototype's `/about /services /work /stack`.
 * `/blog` and `/uses` still exist as routes; they are simply not linked here.
 */
export const navLinks = [
    { hash: "about", labelKey: "nav.about" },
    { hash: "services", labelKey: "nav.services" },
    { hash: "work", labelKey: "nav.work" },
    { hash: "stack", labelKey: "nav.stack" },
] as const;

/** Bumped whenever the site design ships a new major revision. */
const SITE_VERSION = "v67.0";

/** Scroll distance after which the header tightens up. */
const COMPACT_AT = 40;

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isCompact, setIsCompact] = useState(false);
    const location = useLocation();
    const { language } = useLanguage();

    const t = (key: string) => getTranslation(language, key as any);

    // Close the dropdown on navigation so it never lingers over the new page.
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location.pathname]);

    // One passive scroll listener for the whole header — never one per element.
    useEffect(() => {
        const onScroll = () => setIsCompact(window.scrollY > COMPACT_AT);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            data-compact={isCompact ? "true" : undefined}
            className={cn(
                "sticky top-0 z-40 border-b border-line bg-paper/92 backdrop-blur-[8px]",
                "transition-shadow duration-300 ease-out motion-reduce:transition-none",
                isCompact ? "shadow-[0_10px_30px_-22px_rgba(28,27,23,0.55)]" : "shadow-none",
            )}
        >
            <div
                className={cn(
                    "relative mx-auto flex max-w-[1120px] items-center gap-4 px-[22px] nav:px-10",
                    "transition-[padding] duration-300 ease-out motion-reduce:transition-none",
                    isCompact ? "py-[7px]" : "py-[13px]",
                )}
            >
                {/* Wordmark */}
                <Link to="/" className="inline-flex items-center gap-2.5 no-underline">
                    <span
                        aria-hidden="true"
                        className="blink-dot h-2 w-2 rounded-full bg-accent shadow-[0_0_9px_rgba(63,125,90,0.7)]"
                    />
                    <span className="font-term text-base font-bold tracking-[-0.01em] text-ink">
                        wazfahmi<span className="text-accent">.</span>
                    </span>
                </Link>

                <span className="hidden rounded-[5px] border border-line px-[7px] py-[3px] font-mono text-[10px] tracking-[0.16em] text-muted-3 sm:inline">
                    {SITE_VERSION}
                </span>

                {/* Terminal-icon dropdown toggle — below the 860px breakpoint only */}
                <button
                    type="button"
                    onClick={() => setIsMobileMenuOpen((open) => !open)}
                    aria-label={t("nav.toggleMenu")}
                    aria-expanded={isMobileMenuOpen}
                    aria-controls="primary-navigation"
                    className="ml-auto inline-flex h-[34px] w-[38px] items-center justify-center rounded-[7px] border border-line-strong text-ink transition-colors hover:bg-band nav:hidden"
                >
                    <Terminal className="h-[13px] w-[13px]" />
                </button>

                {/* Desktop links */}
                <nav
                    aria-label="Primary"
                    className="ml-auto hidden items-center gap-[26px] font-mono text-[13px] tracking-[0.02em] nav:flex"
                >
                    {navLinks.map(({ hash, labelKey }) => (
                        <Link
                            key={hash}
                            to="/"
                            hash={hash}
                            className="group/nav text-muted no-underline transition-colors hover:text-ink"
                        >
                            <span className="text-accent transition-colors group-hover/nav:text-ink">/</span>
                            {t(labelKey).toLowerCase()}
                        </Link>
                    ))}

                    <Link
                        to="/"
                        hash="contact-me"
                        className="inline-flex items-center gap-2 rounded-[7px] bg-ink px-4 py-[9px] font-mono text-xs font-medium tracking-[0.04em] text-paper no-underline transition-colors hover:bg-body"
                    >
                        <ChevronRight className="h-[11px] w-[11px] text-accent-light" />
                        {t("nav.startProject")}
                    </Link>
                </nav>

                {/* Dropdown panel, rendered inside the sticky header so it hangs
                    directly off the bottom border like the prototype. */}
                <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
            </div>
        </header>
    );
}
