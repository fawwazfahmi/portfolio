import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronRight, Terminal } from "lucide-react";
import { cn } from "~/lib/utils";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";
import { LanguageToggle } from "./ToggleButtons";
import MobileMenu from "./MobileMenu";

export const navLinks = [
    { to: "/about", labelKey: "nav.about" },
    { to: "/projects", labelKey: "nav.projects" },
    { to: "/blog", labelKey: "nav.blog" },
    { to: "/uses", labelKey: "nav.uses" },
] as const;

/** Bumped whenever the site design ships a new major revision. */
const SITE_VERSION = "v67.0";

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    const { language } = useLanguage();

    const t = (key: string) => getTranslation(language, key as any);

    // Close the dropdown on navigation so it never lingers over the new page.
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location.pathname]);

    return (
        <header className="sticky top-0 z-40 border-b border-line bg-paper/92 backdrop-blur-[8px]">
            <div className="relative mx-auto flex max-w-[1120px] items-center gap-4 px-[22px] py-[13px] nav:px-10">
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
                    {navLinks.map(({ to, labelKey }) => {
                        const isActive = location.pathname === to;
                        return (
                            <Link
                                key={to}
                                to={to}
                                className={cn(
                                    "group/nav no-underline transition-colors hover:text-ink",
                                    isActive ? "text-ink" : "text-muted",
                                )}
                                aria-current={isActive ? "page" : undefined}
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
