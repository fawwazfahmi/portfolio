import * as React from "react";

/**
 * First-load intro overlay.
 *
 * A cream (`paper`) sheet layered *on top of* the already-rendered page while a
 * terminal-style wordmark types itself in and back out:
 *
 *   1. ~520ms  green status dot only, blinking (same treatment as the nav logo)
 *   2. the letter `w` zooms in  (scale .25 -> 1, 550ms cubic-bezier(.16,1,.3,1))
 *   3. ~640ms later the rest of `azfahmi.` types at ~95ms/char behind a green
 *      playhead block; the final period is green
 *   4. hold ~1300ms
 *   5. backspace at ~72ms/char down to dot + playhead, hold ~950ms
 *   6. freeze the blinks, fade the whole overlay out over ~450ms, unmount, and
 *      release the page's entrance reveal (see `introGate` below)
 *
 * SSR: the markup is server-rendered *alongside* the real page, never instead
 * of it, so crawlers and JS-less visitors still get full content. A `<noscript>`
 * rule hides the sheet entirely when JS is off, otherwise it would sit there
 * forever. The first client render is byte-identical to the server render
 * (dot only) — everything after that is driven from effects.
 */

/* -------------------------------------------------------------------------- */
/* Intro gate — lets the page's scroll/mount reveals wait for the overlay.     */
/* -------------------------------------------------------------------------- */

let introComplete = false;
let listeners = new Set<() => void>();
let watchdog: ReturnType<typeof setTimeout> | null = null;

/** True once the intro has finished (or was never going to run). */
export const isIntroComplete = () => introComplete;

export function completeIntro() {
    if (introComplete) return;
    introComplete = true;
    if (watchdog) {
        clearTimeout(watchdog);
        watchdog = null;
    }
    for (const listener of Array.from(listeners)) listener();
    listeners.clear();
}

export function subscribeIntro(listener: () => void) {
    if (introComplete) {
        listener();
        return () => {};
    }
    listeners.add(listener);
    // Safety net: if the overlay somehow never finishes (an error, a torn-down
    // tree), the page must not stay hidden. Armed once, on the first subscriber.
    if (watchdog === null && typeof window !== "undefined") {
        watchdog = setTimeout(completeIntro, 8000);
    }
    return () => {
        listeners.delete(listener);
    };
}

/**
 * `true` once the intro is done. Server and first client render both return
 * `false`-safe values that never change what is painted, only when reveals run.
 */
export function useIntroReady() {
    const [ready, setReady] = React.useState(false);
    React.useEffect(() => {
        if (introComplete) {
            setReady(true);
            return;
        }
        return subscribeIntro(() => setReady(true));
    }, []);
    return ready || introComplete;
}

/* -------------------------------------------------------------------------- */
/* Timings                                                                     */
/* -------------------------------------------------------------------------- */

const WORD = "wazfahmi.";
const DOT_ONLY = 520; // step 1 — dot alone
const ZOOM_MS = 550; // step 2 — `w` zoom-in
const TYPE_DELAY = 640; // step 3 — gap between the zoom starting and typing
const TYPE_MS = 95; // per character
const HOLD_MS = 1300; // step 4
const BACK_MS = 72; // step 5 — per character
const TAIL_MS = 950; // step 5 — hold on dot + playhead
const FADE_MS = 450; // step 6
const REDUCED_HOLD = 900; // reduced-motion short path
const BLINK_MS = 1600; // must match `.blink-dot` in app.css

const EASE = "cubic-bezier(.16,1,.3,1)";

/** How far into its 1.6s blink cycle the status dot currently is, in ms. */
function dotBlinkPhase(dot: HTMLElement | null) {
    if (!dot || typeof dot.getAnimations !== "function") return 0;
    const running = dot.getAnimations().find((a) => typeof a.currentTime === "number");
    return running ? (Number(running.currentTime) % BLINK_MS) : 0;
}

/* -------------------------------------------------------------------------- */

