import React, { useEffect, useState } from "react";
import { Button } from "./ui/button";
import FadeIn from "./FadeIn";
import { Link } from "@tanstack/react-router";
import { cn } from "~/lib/utils";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";

const names = ["FWZ", "FAWWAZ", "FAHMI", "WAZIE", "FWZFHMY"];

export default function Hero() {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

    const [isScrolled, setIsScrolled] = useState(false);
    const [currentNameIndex, setCurrentNameIndex] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const currentName = names[currentNameIndex];
        const typeSpeed = isDeleting ? 50 : 100;
        const pauseTime = 2000;

        const timeout = setTimeout(() => {
            if (!isDeleting) {
                // Typing
                if (displayText.length < currentName.length) {
                    setDisplayText(currentName.slice(0, displayText.length + 1));
                } else {
                    // Finished typing, pause then start deleting
                    setTimeout(() => setIsDeleting(true), pauseTime);
                }
            } else {
                // Deleting
                if (displayText.length > 0) {
                    setDisplayText(displayText.slice(0, -1));
                } else {
                    // Finished deleting, move to next name
                    setIsDeleting(false);
                    setCurrentNameIndex((prev) => (prev + 1) % names.length);
                }
            }
        }, typeSpeed);

        return () => clearTimeout(timeout);
    }, [displayText, isDeleting, currentNameIndex]);

    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
            {/* Background Cyber-Grid */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
            </div>

            {/* ASCII Decorative Corners */}
            <div className="absolute top-32 left-8 font-press-start text-pink-500/40 select-none animate-pulse hidden lg:block text-[8px] leading-relaxed">
                {`╔═══════════════`}
                <br />
                {`║ [ SYSRUN.v4 ]`}
            </div>
            <div className="absolute bottom-12 right-8 font-press-start text-pink-500/40 select-none animate-pulse hidden lg:block text-[8px] leading-relaxed text-right">
                {`              ║`}
                <br />
                {`══════════════╝`}
            </div>

            <div className="container relative z-10 px-6 mx-auto text-center">
                <FadeIn>
                    <div className="inline-block px-4 py-1 mb-8 border border-green-500/30 rounded-full bg-green-500/5 backdrop-blur-sm">
                        <span className="font-press-start text-[9px] text-green-500 animate-pulse tracking-tight flex items-center gap-2">
                            <span className="w-2 h-2 bg-green-500 rounded-full" />
                            {t("hero.available")}
                        </span>
                    </div>
                </FadeIn>

                <FadeIn delay={200}>
                    <h1 className="relative text-4xl md:text-6xl lg:text-8xl tracking-tighter text-foreground mb-6">
                        <span className="relative inline-block hover:scale-105 transition-transform duration-500">
                            {"<"}
                            <span className="text-pink-500">{displayText}</span>
                            <span className="animate-blink text-white">|</span>
                            <span className="text-pink-500">{" />"}</span>
                        </span>
                    </h1>
                </FadeIn>

                <FadeIn delay={400}>
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-xl md:text-2xl lg:text-3xl text-muted-foreground leading-tight">
                            {t("hero.tagline1")} <span className="text-foreground">{t("hero.tagline2")}</span> &
                            <br />
                            {t("hero.tagline3")} <span className="text-pink-500">{t("hero.tagline4")}</span>.
                        </h2>
                    </div>
                </FadeIn>

                <FadeIn delay={600} className="mt-12">
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Button
                            size="lg"
                            variant="ascii"
                            className="group/btn h-14 px-8 min-w-[200px] bg-foreground text-background hover:bg-pink-500 hover:text-white active:bg-pink-500 active:text-white transition-all duration-[250ms] hover-glitch rounded-none"
                            asChild
                        >
                            <Link to="/projects">
                                <span className="mr-2 group-hover/btn:translate-x-1 group-active/btn:translate-x-1 transition-transform inline-block">{">>"}</span>
                                {t("hero.viewProjects")}
                            </Link>
                        </Button>

                        <Link
                            to="/"
                            hash="contact-me"
                            className="group/btn h-14 px-8 min-w-[200px] inline-flex items-center justify-center font-press-start text-[10px] bg-foreground text-background hover:bg-pink-500 hover:text-white active:bg-pink-500 active:text-white transition-all duration-[250ms] uppercase hover-glitch"
                        >
                            <span className="mr-2 group-hover/btn:translate-x-1 group-active/btn:translate-x-1 transition-transform inline-block">{">>"}</span>
                            {t("hero.contactMe")}
                        </Link>
                    </div>
                </FadeIn>
            </div>

            {/* Scroll indicator */}
            <div className={cn(
                "fixed bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity duration-500",
                isScrolled ? "opacity-0" : "opacity-40"
            )}>
                <span className="font-press-start text-[8px] animate-bounce">v</span>
                <span className="font-mono text-[10px] tracking-widest uppercase">{t("hero.scroll")}</span>
            </div>
        </section>
    );
}
