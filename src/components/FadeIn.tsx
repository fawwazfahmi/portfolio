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
            case "up": return "translate-y-12";
            case "down": return "-translate-y-12";
            case "left": return "translate-x-12";
            case "right": return "-translate-x-12";
            default: return "translate-y-12";
        }
    };

    return (
        <div
            className={cn(
                "transition-all duration-[800ms] ease-out-back",
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95",
                getTranslation(),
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
