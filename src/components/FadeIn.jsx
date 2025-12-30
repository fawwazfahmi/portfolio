// components/FadeIn.tsx
"use client";
import { useEffect, useRef, useState } from "react";

export default function FadeIn({
  children,
  className = "",
  once = true,
  threshold = 0.15,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) io.unobserve(entry.target);
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [once, threshold]);

  return (
    <div
      ref={ref}
      className={`transition-all delay-200 duration-500 ease-out will-change-transform ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-x-4"
      } ${className}`}
    >
      {children}
    </div>
  );
}
