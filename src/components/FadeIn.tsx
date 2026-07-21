import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "~/lib/utils";
import { useIntroReady } from "~/components/IntroOverlay";

/**
 * The single shared reveal primitive for the site.
 *
 * Motion spec:
 *  - start `opacity:0; translateY(18px)`, settle to `opacity:1; translateY(0)`
 *  - 600ms `cubic-bezier(.16,1,.3,1)`, fires once at ~12% in view
 *  - only `transform` / `opacity` are animated, and the observer is dropped
 *    the moment an element has revealed
 *
 * SSR / no-JS safety: the server (and the very first client render) always
 * emit the *visible* state, so crawlers and JS-less visitors get real content
 * instead of a page full of `opacity:0`. The hidden state is applied on the
 * client in a layout effect — before the browser paints — so there is no flash.
 */

/** Siblings reveal 70ms apart, capped so a long list never crawls in. */
export const STAGGER_STEP = 70;
export const STAGGER_CAP = 420;
export const stagger = (index: number) =>
    Math.min(Math.max(index, 0) * STAGGER_STEP, STAGGER_CAP);

const REVEAL_EASING = "cubic-bezier(.16,1,.3,1)";
const REVEAL_DURATION = 600;
const REVEAL_DISTANCE = 18;

/** `useLayoutEffect` warns during SSR; fall back to `useEffect` on the server. */
const useIsomorphicLayoutEffect =
    typeof window !== "undefined" ? useLayoutEffect : useEffect;

const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

interface FadeInProps {
    children: React.ReactNode;
    className?: string;
    /** Explicit delay in ms. Ignored when `index` is given. */
    delay?: number;
    /** Sibling position — turns into a `stagger()` delay (70ms step, 420ms cap). */
    index?: number;
    direction?: "up" | "down" | "left" | "right";
    /** Reveal on mount instead of on scroll — for above-the-fold content. */
    onMount?: boolean;
    triggerOnce?: boolean;
    threshold?: number;
    as?: "div" | "li" | "section" | "article";
}

const offsetFor = (direction: FadeInProps["direction"]) => {
    switch (direction) {
        case "down":
            return `translate3d(0, -${REVEAL_DISTANCE}px, 0)`;
        case "left":
            return `translate3d(${REVEAL_DISTANCE}px, 0, 0)`;
        case "right":
            return `translate3d(-${REVEAL_DISTANCE}px, 0, 0)`;
        case "up":
        default:
            return `translate3d(0, ${REVEAL_DISTANCE}px, 0)`;
    }
};

const FadeIn: React.FC<FadeInProps> = ({
    children,
    className,
    delay = 0,
    index,
    direction = "up",
    onMount = false,
    triggerOnce = true,
    threshold = 0.12,
    as: Tag = "div",
}) => {
    // `armed` = the hidden state has been applied on the client. Until then we
    // render exactly what the server rendered: fully visible, untransformed.
    const [armed, setArmed] = useState(false);
    const [revealed, setRevealed] = useState(false);
    const domRef = useRef<HTMLDivElement>(null);
    // The first-load overlay owns the entrance: hold every reveal (mount *and*
    // scroll) until it has faded, so nothing animates in behind the sheet and
    // is already finished by the time the page is visible.
    const introReady = useIntroReady();

    const revealDelay = index === undefined ? delay : stagger(index);

    useIsomorphicLayoutEffect(() => {
        // Reduced motion: never hide anything, never observe anything.
        if (prefersReducedMotion()) return;
        if (typeof IntersectionObserver === "undefined") return;
        setArmed(true);
    }, []);

    useEffect(() => {
        if (!armed || revealed || !introReady) return;

        if (onMount) {
            // Above the fold: reveal on the next frame so the transition runs.
            const raf = window.requestAnimationFrame(() => setRevealed(true));
            return () => window.cancelAnimationFrame(raf);
        }

        const node = domRef.current;
        if (!node) return;

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        setRevealed(true);
                        if (triggerOnce) observer.unobserve(entry.target);
                    } else if (!triggerOnce) {
                        setRevealed(false);
                    }
                }
            },
            { threshold, rootMargin: "0px 0px -6% 0px" },
        );

        observer.observe(node);
        // StrictMode double-mounts in dev — disconnect is idempotent.
        return () => observer.disconnect();
    }, [armed, revealed, introReady, onMount, triggerOnce, threshold]);

    const hidden = armed && !revealed;

    // The hidden state is applied with `transition: none` — the server already
    // painted this content visible, and we must not animate it *out* first.
    // The transition is introduced together with the revealed values, which is
    // what CSS uses to decide the animation (after-change style).
    const style: React.CSSProperties = armed
        ? hidden
            ? {
                  opacity: 0,
                  transform: offsetFor(direction),
                  transition: "none",
                  willChange: "opacity, transform",
              }
            : {
                  opacity: 1,
                  transform: "translate3d(0, 0, 0)",
                  transition: `opacity ${REVEAL_DURATION}ms ${REVEAL_EASING} ${revealDelay}ms, transform ${REVEAL_DURATION}ms ${REVEAL_EASING} ${revealDelay}ms`,
              }
        : {};

    return (
        <Tag
            ref={domRef as React.RefObject<HTMLDivElement & HTMLLIElement>}
            className={cn(className)}
            style={style}
        >
            {children}
        </Tag>
    );
};

export default FadeIn;
