import React from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { X } from "lucide-react";
import { cn } from "~/lib/utils";
import { useLanguage } from "~/context/LanguageContext";
import { LanguageToggle } from "./ToggleButtons";
import { getTranslation } from "~/lib/translations";
import AsciiFrame from "./AsciiFrame";

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
}

const navLinks = [
    { to: "/", labelKey: "nav.home" },
    { to: "/about", labelKey: "nav.about" },
    { to: "/projects", labelKey: "nav.projects" },
    { to: "/blog", labelKey: "nav.blog" },
    { to: "/uses", labelKey: "nav.uses" },
] as const;

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
    const location = useLocation();
    const { language } = useLanguage();

    const t = (key: string) => getTranslation(language, key as any);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] lg:hidden">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-background/80 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Menu Panel */}
            <div className="absolute right-0 top-0 h-full w-[85vw] max-w-sm bg-background border-l border-border shadow-2xl">
                <div className="flex flex-col h-full p-6">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-8">
                        <Link to="/" onClick={onClose} className="group/logo">
                            <div className="font-press-start text-xl tracking-tighter hover:scale-105 transition-transform duration-[250ms] flex items-center">
                                <span className="text-foreground">{"<"}</span>
                                <span className="text-pink-500 group-hover/logo:text-pink-400 group-active/logo:text-pink-400">FWZ</span>
                                <span className="text-foreground">{"/>"}</span>
                            </div>
                        </Link>
                        <button
                            onClick={onClose}
                            aria-label="Close navigation menu"
                            className="p-2 bg-foreground text-background hover:bg-pink-500 hover:text-white active:bg-pink-500 active:text-white transition-all duration-[250ms] hover-glitch"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Navigation Links */}
                    <nav className="flex-1">
                        <AsciiFrame title="NAV_MENU">
                            <div className="p-4 space-y-2">
                                {navLinks.map(({ to, labelKey }) => (
                                    <Link
                                        key={to}
                                        to={to}
                                        onClick={onClose}
                                        className={cn(
                                            "block py-3 px-4 font-press-start text-[10px] tracking-tight transition-all duration-[250ms] hover:text-pink-500 hover:bg-pink-500/5 active:text-pink-500 active:bg-pink-500/5",
                                            location.pathname === to
                                                ? "text-pink-500 bg-pink-500/10 border-l-2 border-pink-500"
                                                : "text-foreground"
                                        )}
                                    >
                                        <span className="mr-2">{">>"}</span>
                                        {t(labelKey).toUpperCase()}
                                    </Link>
                                ))}
                            </div>
                        </AsciiFrame>
                    </nav>

                    {/* Toggles Section */}
                    <div className="mt-6">
                        <AsciiFrame title="SETTINGS">
                            <div className="p-4">
                                <div className="flex items-center justify-between">
                                    <span className="font-mono text-[10px] text-muted-foreground uppercase">
                                        {t("toggle.language")}
                                    </span>
                                    <LanguageToggle variant="text" />
                                </div>
                            </div>
                        </AsciiFrame>
                    </div>

                    {/* CTA Button */}
                    <div className="mt-6">
                        <Link
                            to="/"
                            hash="contact-me"
                            onClick={onClose}
                            className="group/btn w-full flex items-center justify-center px-6 py-4 font-press-start text-[10px] bg-foreground text-background hover:bg-pink-500 hover:text-white active:bg-pink-500 active:text-white transition-all duration-[250ms] hover-glitch"
                        >
                            <span className="mr-2 group-hover/btn:translate-x-1 group-active/btn:translate-x-1 transition-transform inline-block">{">>"}</span>
                            {t("nav.letsTalk")}
                        </Link>
                    </div>

                    {/* Footer Info */}
                    <div className="mt-6 text-center">
                        <p className="font-mono text-[8px] text-muted-foreground/40">
                            [ MOBILE_INTERFACE_v1.0 ]
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
