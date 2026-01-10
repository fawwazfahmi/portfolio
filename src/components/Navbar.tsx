import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState, useRef } from "react";
import { Menu, ArrowUp } from "lucide-react";
import { cn } from "~/lib/utils";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";
import { LanguageToggle } from "./ToggleButtons";
import MobileMenu from "./MobileMenu";

const navLinks = [
    { to: "/", labelKey: "nav.home" },
    { to: "/about", labelKey: "nav.about" },
    { to: "/projects", labelKey: "nav.projects" },
    { to: "/blog", labelKey: "nav.blog" },
    { to: "/uses", labelKey: "nav.uses" },
] as const;

export default function Navbar() {
    const [isSidebar, setIsSidebar] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    const ticking = useRef(false);
    const { language } = useLanguage();

    const t = (key: string) => getTranslation(language, key as any);

    useEffect(() => {
        const handleScroll = () => {
            if (!ticking.current) {
                window.requestAnimationFrame(() => {
                    const currentScrollY = window.scrollY;

                    // Become sidebar when scrolled past threshold
                    if (currentScrollY > 150) {
                        setIsSidebar(true);
                    }
                    // Only become navbar when at the top
                    else if (currentScrollY <= 50) {
                        setIsSidebar(false);
                    }

                    ticking.current = false;
                });
                ticking.current = true;
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            {/* Top Navbar - hidden when sidebar */}
            <nav
                className={cn(
                    "fixed top-0 left-0 w-full z-50 py-10 px-0 transition-all duration-500 ease-in-out",
                    isSidebar && "opacity-0 -translate-y-full pointer-events-none"
                )}
            >
                <div className="w-full flex justify-between items-center relative group px-6 lg:px-12">
                    {/* Logo Area */}
                    <Link to="/" className="group/logo flex items-center gap-2 z-10">
                        <div className="font-press-start text-2xl tracking-tighter hover:scale-105 transition-transform duration-[250ms] flex items-center">
                            <span className="text-foreground">{"<"}</span>
                            <span className="text-pink-500 group-hover/logo:text-pink-400 group-active/logo:text-pink-400">{"FWZ"}</span>
                            <span className="text-foreground">{"/>"}</span>
                        </div>
                    </Link>

                    {/* Main Nav Frame - Desktop only */}
                    <div className="absolute left-1/2 -translate-x-1/2 hidden lg:flex flex-col transition-all duration-[250ms]">
                        {/* Top Bar */}
                        <div className="flex items-center -mb-px">
                            <span className="font-mono text-[10px] text-foreground/40">╔</span>
                            <div className="flex-grow border-t border-foreground/30 h-px" />
                            <span className="font-press-start text-[7px] text-foreground/40 px-3 uppercase tracking-[0.25em]">Nav_v5.0</span>
                            <div className="w-12 border-t border-foreground/30 h-px" />
                            <span className="font-mono text-[10px] text-foreground/40">╗</span>
                        </div>

                        {/* Links Container */}
                        <div className="hidden lg:flex items-center gap-3 px-8 py-3 bg-background/95 backdrop-blur-sm border-x border-foreground/30 transition-all shadow-2xl">
                            {navLinks.map(({ to, labelKey }) => (
                                <Link
                                    key={to}
                                    to={to}
                                    className={cn(
                                        "font-press-start text-[9px] sm:text-[10px] tracking-tight transition-all duration-[250ms] px-4 py-2 hover:text-pink-500 active:text-pink-500 relative group/link",
                                        location.pathname === to ? "text-pink-500" : "text-foreground"
                                    )}
                                >
                                    {t(labelKey).toUpperCase()}
                                    {location.pathname === to && (
                                        <span className="absolute -bottom-1 left-2 right-2 h-[2px] bg-pink-500" />
                                    )}
                                </Link>
                            ))}
                        </div>

                        {/* Bottom Bar */}
                        <div className="flex items-center -mt-px">
                            <span className="font-mono text-[10px] text-foreground/40">╚</span>
                            <div className="flex-grow border-b border-foreground/30 h-px" />
                            <div className="flex px-2 gap-1.5">
                                <div className="w-1.5 h-1.5 bg-pink-500/20 rounded-full" />
                                <div className="w-1.5 h-1.5 bg-pink-500/40 rounded-full" />
                                <div className="w-1.5 h-1.5 bg-pink-500/60 rounded-full" />
                            </div>
                            <span className="font-mono text-[10px] text-foreground/40">╝</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 z-10">
                        {/* Toggles - Desktop */}
                        <div className="hidden lg:flex items-center gap-2">
                            <LanguageToggle variant="icon" />
                        </div>

                        <Link
                            to="/"
                            hash="contact-me"
                            className="group/btn hidden lg:inline-flex items-center px-6 py-2.5 font-press-start text-[9px] bg-foreground text-background hover:bg-pink-500 hover:text-white active:bg-pink-500 active:text-white transition-all duration-[250ms] active:scale-95 hover-glitch"
                        >
                            <span className="mr-2 group-hover/btn:translate-x-1 group-active/btn:translate-x-1 transition-transform inline-block">{">>"}</span>
                            {t("nav.letsTalk")}
                        </Link>

                        {/* Hamburger Menu - Mobile */}
                        <button
                            onClick={() => setIsMobileMenuOpen(true)}
                            aria-label="Open navigation menu"
                            aria-expanded={isMobileMenuOpen}
                            className="lg:hidden p-2 bg-foreground text-background hover:bg-pink-500 hover:text-white active:bg-pink-500 active:text-white transition-all duration-[250ms] hover-glitch"
                        >
                            <Menu className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

            {/* Mobile Floating Buttons - shown when scrolled on mobile */}
            <div
                className={cn(
                    "fixed bottom-6 right-6 z-50 flex flex-col gap-3 lg:hidden transition-all duration-500 ease-in-out",
                    isSidebar ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
                )}
            >
                {/* Scroll to Top */}
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    aria-label="Scroll to top"
                    className="p-3 bg-background border border-foreground/20 text-foreground hover:bg-pink-500 hover:text-white hover:border-pink-500 active:bg-pink-500 active:text-white active:border-pink-500 transition-all duration-[250ms] active:scale-95 shadow-lg"
                >
                    <ArrowUp className="w-5 h-5" />
                </button>

                {/* Menu Button */}
                <button
                    onClick={() => setIsMobileMenuOpen(true)}
                    aria-label="Open navigation menu"
                    aria-expanded={isMobileMenuOpen}
                    className="p-3 bg-foreground text-background hover:bg-pink-500 hover:text-white active:bg-pink-500 active:text-white transition-all duration-[250ms] active:scale-95 shadow-lg hover-glitch"
                >
                    <Menu className="w-5 h-5" />
                </button>
            </div>

            {/* Right Sidebar - Desktop only, shown when scrolled */}
            <aside
                className={cn(
                    "fixed right-0 top-1/2 -translate-y-1/2 z-50 transition-all duration-500 ease-in-out hidden lg:block",
                    isSidebar ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"
                )}
            >
                <div className="flex flex-row">
                    {/* Left Bar */}
                    <div className="flex flex-col items-center -mr-px">
                        <span className="font-mono text-[10px] text-foreground/40">╔</span>
                        <div className="flex-grow border-l border-foreground/30 w-px" />
                        <span className="font-mono text-[10px] text-foreground/40">╚</span>
                    </div>

                    {/* Links Container */}
                    <div className="flex flex-col items-center gap-3 px-4 py-6 bg-background/95 backdrop-blur-sm border-y border-foreground/30 shadow-2xl">
                        {/* Logo */}
                        <Link to="/" className="group/logo mb-2">
                            <div className="font-press-start text-sm tracking-tighter hover:scale-105 transition-transform duration-[250ms] flex items-center">
                                <span className="text-foreground">{"<"}</span>
                                <span className="text-pink-500 group-hover/logo:text-pink-400 group-active/logo:text-pink-400">{"FWZ"}</span>
                                <span className="text-foreground">{"/>"}</span>
                            </div>
                        </Link>

                        {/* Horizontal Links */}
                        {navLinks.map(({ to, labelKey }) => (
                            <Link
                                key={to}
                                to={to}
                                className={cn(
                                    "font-press-start text-[8px] tracking-tight transition-all duration-[250ms] px-3 py-2 hover:text-pink-500 active:text-pink-500 relative group/link",
                                    location.pathname === to ? "text-pink-500" : "text-foreground"
                                )}
                            >
                                {t(labelKey).toUpperCase()}
                                {location.pathname === to && (
                                    <span className="absolute -bottom-0.5 left-2 right-2 h-[2px] bg-pink-500" />
                                )}
                            </Link>
                        ))}

                        {/* Toggles */}
                        <div className="flex items-center gap-1 mt-2 pt-2 border-t border-foreground/10">
                            <LanguageToggle variant="compact" />
                        </div>

                        {/* Scroll to Top Button */}
                        <button
                            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                            aria-label="Scroll to top"
                            className="mt-2 p-2 bg-foreground text-background hover:bg-pink-500 hover:text-white active:bg-pink-500 active:text-white transition-all duration-[250ms] active:scale-95 hover-glitch"
                        >
                            <span className="font-press-start text-[10px]">↑</span>
                        </button>
                    </div>

                    {/* Right Bar */}
                    <div className="flex flex-col items-center -ml-px">
                        <span className="font-mono text-[10px] text-foreground/40">╗</span>
                        <div className="flex-grow border-r border-foreground/30 w-px" />
                        <div className="flex flex-col py-2 gap-1.5">
                            <div className="w-1.5 h-1.5 bg-pink-500/20 rounded-full" />
                            <div className="w-1.5 h-1.5 bg-pink-500/40 rounded-full" />
                            <div className="w-1.5 h-1.5 bg-pink-500/60 rounded-full" />
                        </div>
                        <span className="font-mono text-[10px] text-foreground/40">╝</span>
                    </div>
                </div>
            </aside>
        </>
    );
}
