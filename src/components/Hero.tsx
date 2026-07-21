import React, { useEffect, useRef } from "react";
import FadeIn from "./FadeIn";
import { Link } from "@tanstack/react-router";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";

/** Dot grid geometry, straight from the design spec. */
const GAP = 26;
const RADIUS = 160;
const IDLE = -9999;

/**
 * The signature hero interaction: a field of paper-grey dots that swell and
 * turn green near the cursor. The tracked point eases toward the real pointer
 * at 0.06/frame, which reads as a fluid ~500ms trailing follow.
 *
 * All canvas work lives in an effect — this renders on the server too, where
 * `window` and `document` do not exist.
 */
function HeroDotField() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        let width = 0;
        let height = 0;
        let cols = 0;
        let rows = 0;
        let rafId = 0;

        const mouse = { x: IDLE, y: IDLE, tx: IDLE, ty: IDLE };

        const paint = () => {
            ctx.clearRect(0, 0, width, height);
            for (let i = 0; i < cols; i++) {
                for (let j = 0; j < rows; j++) {
                    const x = i * GAP;
                    const y = j * GAP;
                    const dx = x - mouse.x;
                    const dy = y - mouse.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    const t = Math.max(0, 1 - dist / RADIUS);
                    const e = t * t * (3 - 2 * t); // smoothstep on proximity
                    const rad = 0.9 + e * 3.6;
                    // paper grey rgb(211,206,193) -> accent green rgb(63,125,90)
                    const cr = Math.round(211 - e * (211 - 63));
                    const cg = Math.round(206 - e * (206 - 125));
                    const cb = Math.round(193 - e * (193 - 90));
                    const alpha = 0.3 + e * 0.55;
                    ctx.beginPath();
                    ctx.fillStyle = `rgba(${cr},${cg},${cb},${alpha})`;
                    ctx.arc(x, y, rad, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        };

        const resize = () => {
            const rect = canvas.getBoundingClientRect();
            width = rect.width;
            height = rect.height;
            if (!width || !height) return;
            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            cols = Math.ceil(width / GAP) + 1;
            rows = Math.ceil(height / GAP) + 1;
            // Keep the idle field visible while the animation loop is off.
            if (reduceMotion) paint();
        };

        const draw = () => {
            mouse.x += (mouse.tx - mouse.x) * 0.06;
            mouse.y += (mouse.ty - mouse.y) * 0.06;
            paint();
            rafId = window.requestAnimationFrame(draw);
        };

        const onMove = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            mouse.tx = e.clientX - rect.left;
            mouse.ty = e.clientY - rect.top;
        };
        const onLeave = () => {
            mouse.tx = IDLE;
            mouse.ty = IDLE;
        };

        resize();
        window.addEventListener("resize", resize);

        if (!reduceMotion) {
            draw();
            window.addEventListener("mousemove", onMove, { passive: true });
            window.addEventListener("mouseout", onLeave, { passive: true });
        }

        // React StrictMode double-mounts in dev: without this the first loop
        // would keep running forever alongside the second one.
        return () => {
            window.cancelAnimationFrame(rafId);
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mouseout", onLeave);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full"
            style={{
                WebkitMaskImage: "linear-gradient(to bottom, #000, transparent 86%)",
                maskImage: "linear-gradient(to bottom, #000, transparent 86%)",
            }}
        />
    );
}

/** The fake shell session in the hero's terminal card. */
function TerminalCard() {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

    return (
        <div className="relative">
            <span aria-hidden="true" className="absolute -left-3.5 -top-3.5 font-term text-base text-[#c3bdae]">
                +
            </span>
            <span aria-hidden="true" className="absolute -bottom-3.5 -right-3.5 font-term text-base text-[#c3bdae]">
                +
            </span>

            <div className="overflow-hidden rounded-xl border border-line-strong bg-terminal shadow-[0_40px_80px_-48px_rgba(0,0,0,0.6)]">
                <div className="flex items-center gap-2 border-b border-terminal-line bg-terminal-bar px-4 py-[11px]">
                    <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#3a3b2e]" />
                    <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#3a3b2e]" />
                    <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#3a3b2e]" />
                    <span className="ml-2 font-mono text-[11px] tracking-[0.06em] text-[#7c7d6c]">
                        {t("terminal.title")}
                    </span>
                </div>

                <div className="px-[22px] pt-[22px] pb-[26px] font-term text-[13px] leading-[2]">
                    <div>
                        <span className="text-term-prompt">$</span>{" "}
                        <span className="text-term-cmd">whoami</span>
                    </div>
                    <div className="text-term-out">{t("terminal.whoamiOut")}</div>

                    <div className="mt-1.5">
                        <span className="text-term-prompt">$</span>{" "}
                        <span className="text-term-cmd">ls ./stack</span>
                    </div>
                    <div className="text-[#c9caa8]">{t("terminal.stackOut")}</div>

                    <div className="mt-1.5">
                        <span className="text-term-prompt">$</span>{" "}
                        <span className="text-term-cmd">deploy --to production</span>
                    </div>
                    <div className="text-term-out">
                        [<span className="text-term-prompt">██████████</span>] 100%
                    </div>
                    <div className="text-term-prompt">{t("terminal.shipped")}</div>

                    <div className="mt-1.5 text-term-cmd">
                        <span className="text-term-prompt">$</span>{" "}
                        <span
                            aria-hidden="true"
                            className="blink-caret inline-block h-4 w-[9px] -mb-[3px] bg-term-prompt"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function Hero() {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

    const stats = [
        { value: t("hero.stat1Value"), label: t("hero.stat1Label") },
        { value: t("hero.stat2Value"), label: t("hero.stat2Label") },
        { value: t("hero.stat3Value"), label: t("hero.stat3Label") },
    ];

    return (
        <section className="relative overflow-hidden px-[22px] pt-[52px] pb-10 nav:px-10 nav:pt-[78px] nav:pb-16">
            <HeroDotField />

            <div className="relative mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-14 nav:grid-cols-[1.05fr_0.95fr]">
                <div className="min-w-0">
                    <FadeIn onMount index={0}>
                        <div className="inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-[#e8e4da] px-[13px] py-1.5">
                            <span
                                aria-hidden="true"
                                className="h-[7px] w-[7px] rounded-full bg-accent shadow-[0_0_8px_rgba(63,125,90,0.6)]"
                            />
                            <span className="font-mono text-[11px] tracking-[0.14em] text-body-soft">
                                {t("hero.available")}
                            </span>
                        </div>
                    </FadeIn>

                    <FadeIn onMount index={1}>
                        <p className="mt-[30px] font-mono text-xs tracking-[0.14em] text-accent">
                            {t("hero.eyebrow")}
                        </p>
                    </FadeIn>

                    <FadeIn onMount index={2}>
                        <h1
                            className="mt-3.5 max-w-[900px] font-display text-[44px] font-semibold leading-[1.02] tracking-[-0.025em] text-ink nav:text-[84px]"
                            style={{ textWrap: "balance" } as React.CSSProperties}
                        >
                            {t("hero.headlineLead")}{" "}
                            <span className="underline decoration-accent decoration-[3px] underline-offset-[9px]">
                                {t("hero.headlineAccent")}
                            </span>
                        </h1>
                    </FadeIn>

                    <FadeIn onMount index={3}>
                        <p className="mt-[30px] max-w-[600px] font-mono text-base leading-[1.75] text-body-soft">
                            {t("hero.intro")}
                        </p>
                    </FadeIn>

                    <FadeIn onMount index={4}>
                        <div className="mt-[38px] flex flex-wrap gap-3.5">
                            <Link
                                to="/projects"
                                className="inline-flex items-center gap-2 rounded-[7px] bg-ink px-[26px] py-[15px] font-mono text-[13px] font-semibold tracking-[0.06em] text-paper no-underline transition-colors hover:bg-body"
                            >
                                {">> "}
                                {t("hero.viewWork")}
                            </Link>
                            <Link
                                to="/"
                                hash="contact-me"
                                className="inline-flex items-center gap-2 rounded-[7px] border border-ink px-[26px] py-[15px] font-mono text-[13px] tracking-[0.06em] text-ink no-underline transition-colors hover:bg-band"
                            >
                                {">> "}
                                {t("hero.startProject")}
                            </Link>
                        </div>
                    </FadeIn>
                </div>

                <FadeIn onMount index={5} className="min-w-0">
                    <TerminalCard />
                </FadeIn>
            </div>

            <div className="relative mx-auto max-w-[1120px]">
                <FadeIn onMount index={6}>
                    <dl className="mt-16 flex flex-wrap gap-14 border-t border-line pt-8">
                        {stats.map((stat) => (
                            <div key={stat.label}>
                                <dd className="font-display text-[40px] font-bold tracking-[-0.02em] text-ink">
                                    {stat.value}
                                </dd>
                                <dt className="mt-1 font-mono text-[11px] tracking-[0.12em] text-muted-2">
                                    {stat.label}
                                </dt>
                            </div>
                        ))}
                    </dl>
                </FadeIn>
            </div>
        </section>
    );
}