export default function IntroOverlay() {
    // Module-level (not sessionStorage): the intro is a *first load* moment, so
    // it should replay on a hard reload but never on a client-side navigation
    // within the session. A module flag is exactly that lifetime, and it also
    // keeps SSR stateless. sessionStorage would additionally suppress it on
    // reload, which is a different (and not requested) behaviour.
    const [skipped] = React.useState(() => introComplete);

    const [count, setCount] = React.useState(0); // characters of WORD shown
    const [zoomed, setZoomed] = React.useState(false);
    const [cursor, setCursor] = React.useState(false);
    const [cursorPhase, setCursorPhase] = React.useState(0); // ms into the blink cycle
    const [instant, setInstant] = React.useState(false); // reduced motion: no zoom
    const [frozen, setFrozen] = React.useState(false); // blinks stopped
    const [exiting, setExiting] = React.useState(false);
    const [removed, setRemoved] = React.useState(false);
    const dotRef = React.useRef<HTMLSpanElement>(null);

    React.useEffect(() => {
        if (introComplete) {
            setRemoved(true);
            return;
        }

        // StrictMode double-mounts: this effect is the single owner of every
        // timer, and it resets the sequence from the top each time it runs.
        const timers: ReturnType<typeof setTimeout>[] = [];
        const frames: number[] = [];
        let cancelled = false;

        const at = (ms: number, fn: () => void) => {
            timers.push(
                setTimeout(() => {
                    if (!cancelled) fn();
                }, ms),
            );
        };
        const frame = (fn: () => void) => {
            frames.push(
                requestAnimationFrame(() => {
                    if (!cancelled) fn();
                }),
            );
        };

        setCount(0);
        setZoomed(false);
        setCursor(false);
        setInstant(false);
        setFrozen(false);
        setExiting(false);
        setRemoved(false);

        const reduced =
            typeof window.matchMedia === "function" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        /** Step 6, shared by both paths: stop the blinks, fade, unmount. */
        const exit = (startAt: number) => {
            // Kill the blink one frame *before* the fade so the dot and playhead
            // fade from a solid state instead of flickering out mid-cycle.
            at(startAt, () => {
                setFrozen(true);
                frame(() => setExiting(true));
            });
            at(startAt + FADE_MS + 40, () => {
                setRemoved(true);
                completeIntro();
            });
        };

        if (reduced) {
            // Short path: no zoom, no typing — the finished wordmark, briefly.
            setInstant(true);
            setZoomed(true);
            setCursor(true);
            setCount(WORD.length);
            exit(REDUCED_HOLD);
        } else {
            // 2. zoom the `w` in
            at(DOT_ONLY, () => {
                setCount(1);
                frame(() => setZoomed(true));
            });

            // 3. type the remainder behind the playhead
            const typeStart = DOT_ONLY + TYPE_DELAY;
            at(typeStart, () => {
                // Match the playhead's blink phase to the dot's. The dot's
                // animation started at *first paint* (its markup is
                // server-rendered), which is earlier than this effect — so read
                // the live phase off the running animation rather than guessing
                // from a timestamp, and hand the playhead the same negative
                // delay. Without this the two blink in opposition.
                setCursorPhase(dotBlinkPhase(dotRef.current));
                setCursor(true);
            });
            for (let i = 2; i <= WORD.length; i++) {
                at(typeStart + (i - 1) * TYPE_MS, () => setCount(i));
            }

            // 4/5. hold, then backspace, then hold on dot + playhead
            const typedAt = typeStart + (WORD.length - 1) * TYPE_MS;
            const backStart = typedAt + HOLD_MS;
            for (let i = 1; i <= WORD.length; i++) {
                at(backStart + i * BACK_MS, () => setCount(WORD.length - i));
            }
            exit(backStart + WORD.length * BACK_MS + TAIL_MS);
        }

        return () => {
            cancelled = true;
            for (const t of timers) clearTimeout(t);
            for (const f of frames) cancelAnimationFrame(f);
        };
    }, []);

    if (skipped || removed) return null;

    const shown = WORD.slice(0, count);
    const body = shown.endsWith(".") ? shown.slice(0, -1) : shown;
    const hasPeriod = shown.endsWith(".");

    const blinkClass = frozen ? undefined : "blink-dot";
    const frozenStyle: React.CSSProperties = frozen
        ? { animation: "none", opacity: 1 }
        : {};

    return (
        <>
            <noscript
                dangerouslySetInnerHTML={{
                    __html: "<style>#intro-overlay{display:none!important}</style>",
                }}
            />
            <div
                id="intro-overlay"
                aria-hidden="true"
                role="presentation"
                // `pointer-events: none` from the very first paint: the sheet is
                // decorative and must never swallow a click, before or after.
                className="pointer-events-none fixed inset-0 z-[300] flex items-center justify-center bg-paper"
                style={{
                    opacity: exiting ? 0 : 1,
                    transition: `opacity ${FADE_MS}ms ease-out`,
                    willChange: "opacity",
                }}
            >
                <div
                    className="font-term"
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.34em",
                        fontWeight: 700,
                        fontSize: "clamp(42px, 9vw, 88px)",
                        lineHeight: 1,
                        color: "#1c1b17",
                    }}
                >
                    {/* Status dot — same colour/size/glow/blink as the nav logo. */}
                    <span
                        ref={dotRef}
                        className={blinkClass}
                        style={{
                            width: "0.34em",
                            height: "0.34em",
                            borderRadius: "50%",
                            background: "#3f7d5a",
                            boxShadow: "0 0 0.5em rgba(63,125,90,.65)",
                            flex: "none",
                            ...frozenStyle,
                        }}
                    />

                    {count > 0 && (
                        <span
                            style={{
                                display: "inline-block",
                                whiteSpace: "pre",
                                transform: zoomed ? "scale(1)" : "scale(0.25)",
                                opacity: zoomed ? 1 : 0,
                                transition: instant
                                    ? "none"
                                    : `transform ${ZOOM_MS}ms ${EASE}, opacity ${ZOOM_MS}ms ${EASE}`,
                            }}
                        >
                            {body}
                            {hasPeriod && <span style={{ color: "#3f7d5a" }}>.</span>}
                        </span>
                    )}

                    {cursor && (
                        <span
                            className={blinkClass}
                            style={{
                                width: "0.5em",
                                height: "0.92em",
                                marginLeft: "5px",
                                background: "#3f7d5a",
                                flex: "none",
                                animationDelay: `-${cursorPhase}ms`,
                                ...frozenStyle,
                            }}
                        />
                    )}
                </div>
            </div>
        </>
    );
}
