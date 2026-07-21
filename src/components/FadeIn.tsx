import React, { useEffect, useRef, useState } from "react";
import { cn } from "~/lib/utils";

interface FadeInProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    direction?: "up" | "down" | "left" | "right";
    triggerOnce?: boolean;
    threshold?: number;
}

const FadeIn: React.FC<FadeInProps> = ({
    children,
    className,
    delay = 0,
    direction = "up",
    triggerOnce = true,
    threshold = 0.1
}) => {
    const [isVisible, setVisible] = useState(false);
    const domRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    if (triggerOnce) observer.unobserve(entry.target);
                } else if (!triggerOnce) {
                    setVisible(false);
                }
            });
        }, { threshold });

        const current = domRef.current;
        if (current) {
            observer.observe(current);
        }

        return () => {
            if (current) {
                observer.unobserve(current);
            }
        };
    }, [triggerOnce, threshold]);

    const getTranslation = () => {
        if (isVisible) return "translate-x-0 translate-y-0";
        switch (direction) {
            case "up": return "translate-y-5";
            case "down": return "-translate-y-5";
            case "left": return "translate-x-5";
            case "right": return "-translate-x-5";
            default: return "translate-y-5";
        }
    };

    return (
        <div
            className={cn(
                // Calm, editorial entrance: a short rise + fade, no springy scale.
                "transition-all duration-[600ms] ease-out",
                isVisible ? "opacity-100" : "opacity-0",
                getTranslation(),
                // Readers who ask for less motion get the final state immediately.
                "motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
                className
            )}
            style={{ transitionDelay: isVisible ? `${delay}ms` : "0ms" }}
            ref={domRef}
        >
            {children}
        </div>
    );
};

export default FadeIn;
